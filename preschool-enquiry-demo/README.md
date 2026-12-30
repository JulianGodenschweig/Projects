# Little Steps Preschool — Enquiry Pilot

A responsive, fictional preschool website used to demonstrate a parent enquiry journey. The form now submits to a separate Supabase project through a public Edge Function.

## Pilot boundaries
- The brand, programme names, age ranges, location and contact details are fictional.
- Use synthetic test details only. Do not submit real parent or child information until a real school has approved the copy, privacy notice, data retention policy and access controls.
- The form collects parent/guardian contact details and a broad age band only. It does not ask for a child's name, exact date of birth, medical details or other sensitive child information.
- A required consent checkbox is validated by both the browser and server.
- Submissions are stored centrally in the private `public.enquiries` table.
- Row Level Security is enabled. Anonymous and authenticated clients have no table read or write policies; submissions are accepted only through the Edge Function using a server-side service key.
- The Edge Function validates fields, uses a hidden honeypot and applies a per-IP limit of 10 submissions per hour.
- The public publishable key in the page is designed for client use. Never expose a service-role key in the browser.

## Backend
- Supabase project: `namibia-business-enquiries`
- Edge Function: `submit-enquiry`
- Endpoint: `https://yagcdbaxcxugiztctdzd.supabase.co/functions/v1/submit-enquiry`
- Region: `eu-west-1`

## Deployment
Plain HTML/CSS/JavaScript; no build step is required. Render Static Site:
- Build command: leave blank
- Publish directory: `.`
- Root directory: `preschool-enquiry-demo`
- Branch: `preschool-enquiry-demo`

## Before selling / using with a real school
1. Obtain written approval for the school's name, logo, programmes, ages, copy and contact details.
2. Add the school's privacy notice, responsible contact, retention/deletion schedule and lawful basis/consent wording.
3. Restrict CORS to the approved school domain and add stronger abuse controls (for example CAPTCHA/Turnstile and alerting).
4. Build an authenticated staff dashboard with role-based access, audit trail and controlled export.
5. Add notification delivery only after the school approves the recipient and message content.
6. Test end-to-end with synthetic data and obtain the school's written acceptance before launch.

This is a functioning backend pilot, not yet a production-ready childcare data system.
