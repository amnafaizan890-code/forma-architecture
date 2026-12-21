# FORMA Buildings — full-stack starter

A working Node.js + Express + MongoDB backend with a public portfolio, enquiry form, email notification support and a protected admin dashboard.

## Requirements
- Node.js 20+
- MongoDB local instance or MongoDB Atlas database
- SMTP account for email notifications (optional until configured)

## Run locally
1. Install Node.js and MongoDB, or create a MongoDB Atlas cluster.
2. In this folder run `npm install`.
3. Copy `.env.example` to `.env` and fill in the values.
4. Set a long random `JWT_SECRET` (at least 32 characters).
5. Set `ADMIN_EMAIL=amnafaizan890@gmail.com` and choose a strong `ADMIN_PASSWORD` (12+ characters).
6. Run `npm run create-admin` once to create/update the admin login.
7. Run `npm run dev` and open `http://localhost:5000`.
8. Admin dashboard: `http://localhost:5000/admin.html`.

## Email setup
The notification recipient is configured as `MAIL_TO=amnafaizan890@gmail.com`. To actually deliver mail, configure SMTP credentials. For Gmail, enable 2-Step Verification and create a Google App Password; put that app password in `SMTP_PASS`. Never commit `.env` or share SMTP credentials. The sender account may be different from the recipient address.

## API
- `GET /api/health`
- `POST /api/auth/login`
- `GET /api/projects` (public)
- `POST /api/projects` (admin token)
- `PUT /api/projects/:id` (admin token)
- `DELETE /api/projects/:id` (admin token)
- `POST /api/enquiries` (public, rate-limited)
- `GET /api/enquiries` (admin token)
- `PATCH /api/enquiries/:id` (admin token)
- `DELETE /api/enquiries/:id` (admin token)

## Production checklist
- Use HTTPS.
- Use a managed MongoDB deployment and restrict database network access.
- Set a unique production JWT secret and strong admin password.
- Set `CLIENT_ORIGIN` to the deployed site origin.
- Configure SMTP and test delivery.
- Keep `.env` private; rotate any credential that is accidentally exposed.
- Add persistent backups and monitor server logs.
- This starter uses URL-based project images; add an upload service if you want image uploads from the dashboard.

The email is only a notification destination in this project. It does not grant access to that mailbox or configure SMTP automatically.


## Visual effects
The public landing page now includes animated hero image, reveal-on-scroll sections, a CSS 3D orbit accent, interactive 3D-tilt project cards on pointer devices, image zoom, and reduced-motion accessibility support. No separate 3D library is required.
