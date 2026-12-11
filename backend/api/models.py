from django.db import models


class PortfolioContent(models.Model):
    """Stores editable portfolio sections so changes reflect immediately without code edits."""

    key = models.CharField(max_length=50, unique=True, default="main")
    profile = models.JSONField(default=dict)
    experience = models.JSONField(default=list)
    skills = models.JSONField(default=list)
    projects = models.JSONField(default=list)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self) -> str:
        return f"PortfolioContent ({self.key}) @ {self.updated_at}"


class ContactMessage(models.Model):
    """Stores contact form inquiries submitted from the portfolio."""

    name = models.CharField(max_length=120)
    email = models.EmailField()
    subject = models.CharField(max_length=200, blank=True)
    message = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self) -> str:
        return f"{self.name} <{self.email}> - {self.subject or 'No Subject'}"
