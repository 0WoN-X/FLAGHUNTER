# FLAGHUNTER

### A Cybersecurity Capture-the-Flag (CTF) Training Platform

FLAGHUNTER is a web-based cybersecurity training platform designed to help students develop practical security skills through interactive Capture-the-Flag (CTF) challenges.

## Features

- User registration and authentication.
- Student and administrator roles.
- Five cybersecurity challenge categories.
- 25 cybersecurity challenges with supporting evidence files.
- Challenge difficulty levels and point values.
- Secure flag verification.
- Optional hints with score penalties.
- Student progress and leaderboard.
- Admin controls for activating and deactivating challenges and users.
- Responsive interface.

## Technologies Used

| Technology | Purpose |
|---|---|
| Next.js 16 | Full-stack React framework |
| React 19 | User interface |
| TypeScript | Type-safe development |
| Tailwind CSS | Styling and responsive design |
| Auth.js | Authentication and session management |
| Prisma ORM 8 RC | Database access and data modeling |
| MySQL 8.4 | Relational database |
| mysql2 | MySQL connection pool |
| bcryptjs | Password hashing |
| Node.js | JavaScript runtime |

## Project Structure

```text
src/
├── app/
│   ├── api/
│   │   ├── register/
│   │   ├── auth/
│   │   ├── challenges/
│   │   └── admin/
│   ├── admin/
│   ├── challenges/
│   ├── dashboard/
│   ├── leaderboard/
│   ├── login/
│   ├── profile/
│   └── register/
├── lib/
├── prisma/
└── auth.ts

public/
└── challenges/
    └── challenge evidence PDF files
```

## Requirements

- Node.js (LTS recommended).
- npm.
- MySQL 8.4 or a compatible MySQL database.
- Git.

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/OWoN-X/FLAGHUNTER.git
cd FLAGHUNTER
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root:

```env
DATABASE_URL="your_mysql_connection_string"
AUTH_SECRET="your_auth_secret"
```

Use your own database connection string and a securely generated authentication secret. Never commit `.env` or expose credentials publicly.

### 4. Prepare the database

Create the MySQL database and configure the Prisma database contract according to the project's database configuration.

Ensure the required tables and challenge data are available before starting the application.

### 5. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Security

- Passwords are hashed using bcryptjs.
- Flag verification is performed on the server.
- SHA-256 digest comparison uses timing-safe comparison.
- Protected API routes require authenticated sessions.
- Administrative operations require administrator authorization.
- Challenge submission and hint endpoints use request rate limiting.

## GitHub Repository

[FLAGHUNTER – GitHub](https://github.com/OWoN-X/FLAGHUNTER)

## Academic Information

- **Project:** FLAGHUNTER
- **Course:** Web Application Development
- **Academic Year:** 2026–2027
- **Institution:** University of Laghouat
- **Department:** Computer Science
- **Instructor:** Dr. Sarra Boudouh
- **Group:** G09

## Team Members

- AZEDINE ELMEHDI MOHAMED TAHER
- Rais Djamel Eddine
- DENDENE MOHAMED OUAIL
- HACHACHENA AMEUR
- DACI OMAR FATHI

## License

This project was developed as an academic Web Application Development project.
