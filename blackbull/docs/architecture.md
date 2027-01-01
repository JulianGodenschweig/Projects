# BLACKBULL architecture

## Product boundary

BLACKBULL is being designed as a multi-tenant gaming software platform for future operator use. The current MVP is only a browser-based sandbox console. It has no player accounts, wagers, balances, deposits, withdrawals, prizes, payment rails or production game RNG.

Any move from this sandbox to regulated gaming is a separate product and legal workstream. No regulated feature should be enabled until the applicable Namibian legal position, licensing route, regulator requirements and security controls have been confirmed in writing by qualified professionals.

## Target architecture

```text
Browser clients
  |
  +-- Operator Console (React / TypeScript)
  |     +-- Organisation and user administration
  |     +-- Game module catalogue
  |     +-- QA session viewer
  |     +-- Audit viewer
  |
  +-- API boundary (server-side TypeScript service)
        |
        +-- Authentication and RBAC
        +-- Tenant / organisation service
        +-- Module registry
        +-- QA session orchestration
        +-- Policy and jurisdiction gate
        +-- Append-only audit service
        |
        +-- PostgreSQL
              +-- organisations
              +-- users and role assignments
              +-- game_modules
              +-- test_sessions
              +-- audit_events
              +-- tenant_settings
```

## MVP implementation

The current code implements the operator console and local deterministic QA sequence. React state is deliberately used instead of a backend so the interface can be developed and tested without paid infrastructure. Data resets on refresh.

## Proposed API boundary for a later release

| Method | Route | Purpose |
| --- | --- | --- |
| GET | /api/v1/modules | List registered software modules |
| GET | /api/v1/sessions | List QA sessions visible to the operator |
| POST | /api/v1/sessions | Create a non-wagering QA session |
| GET | /api/v1/audit-events | Read permitted audit events |
| GET | /api/v1/health | Service health and version |

All routes must enforce server-side authentication, role checks, tenant scoping, input validation and rate limits. Client-side checks are never an authorization boundary.

## Core data model (future)

- **organisations:** tenant identity, status and created timestamp.
- **users:** authenticated identity and account status.
- **role_assignments:** user, organisation and role relationship.
- **game_modules:** module code, version, metadata and deployment status.
- **test_sessions:** module version, test mode, initiator, status and timestamps.
- **audit_events:** actor, organisation, action, target, timestamp and structured metadata. Production audit events should be append-only and protected against tampering.
- **tenant_settings:** non-sensitive operator preferences and environment settings.

There is intentionally no wallet, bet, payment, cash-prize or payout table in this MVP design.

## Security requirements before multi-user use

1. Supabase Auth or another managed identity provider, with MFA for privileged users.
2. Role-based access control enforced on the server, not only in the UI.
3. Tenant isolation tested with negative authorization tests.
4. Row Level Security for every tenant-scoped database table if Supabase is used.
5. Secrets stored only in server-side environment variables; never expose service-role credentials to the browser.
6. Append-only audit trail, retention policy and export controls.
7. Dependency scanning, automated tests, backup/restore exercises and incident response procedures.
8. Privacy review and data minimisation before collecting personal information.

## Delivery phases

1. **0.1.0 — UI prototype:** operator console, module catalogue, deterministic QA events. Implemented in this branch.
2. **0.2.0 — Engineering baseline:** automated component tests, linting, typed domain layer and accessibility checks.
3. **0.3.0 — Identity and persistence:** server API, authentication, tenant-scoped PostgreSQL and durable audit events.
4. **0.4.0 — Operator workflow:** module versioning, test-run history, environment configuration and operational monitoring.
5. **Regulatory gate:** independent legal and compliance review before any regulated gaming capability is designed or enabled.
