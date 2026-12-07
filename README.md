# TaskFlow — COMP229 project
Proposed individual project by Mohammad Smadi. Team-size exception requires instructor approval.
## Run
Install Node 22. Copy .env.example to .env and configure MongoDB Atlas URI and a random JWT secret. Run npm install, npm run build, npm start. Open http://localhost:3000. Run npm test for validation tests and npm run e2e while the server runs for Cypress evidence.
## Deployment
Use a Node hosting service (e.g. Render), build command npm install && npm run build, start command npm start. Set MONGODB_URI and JWT_SECRET in host settings; configure Atlas network access. Push to GitHub, enable automatic deployment, create a branch, edit a visible heading, merge, and capture before/after deployment. CI workflow is included; deployment is not yet performed.
## API
POST /api/auth/signup, POST /api/auth/signin, GET /api/auth/signout; GET /api/users; GET/PUT/DELETE /api/me; GET/POST /api/tasks; GET/PUT/DELETE /api/tasks/:id. Bearer token required except signup/signin/signout. Signout removes client token; token expires after one hour.
## Evidence
Capture actual API responses, UI, Atlas documents, unit results, Cypress recording and screenshots, deployed URL and CI/CD before/after. No live evidence is included. Public landing page describes the app; task list is private after login.
