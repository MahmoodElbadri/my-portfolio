
# Mahmood Elbadri | Developer Portfolio

[![Angular](https://img.shields.io/badge/Angular-18-DD0031?logo=angular&logoColor=white)](https://angular.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![SCSS](https://img.shields.io/badge/SCSS-Styling-CC6699?logo=sass&logoColor=white)](https://sass-lang.com/)
[![RxJS](https://img.shields.io/badge/RxJS-7.8-B7178C?logo=reactivex&logoColor=white)](https://rxjs.dev/)
[![Live Portfolio](https://img.shields.io/badge/Live-Portfolio-2EA44F?logo=googlechrome&logoColor=white)](https://mahmood-elbadri.runasp.net/)

## 👨‍💻 Overview

My personal developer portfolio, built with Angular 18 and TypeScript to showcase my technical skills, software projects, and development journey.

I am a Full-Stack Developer focused on building scalable web applications using .NET, Angular, and SQL Server, with an interest in clean architecture, maintainable code, performance, and user experience.

## 🌐 Live Demo

**[Visit My Portfolio](https://mahmood-elbadri.runasp.net/)**

<<<<<<< HEAD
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
=======
## ✨ Features
>>>>>>> 6b1ab8c2efa9062574b4286a23793bd5501d82c5

- Modern and responsive user interface.
- Interactive particle background.
- Custom animated cursor.
- Dynamic typing animation using Angular Signals.
- Interactive project carousel using Swiper.js.
- Technical skills showcase.
- Reusable standalone Angular components.
- Smooth section navigation.
- Interactive contact form with submission feedback.
- Optimized WebP image assets.
- SEO metadata, sitemap, and robots.txt.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| Angular 18 | Frontend framework |
| TypeScript 5.5 | Type-safe application development |
| Angular Signals | Reactive state management |
| RxJS | Reactive programming |
| HTML5 | Page structure |
| SCSS | Styling and animations |
| Bootstrap | Responsive layout |
| Bootstrap Icons | UI icons |
| Swiper.js | Interactive project carousel |
| MonsterASP.NET | Application hosting |

## ⚙️ Technical Highlights

### Component-Based Architecture

The application is organized into independent, reusable Angular standalone components, keeping the codebase structured and maintainable.

### Reactive State Management

Angular Signals are used to manage dynamic UI states, including typing animations, contact form data, loading states, and submission feedback.

### Performance Optimization

- OnPush change detection in selected components.
- WebP image assets to reduce image sizes.
- Prioritized loading of the main profile image.
- TrackBy functions for efficient list rendering.
- Separation of component logic, templates, and styles.

### User Experience

- Responsive layouts across different screen sizes.
- Interactive animations and visual effects.
- Glassmorphism design elements.
- Smooth navigation between portfolio sections.

## 🚀 Featured Projects

### 01 — FixRTL (Arabic Text Fixer)

A web-based tool designed to solve Arabic right-to-left text rendering issues in design, video editing, and development software.

![FixRTL](src/assets/fixrtl.webp)

**Technologies:** JavaScript, CSS, Tailwind CSS

🔗 [Live Demo](https://fixrtl.netlify.app/text-fixer)

---

### 02 — Wazakker (وذكر)

A lightweight browser extension that provides Islamic reminders, periodic Athkar, and Quranic verses directly in the browser.

![Wazakker](src/assets/wazakker.webp)

**Technologies:** JavaScript, Browser Extension APIs

🔗 [Firefox Add-on](https://addons.mozilla.org/en-US/firefox/addon/wazakker/) |
[Microsoft Edge Add-on](https://microsoftedge.microsoft.com/addons/detail/hbceonohjkkglehomcbbndnfgdkceeon)

---

### 03 — Clinic API (Doctor Booking System)

A RESTful API for managing doctor appointments, authentication, role-based authorization, and real-time notifications.

**Key Features:**

- JWT authentication.
- Role-based access control.
- Appointment management.
- Real-time notifications using SignalR.

**Technologies:** ASP.NET Core, EF Core, JWT, SignalR

🔗 [GitHub Repository](https://github.com/MahmoodElbadri/Clinic.Api)

---

### 04 — CareSync Frontend

A modern Angular application that provides an interactive dashboard for managing doctor schedules and appointments.

![CareSync](src/assets/clicnic-front.webp)

**Technologies:** Angular, TypeScript, SCSS, RxJS

🔗 [GitHub Repository](https://github.com/MahmoodElbadri/CareSync-Frontend)

---

### 05 — Expense Tracker

A full-stack financial management application for tracking expenses, managing recurring bills, and monitoring personal finances.

![Expense Tracker](src/assets/EX-TR.webp)

**Key Features:**

- Clean Architecture.
- Interactive financial dashboard.
- Authentication and authorization.
- Automated recurring bills using Hangfire.
- Reactive state management using Angular Signals.

**Technologies:** .NET 8, Angular, EF Core, Hangfire, Angular Signals

🔗 [Backend Repository](https://github.com/MahmoodElbadri/ExpensesTracker) |
[Frontend Repository](https://github.com/MahmoodElbadri/ExpensesTracker-Client)

---

### 06 — CineTrack Analytics

A movie tracking application that provides viewing analytics, personalized watchlists, and movie discovery using the TMDB API.

![CineTrack](src/assets/cine-tr.webp)

**Technologies:** Angular, TypeScript, RxJS, TMDB API

🔗 [GitHub Repository](https://github.com/MahmoodElbadri/Cinema-Tracking)

---

### 07 — Premium POS System

A point-of-sale application focused on inventory management, sales tracking, and a responsive user interface.

![POS System](src/assets/pos.webp)

**Technologies:** Angular, .NET

🔒 Source code is private.

## 📁 Project Structure

```text
my-portfolio/
├── public/
│   ├── favicon.ico
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── app/
│   │   ├── _components/
│   │   │   ├── contacts/
│   │   │   ├── cursor/
│   │   │   ├── footer/
│   │   │   ├── hero/
│   │   │   ├── navbar/
│   │   │   ├── particle-web/
│   │   │   ├── projects-carousel/
│   │   │   └── skills/
│   │   ├── app.component.ts
│   │   ├── app.config.ts
│   │   └── app.routes.ts
│   ├── assets/
│   ├── index.html
│   ├── main.ts
│   └── styles.scss
├── angular.json
├── package.json
└── README.md
```

## 💻 Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js 20 (20.11.1 or later within the 20.x series)
- npm
- Git

### Installation

**1. Clone the repository**

```bash
git clone https://github.com/MahmoodElbadri/my-portfolio.git
```

**2. Navigate to the project directory**

```bash
cd my-portfolio
```

**3. Install dependencies**

```bash
npm ci
```

**4. Start the development server**

```bash
npm start
```

**5. Open the application**

Navigate to:

```text
http://localhost:4200
```

The application will automatically reload when source files are modified.

## 📦 Production Build

To generate a production build, run:

```bash
npm run build
```

The generated build files will be available in the `dist/` directory.

## 🌍 Deployment

The portfolio is hosted on MonsterASP.NET.

**Production URL:**

https://mahmood-elbadri.runasp.net/

## 🎯 Development Goals

- Build scalable and maintainable full-stack applications.
- Apply SOLID principles and Clean Architecture.
- Improve application performance and reliability.
- Develop responsive and user-friendly interfaces.
- Continuously improve technical and problem-solving skills.

## 📬 Contact Me

I am open to software development opportunities, collaboration, and new projects.

- 🌐 **Portfolio:** [mahmood-elbadri.runasp.net](https://mahmood-elbadri.runasp.net/)
- 💻 **GitHub:** [MahmoodElbadri](https://github.com/MahmoodElbadri)
- 💼 **LinkedIn:** [Mahmood Elbadri](https://www.linkedin.com/in/mahmoodelbadri/)
- 📧 **Email:** mahmoud.elbadry357@gmail.com
- 📍 **Location:** Cairo, Egypt

---

## ⭐ Support

If you find this project interesting, consider giving the repository a star.

---

<p align="center">
  Designed and developed with ❤️ by <b>Mahmood Elbadri</b>
</p>
