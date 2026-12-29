![Velora Ladies Salon](./public/images/thumbnail.png)

# Velora Ladies Salon

A website for a ladies' salon in Kandy, Sri Lanka, with online appointment booking and an admin portal.

> **Sample project.** All business details, prices, contacts and reviews are dummy data. For demo use only.

## Features

**Customers**
- Home, Services, About Us and Contact pages
- Online booking by service, stylist, date and time slot (no account needed)
- Booking reference number and downloadable PDF confirmation with a QR code
- Responsive layout, with reduced-motion support

**Salon staff**
- Secure admin login and dashboard
- Confirm, complete, reschedule and cancel appointments
- Manage services, prices, stylists, working hours and blocked dates
- Read contact form messages
- Scan a booking QR code to open its details

## Tech stack

| Area | Tools |
|---|---|
| Frontend | React, Vite, React Router, Tailwind CSS, Motion |
| Database and auth | Firebase Firestore, Firebase Authentication |
| PDF and QR | @react-pdf/renderer, qrcode, html5-qrcode |
| Hosting | Vercel |

## Getting started

You need Node.js and a Firebase project.

```bash
git clone https://github.com/<your-username>/<your-repo>.git
cd <your-repo>
npm install
npm run dev
```

Create a `.env` file in the project root:

```env
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_APP_ID=
```

## Firebase setup

1. Create a Firestore database.
2. Enable **Email/Password** sign-in under Authentication.
3. Publish the project's Firestore security rules.
4. Add your first admin user in Authentication, then create a document in the `admins` collection using that user's UID as the document ID.

The admin portal is at `/admin/login`.

## Booking rules

- Time is divided into 30-minute slots (Asia/Colombo).
- A stylist cannot be booked twice for the same time.
- Past dates, closed hours and blocked dates cannot be selected.
- A service must finish before closing time.
- New bookings stay **Pending** until the salon confirms them.

## Opening hours

| Day | Hours |
|---|---|
| Monday to Saturday | 9.00 AM to 7.00 PM |
| Sunday | 9.00 AM to 4.00 PM |

## Deployment

Import the repository into Vercel, add the four environment variables above, and deploy. Then restrict the Firebase API key to your domain.