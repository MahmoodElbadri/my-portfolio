using System.Net;
using System.Net.Mail;
using Microsoft.AspNetCore.Mvc;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddHttpClient("NetlifyForms", client =>
{
    client.BaseAddress = new Uri(builder.Configuration["Contact:NetlifyUrl"]
        ?? "https://mahmood-elbadri.netlify.app/");
    client.Timeout = TimeSpan.FromSeconds(12);
}).ConfigurePrimaryHttpMessageHandler(() => new HttpClientHandler
{
    AllowAutoRedirect = false,
    UseCookies = false,
});

var app = builder.Build();
app.UseDefaultFiles();
app.UseStaticFiles();
app.UseRouting();

app.MapPost("/", ForwardContactAsync).WithMetadata(new RequestSizeLimitAttribute(65_536));
app.MapPost("/api/contact/netlify", NetlifyContactWebhook.ReceiveAsync);

app.Run();

static async Task<IResult> ForwardContactAsync(
    HttpRequest request, IHttpClientFactory clients, CancellationToken cancellationToken)
{
    if (!request.HasFormContentType)
        return Results.StatusCode(StatusCodes.Status415UnsupportedMediaType);

    var form = await request.ReadFormAsync(cancellationToken);
    if (form["form-name"] != "contact")
        return Results.BadRequest();

    if (!string.IsNullOrWhiteSpace(form["bot-field"].ToString()))
        return Results.NoContent();

    var name = form["name"].ToString().Trim();
    var email = form["email"].ToString().Trim();
    var message = form["message"].ToString().Trim();
    if (name.Length is 0 or > 120 || message.Length is 0 or > 5000 || email.Length > 254
        || !MailAddress.TryCreate(email, out var address) || address.Address != email)
        return Results.BadRequest();

    using var content = new FormUrlEncodedContent(new Dictionary<string, string>
    {
        ["form-name"] = "contact",
        ["bot-field"] = "",
        ["name"] = name,
        ["email"] = email,
        ["message"] = message,
    });

    try
    {
        using var response = await clients.CreateClient("NetlifyForms").PostAsync("", content, cancellationToken);
        if (response.IsSuccessStatusCode || response.StatusCode is HttpStatusCode.SeeOther)
            return Results.NoContent();
    }
    catch (HttpRequestException)
    {
        return Results.StatusCode(StatusCodes.Status502BadGateway);
    }
    catch (OperationCanceledException) when (!cancellationToken.IsCancellationRequested)
    {
        return Results.StatusCode(StatusCodes.Status504GatewayTimeout);
    }

    return Results.StatusCode(StatusCodes.Status502BadGateway);
}
