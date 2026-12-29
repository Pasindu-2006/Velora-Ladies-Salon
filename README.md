<div align="center">

<img src="./public/images/thumbnail.png" alt="Velora Ladies Salon on laptop and mobile" width="100%">

# Velora Ladies Salon

**Where Beauty Meets Confidence**

A salon website with online appointment booking and an admin portal.

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-0F172A?style=for-the-badge&logo=tailwindcss&logoColor=38BDF8)
![React Router](https://img.shields.io/badge/React_Router-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)

[Features](#features) • [Screenshots](#screenshots) • [Booking flow](#booking-flow) • [Getting started](#getting-started)

</div>

> [!NOTE]
> This is a sample project. All business details, prices, contacts and reviews are dummy data.

---

## Features

<table>
<tr>
<th width="50%">For customers</th>
<th width="50%">For salon staff</th>
</tr>
<tr>
<td valign="top">

- Home, Services, About Us and Contact pages
- Book by service, stylist, date and time
- No account needed
- PDF confirmation with a QR code
- Responsive, with reduced-motion support

</td>
<td valign="top">

- Admin login and dashboard
- Confirm, complete, reschedule and cancel bookings
- Manage services, prices and stylists
- Set working hours and blocked dates
- Read messages and scan booking QR codes

</td>
</tr>
</table>

## Screenshots

### Website
![Home page on desktop](./public/images/home-desktop.png)

### Admin dashboard
![Admin dashboard](./public/images/admin-dashboard.png)

### Mobile
<p align="center">
  <img src="./public/images/home-mobile.png" alt="Home page on mobile" width="300">
  &nbsp;&nbsp;&nbsp;&nbsp;
  <img src="./public/images/admin-mobile.png" alt="Admin menu on mobile" width="300">
</p>

## Booking flow

```mermaid
flowchart LR
    A[Choose service] --> B[Choose stylist]
    B --> C[Pick date and time]
    C --> D[Enter details]
    D --> E[Confirm booking]
    E --> F[Download PDF]
    F --> G([Pending until salon confirms])
```

<details>
<summary><b>Booking rules</b></summary>

- Time is divided into 30-minute slots (Asia/Colombo).
- A stylist cannot be booked twice for the same time.
- Past dates, closed hours and blocked dates cannot be selected.
- A service must finish before closing time.

</details>

<details>
<summary><b>Opening hours</b></summary>

| Day | Hours |
|---|---|
| Monday to Saturday | 9.00 AM to 7.00 PM |
| Sunday | 9.00 AM to 4.00 PM |

</details>

## Tech stack

| Area | Tools |
|---|---|
| Frontend | React, Vite, React Router |
| Styling and animation | Tailwind CSS, Motion |
| PDF and QR | @react-pdf/renderer, qrcode, html5-qrcode |
| Hosting | Vercel |

## Getting started

You need [Node.js](https://nodejs.org) installed.

```bash
git clone https://github.com/<your-username>/<your-repo>.git
cd <your-repo>
npm install
npm run dev
```

## Deployment

Import the repository into Vercel and deploy.

---

<div align="center">

If you like this project, give it a ⭐

</div>