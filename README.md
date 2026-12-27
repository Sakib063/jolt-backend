# JOLT backend

The API for **JOLT: Job Opportunity Log & Tracker**, built with Express and MongoDB. It serves the
Android app and the intro site.

**[Download the APK from GitHub](https://github.com/Sakib063/jolt-android-/releases/latest/download/jolt.apk)**
(Android 7.0 or newer) · [All releases](https://github.com/Sakib063/jolt-android-/releases)

## What it does

- Accounts and saved jobs, with each user seeing only their own
- Extracts job details from a pasted post with Google Gemini
- Suggests up to two YouTube tutorials per skill, cached for 30 days
- Reviews, download counts and the admin panel's data for the site
- Logs errors to the console and `logs/error.log`, and shows a health page at `/health`

## API

Routes marked with a lock are only for logged-in users.

| Route | Methods | |
|---|---|---|
| `/api/auth/register`, `/api/auth/login` | POST | |
| `/api/users/me` | GET, PATCH | 🔒 |
| `/api/jobs` | GET, POST | 🔒 |
| `/api/jobs/extract` | POST | 🔒 |
| `/api/jobs/:id` | GET, PATCH, DELETE | 🔒 |
| `/api/jobs/:id/tutorials` | GET | 🔒 |
| `/api/reviews` | GET, POST | |
| `/api/downloads`, `/api/downloads/apk` | GET | |
| `/api/health` | GET | |

## Related projects

- [Android app](https://github.com/Sakib063/jolt-android-)
- [Intro site](https://github.com/Sakib063/jolt-frontend)
