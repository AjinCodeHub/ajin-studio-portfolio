import json
import shutil
from pathlib import Path
from django.conf import settings
from django.http import FileResponse, Http404
from rest_framework import status
from rest_framework.decorators import api_view, parser_classes
from rest_framework.parsers import MultiPartParser
from rest_framework.response import Response

from .data import EXPERIENCE_DATA, PROFILE_DATA, PROJECTS_DATA, SKILLS_DATA
from .models import ContactMessage, PortfolioContent
from .serializers import ContactMessageSerializer


def get_portfolio_content() -> PortfolioContent:
    """Return the singleton PortfolioContent row, seeding defaults on first access."""
    obj, created = PortfolioContent.objects.get_or_create(
        key="main",
        defaults={
            "profile": PROFILE_DATA,
            "experience": EXPERIENCE_DATA,
            "skills": SKILLS_DATA,
            "projects": PROJECTS_DATA,
        },
    )
    if not created:
        changed = False
        if not obj.profile:
            obj.profile = PROFILE_DATA
            changed = True
        if obj.experience is None or (isinstance(obj.experience, list) and len(obj.experience) == 0 and obj.updated_at is None):
            obj.experience = EXPERIENCE_DATA
            changed = True
        if changed:
            obj.save()
    return obj


def _is_admin_authorized(request) -> bool:
    passcode = request.headers.get("X-Admin-Passcode", "")
    return passcode == settings.PORTFOLIO_ADMIN_PASSCODE


def _sync_to_frontend_fallback(profile: dict, experience: list, skills: list, projects: list) -> bool:
    """Write current DB content into frontend/src/data/fallbackData.js for static/Git deploys."""
    frontend_data_path = settings.BASE_DIR.parent / "frontend" / "src" / "data" / "fallbackData.js"
    if not frontend_data_path.parent.exists():
        return False

    static_profile = json.loads(json.dumps(profile or {}))
    resume_meta = static_profile.get("resume") or {}
    filename = Path(resume_meta.get("filename") or settings.RESUME_FILENAME).name
    resume_meta["filename"] = filename
    resume_meta["download_url"] = f"/resume/{filename}"
    static_profile["resume"] = resume_meta

    content_js = (
        f"export const FALLBACK_PROFILE = {json.dumps(static_profile, indent=2, ensure_ascii=False)};\n\n"
        f"export const FALLBACK_SKILLS = {json.dumps(skills or [], indent=2, ensure_ascii=False)};\n\n"
        f"export const FALLBACK_PROJECTS = {json.dumps(projects or [], indent=2, ensure_ascii=False)};\n\n"
        f"export const FALLBACK_EXPERIENCE = {json.dumps(experience or [], indent=2, ensure_ascii=False)};\n"
    )
    frontend_data_path.write_text(content_js, encoding="utf-8")
    return True


@api_view(["GET"])
def profile_view(request):
    """Return portfolio owner profile, roles, availability, and social links."""
    content = get_portfolio_content()
    return Response(content.profile)


@api_view(["GET"])
def experience_view(request):
    """Return internship and work experience entries."""
    content = get_portfolio_content()
    return Response({"experience": content.experience})


@api_view(["GET"])
def skills_view(request):
    """Return categorized technical skills."""
    content = get_portfolio_content()
    return Response({"skills": content.skills})


@api_view(["GET"])
def projects_view(request):
    """Return portfolio projects."""
    content = get_portfolio_content()
    return Response({"projects": content.projects})


@api_view(["POST"])
def contact_view(request):
    """Validate and persist a contact inquiry."""
    serializer = ContactMessageSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response(
            {
                "status": "success",
                "message": "Thank you for reaching out! Your message has been received.",
                "data": serializer.data,
            },
            status=status.HTTP_201_CREATED,
        )
    return Response(
        {"status": "error", "errors": serializer.errors},
        status=status.HTTP_400_BAD_REQUEST,
    )


@api_view(["GET"])
def resume_download_view(request):
    """Stream the active resume PDF from media/resume/ using its uploaded filename."""
    content = get_portfolio_content()
    raw_name = (content.profile or {}).get("resume", {}).get("filename") or settings.RESUME_FILENAME
    safe_name = Path(raw_name).name
    resume_path = Path(settings.MEDIA_ROOT) / "resume" / safe_name

    if not resume_path.exists():
        # Fallback to default seeded filename if custom file is missing
        fallback_path = Path(settings.MEDIA_ROOT) / "resume" / settings.RESUME_FILENAME
        if not fallback_path.exists():
            raise Http404("Resume PDF not found on server.")
        resume_path = fallback_path
        safe_name = settings.RESUME_FILENAME

    response = FileResponse(open(resume_path, "rb"), content_type="application/pdf")
    response["Content-Disposition"] = f'attachment; filename="{safe_name}"'
    return response


@api_view(["POST"])
def admin_login_view(request):
    """Verify the admin passcode for the no-code portfolio editor."""
    passcode = (request.data.get("passcode") or "").strip()
    if passcode == settings.PORTFOLIO_ADMIN_PASSCODE:
        return Response({"status": "ok"})
    return Response(
        {"status": "error", "message": "Invalid admin passcode."},
        status=status.HTTP_401_UNAUTHORIZED,
    )


@api_view(["GET", "PUT"])
def admin_content_view(request):
    """Read or update all editable portfolio sections and contact inbox."""
    if not _is_admin_authorized(request):
        return Response({"detail": "Unauthorized"}, status=status.HTTP_401_UNAUTHORIZED)

    content = get_portfolio_content()

    if request.method == "GET":
        messages = ContactMessageSerializer(ContactMessage.objects.all(), many=True).data
        return Response(
            {
                "profile": content.profile,
                "experience": content.experience,
                "skills": content.skills,
                "projects": content.projects,
                "messages": messages,
                "updated_at": content.updated_at,
            }
        )

    payload = request.data
    if "profile" in payload and isinstance(payload["profile"], dict):
        content.profile = payload["profile"]
    if "experience" in payload and isinstance(payload["experience"], list):
        content.experience = payload["experience"]
    if "skills" in payload and isinstance(payload["skills"], list):
        content.skills = payload["skills"]
    if "projects" in payload and isinstance(payload["projects"], list):
        content.projects = payload["projects"]

    content.save()
    synced = _sync_to_frontend_fallback(
        content.profile, content.experience, content.skills, content.projects
    )
    return Response(
        {
            "status": "saved",
            "synced_to_frontend": synced,
            "profile": content.profile,
            "experience": content.experience,
            "skills": content.skills,
            "projects": content.projects,
            "updated_at": content.updated_at,
        }
    )


@api_view(["POST"])
@parser_classes([MultiPartParser])
def admin_resume_upload_view(request):
    """Upload a new resume PDF (up to MAX_RESUME_SIZE_MB) keeping its original filename."""
    if not _is_admin_authorized(request):
        return Response({"detail": "Unauthorized"}, status=status.HTTP_401_UNAUTHORIZED)

    uploaded = request.FILES.get("file")
    if not uploaded:
        return Response({"message": "Please select a PDF file."}, status=status.HTTP_400_BAD_REQUEST)

    if not uploaded.name.lower().endswith(".pdf"):
        return Response({"message": "Only .pdf files are supported."}, status=status.HTTP_400_BAD_REQUEST)

    if uploaded.size > settings.MAX_RESUME_SIZE_BYTES:
        return Response(
            {
                "message": f"File too large. Maximum allowed resume size is {settings.MAX_RESUME_SIZE_MB} MB."
            },
            status=status.HTTP_400_BAD_REQUEST,
        )

    safe_name = Path(uploaded.name).name
    resume_dir = Path(settings.MEDIA_ROOT) / "resume"
    resume_dir.mkdir(parents=True, exist_ok=True)
    target = resume_dir / safe_name

    with open(target, "wb+") as destination:
        for chunk in uploaded.chunks():
            destination.write(chunk)

    content = get_portfolio_content()
    profile = dict(content.profile or {})
    resume_meta = dict(profile.get("resume") or {})
    resume_meta["filename"] = safe_name
    profile["resume"] = resume_meta
    content.profile = profile
    content.save()

    frontend_resume_dir = settings.BASE_DIR.parent / "frontend" / "public" / "resume"
    if frontend_resume_dir.parent.exists():
        frontend_resume_dir.mkdir(parents=True, exist_ok=True)
        shutil.copy2(target, frontend_resume_dir / safe_name)

    _sync_to_frontend_fallback(
        content.profile, content.experience, content.skills, content.projects
    )

    return Response({"status": "uploaded", "filename": safe_name})


@api_view(["DELETE"])
def admin_message_delete_view(request, message_id: int):
    """Delete a contact message from the admin inbox."""
    if not _is_admin_authorized(request):
        return Response({"detail": "Unauthorized"}, status=status.HTTP_401_UNAUTHORIZED)

    deleted, _ = ContactMessage.objects.filter(id=message_id).delete()
    if not deleted:
        return Response({"detail": "Not found"}, status=status.HTTP_404_NOT_FOUND)
    return Response({"status": "deleted"})
