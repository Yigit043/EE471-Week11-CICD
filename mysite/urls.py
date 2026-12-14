from pathlib import Path

from django.contrib import admin
from django.http import HttpResponse, JsonResponse
from django.urls import include, path

# The VERSION file is written by semantic-release (publish/bump_version.py).
VERSION_FILE = Path(__file__).resolve().parent.parent / "VERSION"


def version(request):
    """Return the version of the deployed app, for example 1.0.0."""
    return HttpResponse(VERSION_FILE.read_text().strip(), content_type="text/plain")


def hello(request):
    """Return a greeting for the required name parameter."""
    name = (request.GET.get("name") or "").strip()
    if not name:
        return JsonResponse({"error": "The name parameter is required."}, status=400)
    return JsonResponse({"message": f"Hello, {name}!"})


urlpatterns = [
    path("polls/", include("polls.urls")),
    path("admin/", admin.site.urls),
    path("api/hello/", hello, name="hello"),
    path("version/", version, name="version"),
]
