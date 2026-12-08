# MarginPilot AI — Standalone Mail Service (Flask)

Standalone Flask mailing microservice designed to run on **Vercel** (`https://marginpilotai-mail.vercel.app`) or any external Python host, keeping SMTP traffic completely separate from the Render backend.

## Endpoints

- `GET /` / `GET /health` — Health check and configuration status.
- `POST /send-verification` — Sends 6-digit account verification code email.
- `POST /send-password-reset` — Sends password reset link email.
- `POST /send` — Generic transactional email endpoint (`to_email`, `subject`, `html_content`, `text_content`).

## Deploy on Vercel

1. Create a **new Vercel project** pointing to this repository (or upload only the `mail-service` folder).
2. Set **Root Directory** to `mail-service`.
3. Add these **Environment Variables** in the Vercel dashboard (no `.env` file is stored in the folder):
   - `SMTP_HOST` = `smtp.gmail.com`
   - `SMTP_PORT` = `587` (or `465` for SSL)
   - `SMTP_USER` = your Gmail or SMTP username
   - `SMTP_PASSWORD` = your Gmail App Password / SMTP key
   - `SMTP_FROM_EMAIL` = verified sender email address
   - `SMTP_FROM_NAME` = `MarginPilot AI`
   - `MAIL_SERVICE_SECRET` = strong random secret string shared with the Render backend
4. Deploy.

## Connect from Render Backend

In your **Render Web Service → Environment**, set:
- `MAIL_SERVICE_URL` = `https://marginpilotai-mail.vercel.app`
- `MAIL_SERVICE_SECRET` = exact same secret set on Vercel

## Run Locally or on Another Server

```bash
pip install -r requirements.txt
python -m flask --app app run --debug --port 5001
# or with gunicorn (Linux/macOS):
gunicorn app:app --bind 0.0.0.0:5001
```
