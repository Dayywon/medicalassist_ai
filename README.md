# MedAssist AI

MedAssist AI is an enterprise-style MERN project for authenticated healthcare assistance. It includes a React dashboard, JWT login/register, Gemini-powered symptom checking, a healthcare chatbot, medical report uploads, MongoDB persistence, and chat history.

> Safety note: this application is for educational and portfolio use. It does not diagnose, prescribe, or replace a licensed clinician.

## Tech Stack

- React with Vite for the frontend
- Tailwind CSS for styling
- Node.js and Express.js for the API
- MongoDB Atlas with Mongoose for persistence
- JWT for authentication
- Gemini API for AI responses
- Multer for medical report uploads

## How To Run

1. Install dependencies from the project root:

```bash
npm install
```

2. Create backend environment variables:

```bash
copy backend\.env.example backend\.env
```

Then edit `backend/.env`:

```env
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:5173
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster-url>/medassist-ai
JWT_SECRET=replace-this-with-a-long-random-secret
JWT_EXPIRES_IN=7d
GEMINI_API_KEY=your-gemini-api-key
```

3. Create frontend environment variables:

```bash
copy frontend\.env.example frontend\.env
```

4. Start both apps:

```bash
npm run dev
```

The frontend runs at `http://localhost:5173`.
The backend runs at `http://localhost:5000`.

## Architecture Overview

This project is split into two applications:

- `frontend/` is the React user interface.
- `backend/` is the Express API server.

That split mirrors how many production MERN systems are organized. The browser never talks directly to MongoDB or Gemini. It calls Express, and Express owns the sensitive work: passwords, JWTs, database queries, file uploads, and AI API calls.

## Backend File Guide

`backend/package.json`

Defines backend dependencies and scripts. `npm run dev --workspace backend` starts Express with Nodemon, which restarts the server when files change.

`backend/.env.example`

Shows the secrets and configuration the backend needs. Real values belong in `backend/.env`, which is ignored by Git.

`backend/src/server.js`

The entry point. It connects to MongoDB first, then starts the Express server. This avoids accepting requests before the database is ready.

`backend/src/app.js`

Creates the Express app. It registers security middleware, CORS, JSON parsing, request logging, rate limiting, health checks, static uploads, API routes, and error handlers.

`backend/src/config/db.js`

Centralizes the MongoDB connection. If `MONGODB_URI` is missing, the app fails early with a clear message.

`backend/src/models/User.js`

Defines users. It hashes passwords before saving and exposes `matchPassword` for login checks. This keeps password behavior attached to the User model.

`backend/src/models/Chat.js`

Stores chatbot and symptom-checker conversations. Each chat belongs to one user and contains an array of user/assistant messages.

`backend/src/models/Report.js`

Stores uploaded report metadata, patient notes, and the AI-generated upload summary. The file itself is stored under `backend/uploads`.

`backend/src/middleware/authMiddleware.js`

Protects private routes. It reads the `Authorization: Bearer <token>` header, verifies the JWT, loads the user, and attaches that user to `req.user`.

`backend/src/middleware/uploadMiddleware.js`

Configures Multer for report uploads. It accepts PDFs, JPGs, and PNGs up to 10 MB.

`backend/src/middleware/errorMiddleware.js`

Handles unknown routes and converts thrown errors into consistent JSON responses.

`backend/src/utils/token.js`

Creates signed JWTs. Keeping this in a utility avoids repeating token code in controllers.

`backend/src/services/geminiService.js`

Owns all Gemini API calls. Controllers ask this service for AI output instead of constructing prompts themselves. This makes prompt changes easier later.

`backend/src/controllers/authController.js`

Implements register, login, and profile behavior. Controllers translate HTTP requests into business actions.

`backend/src/controllers/aiController.js`

Implements the symptom checker and healthcare chatbot. It calls Gemini, saves conversations, and returns AI responses.

`backend/src/controllers/chatController.js`

Lists, reads, and deletes saved chat history for the authenticated user.

`backend/src/controllers/reportController.js`

Uploads medical reports, creates report records, calls Gemini for a safe metadata summary, and lists the user's reports.

`backend/src/routes/*.js`

Routes map URLs to controller functions. For example, `POST /api/auth/login` maps to `loginUser`.

## Frontend File Guide

`frontend/package.json`

Defines frontend dependencies and scripts. `npm run dev --workspace frontend` starts Vite.

`frontend/.env.example`

Shows the frontend API URL. The React app reads this through `VITE_API_URL`.

`frontend/index.html`

The HTML shell used by Vite. React renders into the `root` div.

`frontend/tailwind.config.js`

Configures Tailwind scanning and theme colors for MedAssist AI.

`frontend/postcss.config.js`

Connects Tailwind and Autoprefixer into the CSS build pipeline.

`frontend/src/main.jsx`

Bootstraps React. It wraps the app with React Router and the authentication provider.

`frontend/src/styles.css`

Loads Tailwind and defines reusable component classes like `field`, `btn-primary`, `btn-secondary`, and `medical-panel`.

`frontend/src/App.jsx`

Defines application routes. Public users can access `/auth`; authenticated users access dashboard pages inside the app layout.

`frontend/src/api/client.js`

Creates the Axios client. It automatically attaches the JWT token to API requests.

`frontend/src/context/AuthContext.jsx`

Stores login state, user data, and auth actions. It persists the session in `localStorage`.

`frontend/src/components/AppLayout.jsx`

Provides the responsive sidebar, mobile drawer, user footer, and main content area.

`frontend/src/components/ProtectedRoute.jsx`

Redirects unauthenticated visitors to `/auth`.

`frontend/src/components/PageHeader.jsx`

Reusable page heading component used across dashboard screens.

`frontend/src/components/LoadingButton.jsx`

Small helper for buttons that need a loading state.

`frontend/src/pages/AuthPage.jsx`

Login and registration screen. It calls the auth context, which calls the backend.

`frontend/src/pages/DashboardPage.jsx`

Main authenticated landing screen with shortcuts to the core features.

`frontend/src/pages/SymptomCheckerPage.jsx`

Collects symptoms and patient context, then calls `POST /api/ai/symptoms`.

`frontend/src/pages/ChatbotPage.jsx`

Interactive healthcare chatbot. It sends messages to `POST /api/ai/chat` and renders the saved conversation.

`frontend/src/pages/ReportsPage.jsx`

Uploads PDF/image reports with notes and lists previously uploaded reports.

`frontend/src/pages/HistoryPage.jsx`

Displays saved chatbot and symptom-checker conversations and allows deletion.

`frontend/src/utils/formatDate.js`

Formats timestamps in a consistent way for reports and chat history.

## API Routes

| Method | Route | Purpose |
| --- | --- | --- |
| `GET` | `/api/health` | Health check |
| `POST` | `/api/auth/register` | Create account |
| `POST` | `/api/auth/login` | Login and receive JWT |
| `GET` | `/api/auth/me` | Current authenticated user |
| `POST` | `/api/ai/symptoms` | AI symptom checker |
| `POST` | `/api/ai/chat` | Healthcare chatbot |
| `GET` | `/api/chats` | List chat history |
| `GET` | `/api/chats/:id` | Read one chat |
| `DELETE` | `/api/chats/:id` | Delete one chat |
| `GET` | `/api/reports` | List reports |
| `POST` | `/api/reports` | Upload report |

## Beginner Mental Model

Think of the app as three layers:

1. React is the receptionist. It collects user input and shows results.
2. Express is the secure office. It validates requests, checks identity, talks to services, and returns clean responses.
3. MongoDB and Gemini are external specialists. MongoDB stores data, while Gemini generates AI health education responses.

This separation keeps the project easier to grow. For example, if you later add doctor accounts, admin review, or report OCR, you can add new models, controllers, and routes without rewriting the whole app.
