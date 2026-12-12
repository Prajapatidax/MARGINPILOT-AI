from typing import Any, Dict

from fastapi import APIRouter, HTTPException, status
from fastapi.responses import RedirectResponse

from app.services.storage_service import storage_service

router = APIRouter()

DEMO_VIDEO_KEY = "demo/product-video.mp4"
DEMO_VIDEO_EXPIRY_SECONDS = 3600


def _resolve_demo_video_url() -> str:
    """Generates a time-limited URL for the product demo video from configured storage."""
    url = storage_service.get_presigned_url(DEMO_VIDEO_KEY, expiry=DEMO_VIDEO_EXPIRY_SECONDS)
    if not url:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Demo video storage is currently unavailable.",
        )
    return url


@router.get("/demo-video", status_code=status.HTTP_200_OK)
def get_demo_video_metadata() -> Dict[str, Any]:
    """Returns a fresh presigned Neon Bucket URL for the public product demo video."""
    url = _resolve_demo_video_url()
    return {
        "url": url,
        "key": DEMO_VIDEO_KEY,
        "content_type": "video/mp4",
        "storage": storage_service.mode,
        "expires_in": DEMO_VIDEO_EXPIRY_SECONDS,
    }


@router.get("/demo-video/stream")
def stream_demo_video() -> RedirectResponse:
    """Redirects media requests to a fresh presigned Neon Bucket URL for range streaming."""
    url = _resolve_demo_video_url()
    if not url.startswith(("http://", "https://")):
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Demo video is only served from remote object storage.",
        )
    return RedirectResponse(url=url, status_code=status.HTTP_307_TEMPORARY_REDIRECT)
