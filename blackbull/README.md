# BLACKBULL — Platform Console MVP

BLACKBULL is a luxury-styled gaming platform technology prototype. The current release is a **non-wagering sandbox** for demonstrating operator-console UI, module cataloguing, QA simulations and event visibility.

## Safety and scope

This repository does not implement or enable:
- Real-money betting or wagering
- Deposits, withdrawals or payment processing
- Player cash balances or redeemable virtual currency
- Cash prizes, payouts or prize redemption
- Public gambling services

The deterministic test sequence is a QA demonstration, not a production game or random-number generator. A UI prototype is not a licensed gaming operation. Any future regulated functionality requires qualified Namibian legal advice, the relevant licences and approvals, and a separate compliance/security design before implementation.

## MVP features

- Responsive luxury black-and-gold operator dashboard
- Overview metrics and module catalogue
- Three illustrative software modules
- Deterministic QA test sequence
- Session/event feed and in-memory audit trail
- Explicit sandbox and safety indicators

## Stack

- React 18 + TypeScript
- Vite 6
- Lucide React icons
- CSS, no paid UI framework or external backend

## Run locally

Requirements: Node.js 20 or later and npm.

```bash
cd blackbull
npm install
npm run dev
```

Create a production build:

```bash
npm run build
npm run preview
```

## Architecture roadmap

1. **MVP (current):** browser-only operator console and deterministic QA events.
2. **Foundation:** add automated tests, linting, typed domain models and server-side API boundaries.
3. **Identity:** add Supabase Auth with role-based access control and server-enforced authorization.
4. **Persistence:** add PostgreSQL schemas, append-only audit events, migrations and backups.
5. **Compliance readiness:** legal review, jurisdiction controls, security threat model, privacy controls, age/identity controls where legally required, independent testing and licensing assessment.
6. **Licensed integrations only:** consider regulated operator integrations only after written legal clearance and all required approvals.

## Important implementation notes

- Current metrics and events are local demo state. Refreshing the page resets them.
- No secrets or credentials belong in this frontend repository.
- Supabase service-role keys must never be shipped to the browser.
- Production authorization, rate limiting, audit integrity and server-side validation are not yet implemented.
