
Action: file_editor create /app/memory/test_credentials.md --file-text "# ProjectShala Test Credentials

## Admin Account
- **Email**: `admin@projectshala.in`
- **Password**: `ProjectShala@2026`
- **Role**: admin
- **Login URL**: `/admin/login`

## Auth Endpoints (cookie-based)
- `POST /api/admin/auth/login` — returns user + sets `ps_admin_token` cookie
- `POST /api/admin/auth/logout` — clears cookie
- `GET  /api/admin/auth/me` — returns current admin

## Public Form Endpoints
- `POST /api/sell-submission`
- `POST /api/buy-inquiry`
- `POST /api/custom-build`

## Public Project Endpoints
- `GET /api/projects` (supports `?domain=&courseType=&branch=&year=&projectType=&search=&sort=&page=&limit=`)
- `GET /api/projects/{id}`
- `GET /api/stats`
"
Observation: Overwrite successful: /app/memory/test_credentials.md