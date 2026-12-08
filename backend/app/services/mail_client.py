import os
from typing import Dict, Any, Tuple
import httpx
from app.core.config import settings


class MailServiceClient:
    """Forwards transactional email payloads to the standalone external mail server over HTTPS."""

    def _base_url(self) -> str:
        return (settings.MAIL_SERVICE_URL or "").strip().rstrip("/")

    def is_configured(self) -> bool:
        return bool(self._base_url())

    def _post(self, path: str, payload: Dict[str, Any]) -> Tuple[bool, str]:
        if os.environ.get("TESTING") == "true" or not self.is_configured():
            print(f"[MAIL RELAY] External mail service skipped ({path}) for {payload.get('to_email')}")
            return True, "Skipped: MAIL_SERVICE_URL not configured or in test mode"

        url = f"{self._base_url()}{path}"
        headers = {"Content-Type": "application/json"}
        if settings.MAIL_SERVICE_SECRET:
            headers["X-Mail-Secret"] = settings.MAIL_SERVICE_SECRET

        try:
            response = httpx.post(url, json=payload, headers=headers, timeout=15.0)
            if response.is_success:
                print(f"[MAIL RELAY] Delivered request ({path}) for {payload.get('to_email')}")
                return True, "Dispatched to mail service"
            print(f"[MAIL RELAY ERROR] {url} returned HTTP {response.status_code}: {response.text}")
            return False, f"HTTP {response.status_code}"
        except Exception as exc:
            print(f"[MAIL RELAY ERROR] Request to {url} failed: {exc}")
            return False, str(exc)

    def send_verification_email(self, to_email: str, recipient_name: str, verification_code: str) -> Tuple[bool, str]:
        """Requests verification code delivery from the standalone mail microservice."""
        return self._post(
            "/send-verification",
            {
                "to_email": to_email,
                "recipient_name": recipient_name,
                "verification_code": verification_code,
            },
        )

    def send_password_reset_email(self, to_email: str, recipient_name: str, reset_link: str) -> Tuple[bool, str]:
        """Requests password reset link delivery from the standalone mail microservice."""
        return self._post(
            "/send-password-reset",
            {
                "to_email": to_email,
                "recipient_name": recipient_name,
                "reset_link": reset_link,
            },
        )


mail_client = MailServiceClient()
