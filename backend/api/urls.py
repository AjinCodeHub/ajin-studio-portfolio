from django.urls import path
from . import views

urlpatterns = [
    path("profile/", views.profile_view, name="api-profile"),
    path("experience/", views.experience_view, name="api-experience"),
    path("skills/", views.skills_view, name="api-skills"),
    path("projects/", views.projects_view, name="api-projects"),
    path("contact/", views.contact_view, name="api-contact"),
    path("resume/download/", views.resume_download_view, name="api-resume-download"),
    path("admin/login/", views.admin_login_view, name="api-admin-login"),
    path("admin/content/", views.admin_content_view, name="api-admin-content"),
    path("admin/resume/", views.admin_resume_upload_view, name="api-admin-resume"),
    path("admin/messages/<int:message_id>/", views.admin_message_delete_view, name="api-admin-message-delete"),
]
