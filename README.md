# TellMeClient

This project was generated with [Angular CLI](https://github.com/angular/angular-cli) version 18.2.21.

## Development server

Run `ng serve` for a dev server. Navigate to `http://localhost:4200/`. The application will automatically reload if you change any of the source files.

## Code scaffolding

Run `ng generate component component-name` to generate a new component. You can also use `ng generate directive|pipe|service|class|guard|interface|enum|module`.

## Build

Run `ng build` to build the project. The build artifacts will be stored in the `dist/` directory.

## Contact form on Netlify and MonsterASP

Netlify Forms receives messages from both sites. The MonsterASP app forwards its form submissions to Netlify and saves a private copy of each verified submission when Netlify calls the webhook.

From `TellMe.Client`, build the Angular app and publish the ASP.NET Core host with the .NET 10 SDK.

```powershell
npm run build
dotnet publish MonsterAsp/Portfolio.csproj -c Release -o dist/monsterasp
```

1. Deploy `dist/tell-me.client/browser` to Netlify. Enable form detection before deploying and confirm that `contact` appears under **Forms**.
2. Publish the contents of `dist/monsterasp` into MonsterASP's outer `wwwroot` using the ASP.NET Core runtime. The published folder has its own `wwwroot` for Angular.
3. In MonsterASP under **Scripting → Environment variables**, set `Contact__WebhookSecret` to a random secret of at least 32 bytes and restart the app.
4. In Netlify under **Forms → Submission notifications**, add an outgoing webhook for `contact` pointing to `https://mahmood-elbadri.runasp.net/api/contact/netlify`. Set its JWS secret to the same value.
5. Submit a test message from each domain. Check **Forms → contact** in Netlify and `/private/contact-submissions` on MonsterASP via SFTP. Each verified submission gets a JSON file. Repeated webhook deliveries for the same submission keep one copy.

The MonsterASP app forwards submissions to `https://mahmood-elbadri.netlify.app/` by default. Set `Contact__NetlifyUrl` on MonsterASP if the Netlify address changes.

## Running unit tests

Run `ng test` to execute the unit tests via [Karma](https://karma-runner.github.io).

## Running end-to-end tests

Run `ng e2e` to execute the end-to-end tests via a platform of your choice. To use this command, you need to first add a package that implements end-to-end testing capabilities.

## Further help

To get more help on the Angular CLI use `ng help` or go check out the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
