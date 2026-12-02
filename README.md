# Dr TK Tshwane – Wellness Hub (Version 1)

Public website for Wellness Hub — Next.js 15, TypeScript, Tailwind CSS, Framer Motion, Lucide.

## Editing practice details
All contact details, both practice addresses and opening hours live in `src/lib/site.ts`.
Set `hours` for a location (e.g. `[{ days: "Mon – Fri", hours: "08:00 – 17:00" }]`) and it appears everywhere.

- Services: `src/lib/services.ts`
- Blog articles: `src/lib/blog.ts`
- Doctor biography: `src/app/about/page.tsx`
- Doctor photo: replace `public/images/dr-tk-tshwane.jpg`

## Forms
Booking and contact forms post to FormSubmit (`formsubmit.co`) and are delivered to the practice email.
The **first** submission sends an activation email to the practice inbox — click the link once to start receiving submissions.
If sending fails, the form offers a WhatsApp fallback with the details pre-filled.

## Develop
```
npm install
npm run dev
```
Set `NEXT_PUBLIC_SITE_URL` in Vercel to the final domain.
