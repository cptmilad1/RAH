# RAH Performance and Architecture Review

Date: 2026-12-26

## About page optimization

The About page previously contained a five-panel pinned horizontal story sequence. It created a second Three.js renderer, a second animation loop, a second WebGL scene, and a ScrollTrigger pinning sequence.

The feature branch removes that entire story section and its dedicated scene. The primary hero illustration remains. The About route is already loaded with React `lazy()`, so its Three.js code is not required on the initial application route.

## Further performance opportunities

1. **Frontend dependency hygiene:** `FrontEnd/package.json` currently lists server-side packages such as Express, PostgreSQL, bcrypt, Nodemailer, Multer, and server middleware alongside browser dependencies. These do not belong in a browser app. Remove them from the frontend manifest and regenerate the frontend lockfile with the package manager in a local/CI environment.
2. **Three.js loading:** the About route is lazy-loaded already. Keep the 3D hero isolated to that route; consider a dynamic import only if measurements show the route's own chunk is still too large.
3. **Animation lifecycle:** preserve the existing cleanup for GSAP, ResizeObserver, WebGL resources, and animation frames. Keep reduced-motion support.
4. **Bundle analysis:** run a production build and inspect the Vite chunk report before adding manual chunk rules.
5. **Database performance:** direct-message reads are bounded to 100 messages and conversations are bounded to 100 rows. Use query plans and production-like data before changing these limits or adding indexes.

## Architecture and OOP

The backend already has useful separation: route handlers/controllers, validation schemas, services, repositories, and a CRUD factory. This is a sound modular foundation; forcing every module into a class would add ceremony without automatically improving design.

Recommended direction:

- Keep controllers responsible for HTTP input/output and error forwarding.
- Keep business rules in domain services (for example, parcel lifecycle transitions).
- Keep SQL and persistence in repositories.
- Pass database clients/pools into services or repositories where practical instead of importing a global singleton everywhere. This improves dependency inversion and testability.
- Use classes only for objects with meaningful state or lifecycle; stateless domain operations can remain functions.
- Add focused tests for parcel state transitions, ownership, and transaction boundaries before restructuring modules.

## Validation

The source-level change is committed to the feature branch. A frontend lint/build, visual responsive check, WebGL-device check, and bundle analysis still need to run in CI or a local environment before merge.
