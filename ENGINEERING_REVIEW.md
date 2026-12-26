# Engineering Review

Date: 2026-12-26

## Changes made in this branch

- Restored production startup checks for required secrets, URLs, and the database URL.
- Enforced separate JWT access and refresh secrets with a minimum length of 32 characters.
- Made Express and Socket.IO CORS use the configured frontend origin allow-list instead of a hard-coded origin.
- Corrected cookie options so local development can use the supplied SameSite policy while production cross-site cookies use Secure + SameSite=None.
- Forwarded unexpected authentication/database errors to the central error handler instead of returning an accidental HTTP 200 response.

## Remaining security work

1. **Database TLS:** `BackEnd/db.js` currently sets `rejectUnauthorized: false`. Configure a trusted CA or use the provider's verified TLS configuration before production.
2. **Upload validation:** avatar upload checks the client-provided MIME type and size. Add content-signature validation and image decoding/re-encoding; MIME headers can be spoofed.
3. **Cookie/CSRF review:** because production cookies are cross-site, verify CSRF protections on state-changing routes and keep CORS origins exact.
4. **Secrets:** rotate any real secrets that may ever have been committed. Keep production credentials only in deployment secrets.
5. **Dependency review:** run `npm audit` separately in both `BackEnd/` and `FrontEnd/`; no live dependency audit or test execution was available during this source review.

## Performance and architecture

- Keep the existing feature-oriented frontend and separated backend controller/schema/repository layers.
- Profile slow parcel and messaging queries with PostgreSQL `EXPLAIN (ANALYZE, BUFFERS)` before adding indexes.
- Review Socket.IO room membership and event fan-out under multiple concurrent sessions.
- Add pagination to list endpoints and enforce bounded result sizes.
- Avoid broad OOP rewrites. Extract domain services only where business rules are duplicated or controllers have multiple responsibilities.

## Validation status

Source changes were committed to this review branch. Automated tests, frontend builds, production deployment, and database integration checks have not been run here. Treat this as a reviewed patch awaiting CI and manual staging verification.
