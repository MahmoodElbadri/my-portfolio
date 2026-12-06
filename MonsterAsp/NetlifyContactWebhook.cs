using System.Security.Cryptography;
using System.Text;
using System.Text.Json;
using System.Text.Json.Serialization;
using Microsoft.AspNetCore.WebUtilities;

internal static class NetlifyContactWebhook
{
    private const int MaxBodySize = 128 * 1024;

    public static async Task<IResult> ReceiveAsync(HttpRequest request, IConfiguration config,
        IWebHostEnvironment environment, CancellationToken cancellationToken)
    {
        var secret = config["Contact:WebhookSecret"];
        if (string.IsNullOrWhiteSpace(secret))
            return Results.StatusCode(StatusCodes.Status503ServiceUnavailable);

        var expectedHash = ReadSignedHash(request.Headers["X-Webhook-Signature"].ToString(), secret);
        if (expectedHash is null)
            return Results.Unauthorized();

        var buffer = new byte[MaxBodySize + 1];
        var count = await request.Body.ReadAtLeastAsync(buffer, buffer.Length, false, cancellationToken);
        if (count > MaxBodySize)
            return Results.StatusCode(StatusCodes.Status413PayloadTooLarge);

        var body = buffer.AsMemory(0, count);
        var bodyHash = Convert.ToHexString(SHA256.HashData(body.Span));
        if (!bodyHash.Equals(expectedHash, StringComparison.OrdinalIgnoreCase))
            return Results.Unauthorized();

        Submission? submission;
        try
        {
            submission = JsonSerializer.Deserialize<Webhook>(body.Span)?.Payload;
        }
        catch (JsonException)
        {
            return Results.BadRequest();
        }

        if (submission?.FormName != "contact" || string.IsNullOrWhiteSpace(submission.Id)
            || submission.Data is null)
            return Results.BadRequest();

        var record = new { submission.Id, submission.CreatedAt, submission.Data.Name, submission.Data.Email, submission.Data.Message };
        var folder = Path.Combine(environment.ContentRootPath, "..", "private", "contact-submissions");
        Directory.CreateDirectory(folder);
        var fileName = Convert.ToHexString(SHA256.HashData(Encoding.UTF8.GetBytes(submission.Id)));
        var destination = Path.Combine(folder, fileName + ".json");
        var temporary = Path.Combine(folder, Guid.NewGuid().ToString("N") + ".tmp");
        try
        {
            await File.WriteAllTextAsync(temporary, JsonSerializer.Serialize(record), cancellationToken);
            File.Move(temporary, destination);
        }
        catch (IOException) when (File.Exists(destination))
        {
            // Netlify can deliver a submission more than once.
        }
        finally
        {
            File.Delete(temporary);
        }

        return Results.NoContent();
    }

    private static string? ReadSignedHash(string signature, string secret)
    {
        var parts = signature.Split('.');
        if (parts.Length != 3)
            return null;

        try
        {
            var signedData = Encoding.ASCII.GetBytes(parts[0] + "." + parts[1]);
            var expectedSignature = HMACSHA256.HashData(Encoding.UTF8.GetBytes(secret), signedData);
            if (!CryptographicOperations.FixedTimeEquals(expectedSignature, WebEncoders.Base64UrlDecode(parts[2])))
                return null;

            var header = JsonSerializer.Deserialize<SignatureHeader>(WebEncoders.Base64UrlDecode(parts[0]));
            var claims = JsonSerializer.Deserialize<SignatureClaims>(WebEncoders.Base64UrlDecode(parts[1]));
            return header?.Algorithm == "HS256" && claims?.Issuer == "netlify" ? claims.Sha256 : null;
        }
        catch (Exception error) when (error is FormatException or JsonException)
        {
            return null;
        }
    }

    private sealed record SignatureHeader([property: JsonPropertyName("alg")] string Algorithm);
    private sealed record SignatureClaims([property: JsonPropertyName("iss")] string Issuer,
        [property: JsonPropertyName("sha256")] string Sha256);
    private sealed record Webhook([property: JsonPropertyName("payload")] Submission? Payload);
    private sealed record Submission([property: JsonPropertyName("id")] string Id,
        [property: JsonPropertyName("created_at")] string CreatedAt,
        [property: JsonPropertyName("form_name")] string FormName,
        [property: JsonPropertyName("data")] ContactFields? Data);
    private sealed record ContactFields([property: JsonPropertyName("name")] string? Name,
        [property: JsonPropertyName("email")] string? Email,
        [property: JsonPropertyName("message")] string? Message);
}
