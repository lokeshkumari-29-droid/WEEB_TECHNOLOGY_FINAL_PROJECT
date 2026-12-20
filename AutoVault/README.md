# AutoVault

AutoVault is a premium vehicle garage management web application built with the same lightweight architecture as the supplied SpendWise project: Express, MongoDB/Mongoose, JWT authentication and a static HTML/CSS/JavaScript frontend.

## Features
- Register and sign in with JWT authentication and bcrypt password hashing.
- Manage a private vehicle collection (create, read, update, delete).
- Track maintenance, next service due dates, workshop and cost.
- Track fuel quantity, price, total and odometer.
- Track vehicle expenses by category.
- Dashboard with garage counts, ownership cost, service records and a monthly expense visual.
- Responsive black / metallic-gold interface with an interactive Three.js vehicle illustration.

## Requirements
- Node.js 18 or later
- npm
- MongoDB Atlas account or local MongoDB instance
- Internet access in the browser for Google Fonts and the Three.js CDN module

## Run locally
1. Extract the ZIP.
2. Open the `AutoVault` folder in VS Code.
3. In the terminal run `npm install`.
4. Copy `.env.example` to `.env`.
   - PowerShell: `Copy-Item .env.example .env`
5. Edit `.env` and set `MONGODB_URI` and a random `JWT_SECRET` of at least 32 characters.
6. Start the app with `npm run dev`.
7. Open `http://localhost:5001`.

## Environment variables
- `PORT`: server port (default 5001)
- `MONGODB_URI`: MongoDB connection string
- `JWT_SECRET`: random secret, at least 32 characters
- `JWT_EXPIRES_IN`: token lifetime (default 7d)
- `NODE_ENV`: development or production
- `CLIENT_URL`: allowed client origin (optional)

## API
- `GET /api/health`
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me` (JWT)
- `GET/POST /api/vehicles` (JWT)
- `GET/PUT/DELETE /api/vehicles/:id` (JWT)
- `GET/POST /api/maintenance` (JWT)
- `PUT/DELETE /api/maintenance/:id` (JWT)
- `GET/POST /api/fuel` (JWT)
- `PUT/DELETE /api/fuel/:id` (JWT)
- `GET/POST /api/expenses` (JWT)
- `PUT/DELETE /api/expenses/:id` (JWT)

Protected endpoints require `Authorization: Bearer <token>`.

## Notes
- All records are scoped to the authenticated user.
- Vehicle images are currently stored as image URLs; file upload storage is not configured.
- Maintenance and expense records are stored separately. Deleting a vehicle does not automatically delete its related history; consider removing related records before deleting a vehicle.
- This starter uses a simple single-page frontend served by Express, not React.
- Never commit `.env` or real credentials.
