# LearnHub

LearnHub is a learning management portal built with React and Vite, with an Express.js REST API and MySQL persistence.

## Features

- Student registration and login using server-side bcrypt password hashing and an HttpOnly JWT cookie.
- Course catalogue and enrollment.
- Student dashboard with persistent module completion and progress.
- Server-scored quizzes. Correct answers are stored on the server and are not sent to the browser.
- Quiz attempt history.
- Certificate issuance after completing every course module and passing the quiz with at least 70%.
- Public certificate verification against the database.
- Request validation, rate limiting, Helmet security headers, parameterized SQL queries and centralized error handling.

## Requirements

- Node.js 20.19+ or 22.12+ (Vite 8 requirement)
- MySQL 8.0+
- npm

## Windows quick start

1. Run `setup.bat` to install frontend and backend dependencies.
2. Edit `server/.env` and enter your MySQL password and a private JWT secret.
3. Make sure MySQL Server is running and `mysql` is available on PATH.
4. Run `setup-database.bat` to create the schema and seed courses/modules/quizzes.
5. Run `start-dev.bat` to open the API and frontend in separate terminals.

You can also follow the manual steps below.

## 1. Configure MySQL

Create the database and tables by importing the schema:

```bash
mysql -u root -p < server/database/schema.sql
```

Copy `server/.env.example` to `server/.env` and set your MySQL credentials and a long random JWT secret. Keep `DB_NAME=learnhub` unless you also change the schema's database name.

Example:

```env
PORT=5000
NODE_ENV=development
CLIENT_ORIGIN=http://localhost:5173
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=learnhub
JWT_SECRET=replace_with_a_long_random_secret_at_least_32_characters
JWT_EXPIRES_IN=1d
COOKIE_SECURE=false
```

## 2. Install and seed the backend

Open a terminal in the project root:

```bash
cd server
npm install
npm run seed
npm run dev
```

The seed command imports the six existing courses, their modules and quiz questions from the frontend's existing data files. Run it after importing the schema. It is safe to rerun for the course/module/question catalogue.

## 3. Start the frontend

Open a second terminal in the project root:

```bash
npm install
npm run dev
```

The frontend uses `http://localhost:5000/api/v1` by default. To change it, copy the root `.env.example` to `.env` and set `VITE_API_URL`.

Open the Vite URL printed in the terminal (normally `http://localhost:5173`).

## 4. Production build and lint

From the project root:

```bash
npm run build
npm run lint
```

For backend startup:

```bash
cd server
npm start
```

## API overview

Base URL: `/api/v1`

| Method | Endpoint | Authentication | Purpose |
|---|---|---|---|
| POST | `/auth/register` | No | Create account and enroll in selected course |
| POST | `/auth/login` | No | Sign in |
| POST | `/auth/logout` | Cookie | Clear session cookie |
| GET | `/auth/me` | Yes | Current user |
| GET | `/courses` | No | List courses |
| GET | `/courses/:id` | No | Course details and modules |
| POST | `/courses/enrollments` | Yes | Enroll in a course |
| GET | `/learning/progress/:courseId` | Yes | Get module progress |
| POST | `/learning/progress/modules/:moduleId/complete` | Yes | Update module completion |
| GET | `/quizzes/:courseId` | Yes | Get quiz questions without answer keys |
| POST | `/quizzes/:courseId/submit` | Yes | Submit answers for server-side scoring |
| GET | `/quizzes/:courseId/history` | Yes | Quiz attempt history |
| POST | `/certificates/:courseId/issue` | Yes | Issue eligible certificate |
| GET | `/certificates/verify/:code` | No | Verify certificate |
| GET | `/certificates/me` | Yes | List current user's certificates |
| GET | `/health` | No | API health check at `/api/v1/health` |

## Notes

- The existing lesson text and course curriculum remain in the frontend source. Course catalogue, enrollment, progress, quiz attempts, user accounts and certificates are persisted in MySQL.
- Existing LocalStorage-only accounts and progress are not automatically migrated. Students should register through the new backend. No plaintext password migration is attempted.
- This project is a student portfolio application. Before public production deployment, configure HTTPS, a strong unique JWT secret, secure cookie settings, database backups, and a production CORS origin.

## Final manual test checklist

After MySQL is running, the schema is imported, seed data is loaded, and both servers are running, verify these flows in the browser:

1. Register with a new email and selected course.
2. Try registering with the same email again; the API should reject the duplicate.
3. Log out, then log in with the registered credentials.
4. Refresh the page; the HttpOnly cookie should restore the session.
5. Open the dashboard and mark a module complete; refresh and confirm it remains complete.
6. Open the quiz, answer every question and submit; confirm the server returns the score.
7. Open quiz history and confirm attempts are retained after refresh.
8. Try issuing a certificate before eligibility; the API should reject it.
9. Complete every module and pass the quiz, then issue the certificate.
10. Log out and verify the certificate using its ID from the public verification form.
11. Try an invalid certificate ID; it should return a not-found result.
12. Try accessing protected learning endpoints while logged out; the API should return 401.

The API health endpoint is `http://localhost:5000/api/v1/health`.


## QA fixes in this update

- Quiz option responses now support both JSON values already decoded by mysql2 and JSON strings. Malformed stored options return a clear server error rather than an unhelpful JSON parse exception.
- Quiz submissions now reject duplicate/invalid question IDs and require one answer for every question in the course quiz.
- Seed data is validated before quiz rows are written, including option types and correct-answer indexes.
- Lesson viewer heading now displays the enrolled course name instead of a hard-coded Python label.
- The home progress preview refreshes when module completion changes.
- ESLint now applies browser globals to frontend files and Node globals to backend files; the unused component prop and middleware parameter were cleaned up.
- Added quiz-option regression tests.

## Validation performed for this update

- Frontend ESLint: passed with no errors or warnings.
- Backend automated tests: 6/6 passed.
- Production build: not verified in this environment because the uploaded Windows `node_modules` tree does not contain the Linux Rolldown native binding, and package registry access was unavailable. Run `npm install` on the target Windows machine and then `npm run build`.
- Dependency audit: not re-run successfully because the npm registry was unreachable in this environment. Previously reported dependency advisories therefore remain unresolved and must be checked/fixed on a machine with registry access.

## Secret handling

Never include `.env` files in project archives or share them. Copy `server/.env.example` to `server/.env` on your machine and enter local credentials there. The root `.env.example` is for the Vite API URL. Rotate credentials if a real `.env` file has been shared.
