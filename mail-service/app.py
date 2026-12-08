import html
import hmac
import os
import smtplib
from email.mime.multipart import MIMEMultipart
from email.mime.text import MIMEText
from typing import Any, Dict, Optional, Tuple

from flask import Flask, jsonify, request

try:
    from dotenv import load_dotenv

    load_dotenv()
except ImportError:
    pass

app = Flask(__name__)


def _config() -> Dict[str, Any]:
    port_raw = os.environ.get("SMTP_PORT", "587").strip()
    try:
        port = int(port_raw)
    except ValueError:
        port = 587

    smtp_user = os.environ.get("SMTP_USER", "").strip()
    return {
        "host": os.environ.get("SMTP_HOST", "smtp.gmail.com").strip() or "smtp.gmail.com",
        "port": port,
        "user": smtp_user,
        "password": os.environ.get("SMTP_PASSWORD", "").strip(),
        "from_email": os.environ.get("SMTP_FROM_EMAIL", "").strip() or smtp_user,
        "from_name": os.environ.get("SMTP_FROM_NAME", "MarginPilot AI").strip() or "MarginPilot AI",
        "secret": os.environ.get("MAIL_SERVICE_SECRET", "").strip(),
    }


def _is_smtp_configured(cfg: Dict[str, Any]) -> bool:
    return bool(cfg["user"] and cfg["password"] and cfg["from_email"])


def _authorize(cfg: Dict[str, Any]) -> Optional[Tuple[Any, int]]:
    expected = cfg["secret"]
    if not expected:
        return None

    provided = request.headers.get("X-Mail-Secret", "").strip()
    if not provided:
        auth_header = request.headers.get("Authorization", "").strip()
        if auth_header.lower().startswith("bearer "):
            provided = auth_header[7:].strip()

    if not provided or not hmac.compare_digest(provided, expected):
        return jsonify({"ok": False, "error": "Unauthorized mail relay request."}), 401
    return None


def _render_email_shell(body_html: str) -> str:
    return f"""<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body {{ font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #FCFCFE; margin: 0; padding: 24px; color: #0F1833; }}
    .container {{ max-width: 520px; margin: 0 auto; background: #FFFFFF; border-radius: 16px; border: 1px solid #E2E8F0; overflow: hidden; box-shadow: 0 4px 12px rgba(15, 24, 51, 0.06); }}
    .header {{ background: #191D38; padding: 28px 32px; text-align: center; }}
    .brand {{ color: #FFFFFF; font-size: 22px; font-weight: 800; letter-spacing: -0.4px; text-decoration: none; }}
    .badge {{ background: #F18F2C; color: #FFFFFF; font-size: 11px; font-weight: 700; padding: 3px 8px; border-radius: 9999px; margin-left: 6px; }}
    .content {{ padding: 34px 32px; }}
    h2 {{ font-size: 20px; font-weight: 700; color: #0F1833; margin-top: 0; margin-bottom: 12px; }}
    p {{ font-size: 14px; line-height: 1.6; color: #475569; margin: 0 0 16px 0; }}
    .code-box {{ background: #FCFCFE; border: 2px dashed #E2E8F0; border-radius: 12px; padding: 20px; text-align: center; margin: 24px 0; }}
    .code {{ font-size: 36px; font-weight: 900; letter-spacing: 8px; color: #0F1833; font-family: monospace; }}
    .expiry {{ font-size: 12px; color: #64748B; margin-top: 8px; }}
    .btn-wrapper {{ text-align: center; margin: 26px 0; }}
    .btn {{ display: inline-block; background-color: #191D38; color: #FFFFFF !important; font-size: 14px; font-weight: 700; text-decoration: none; padding: 14px 28px; border-radius: 10px; }}
    .expiry-box {{ background: #FCFCFE; border: 1px solid #E2E8F0; border-radius: 8px; padding: 12px 16px; font-size: 12px; color: #64748B; margin-top: 20px; }}
    .link-alt {{ font-size: 11px; color: #64748B; word-break: break-all; margin-top: 16px; }}
    .link-alt a {{ color: #D17012; text-decoration: underline; }}
    .footer {{ background: #FCFCFE; padding: 18px 32px; border-top: 1px solid #E2E8F0; text-align: center; font-size: 12px; color: #64748B; }}
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <span class="brand">MarginPilot<span class="badge">AI</span></span>
    </div>
    <div class="content">
      {body_html}
    </div>
    <div class="footer">
      MarginPilot AI · Enterprise Business Intelligence &amp; Decision Automation.
    </div>
  </div>
</body>
</html>"""


def _send_smtp_message(
    cfg: Dict[str, Any],
    to_email: str,
    subject: str,
    html_content: str,
    text_content: str,
) -> Tuple[bool, str]:
    if not _is_smtp_configured(cfg):
        return False, "SMTP credentials are not configured on the mail server."

    msg = MIMEMultipart("alternative")
    msg["Subject"] = subject
    msg["From"] = f"{cfg['from_name']} <{cfg['from_email']}>"
    msg["To"] = to_email
    msg.attach(MIMEText(text_content, "plain", "utf-8"))
    msg.attach(MIMEText(html_content, "html", "utf-8"))

    try:
        if cfg["port"] == 465:
            with smtplib.SMTP_SSL(cfg["host"], cfg["port"], timeout=15) as server:
                server.ehlo()
                server.login(cfg["user"], cfg["password"])
                server.sendmail(cfg["from_email"], [to_email], msg.as_string())
        else:
            with smtplib.SMTP(cfg["host"], cfg["port"], timeout=15) as server:
                server.ehlo()
                server.starttls()
                server.ehlo()
                server.login(cfg["user"], cfg["password"])
                server.sendmail(cfg["from_email"], [to_email], msg.as_string())
        return True, "Email sent successfully"
    except Exception as exc:
        return False, str(exc)


@app.get("/")
@app.get("/health")
def health():
    cfg = _config()
    return jsonify(
        {
            "status": "ok",
            "service": "marginpilot-mail",
            "smtp_configured": _is_smtp_configured(cfg),
            "secret_enabled": bool(cfg["secret"]),
        }
    )


@app.post("/send-verification")
def send_verification():
    cfg = _config()
    auth_err = _authorize(cfg)
    if auth_err:
        return auth_err

    data = request.get_json(silent=True) or {}
    to_email = str(data.get("to_email", "")).strip()
    recipient_name = str(data.get("recipient_name", "")).strip() or "there"
    code = str(data.get("verification_code", "")).strip()

    if not to_email or "@" not in to_email or not code:
        return jsonify({"ok": False, "error": "to_email and verification_code are required."}), 400

    safe_name = html.escape(recipient_name)
    safe_code = html.escape(code)
    subject = f"{safe_code} is your MarginPilot AI verification code"

    body_html = f"""
      <h2>Verify your email address</h2>
      <p>Hi {safe_name},</p>
      <p>Thank you for creating your MarginPilot AI workspace. Enter the verification code below to confirm your email and activate your workspace:</p>
      <div class="code-box">
        <div class="code">{safe_code}</div>
        <div class="expiry">Valid for 15 minutes &bull; Do not share this code</div>
      </div>
      <p style="font-size: 13px; color: #64748B;">If you did not request this verification code, you can safely ignore this email.</p>
    """
    html_content = _render_email_shell(body_html)
    text_content = (
        f"Hi {recipient_name},\n\n"
        f"Your MarginPilot AI verification code is: {code}\n\n"
        f"This code expires in 15 minutes."
    )

    ok, detail = _send_smtp_message(cfg, to_email, subject, html_content, text_content)
    status_code = 200 if ok else 502
    return jsonify({"ok": ok, "message": detail}), status_code


@app.post("/send-password-reset")
def send_password_reset():
    cfg = _config()
    auth_err = _authorize(cfg)
    if auth_err:
        return auth_err

    data = request.get_json(silent=True) or {}
    to_email = str(data.get("to_email", "")).strip()
    recipient_name = str(data.get("recipient_name", "")).strip() or "there"
    reset_link = str(data.get("reset_link", "")).strip()

    if not to_email or "@" not in to_email or not reset_link.startswith(("http://", "https://")):
        return jsonify({"ok": False, "error": "Valid to_email and http(s) reset_link are required."}), 400

    safe_name = html.escape(recipient_name)
    safe_link = html.escape(reset_link, quote=True)
    subject = "Reset your MarginPilot AI password"

    body_html = f"""
      <h2>Reset Your Password</h2>
      <p>Hi {safe_name},</p>
      <p>We received a request to reset the password for your MarginPilot AI account. Click the button below to choose a new password:</p>
      <div class="btn-wrapper">
        <a href="{safe_link}" target="_blank" class="btn">Reset Password</a>
      </div>
      <div class="expiry-box">
        <strong>Security Notice:</strong> This password reset link is valid for <strong>10 minutes</strong> and can only be used once.
      </div>
      <div class="link-alt">
        If the button above does not work, copy and paste this link into your browser:<br>
        <a href="{safe_link}">{safe_link}</a>
      </div>
    """
    html_content = _render_email_shell(body_html)
    text_content = (
        f"Hi {recipient_name},\n\n"
        f"Reset your MarginPilot AI password using this link (expires in 10 minutes):\n"
        f"{reset_link}\n\n"
        f"If you did not request this, please ignore this email."
    )

    ok, detail = _send_smtp_message(cfg, to_email, subject, html_content, text_content)
    status_code = 200 if ok else 502
    return jsonify({"ok": ok, "message": detail}), status_code


@app.post("/send")
def send_custom():
    cfg = _config()
    auth_err = _authorize(cfg)
    if auth_err:
        return auth_err

    data = request.get_json(silent=True) or {}
    to_email = str(data.get("to_email", "")).strip()
    subject = str(data.get("subject", "")).strip()
    html_content = str(data.get("html_content", "")).strip()
    text_content = str(data.get("text_content", "")).strip() or subject

    if not to_email or "@" not in to_email or not subject or not html_content:
        return jsonify({"ok": False, "error": "to_email, subject, and html_content are required."}), 400

    ok, detail = _send_smtp_message(cfg, to_email, subject, html_content, text_content)
    status_code = 200 if ok else 502
    return jsonify({"ok": ok, "message": detail}), status_code
