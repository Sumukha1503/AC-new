"""
Authentication and account management models.
"""
from django.db import models
from apps.core.models import User, BaseModel


class UserProfile(BaseModel):
    """Extended user profile information"""
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='profile')
    skills = models.JSONField(default=list, blank=True)
    interests = models.JSONField(default=list, blank=True)
    achievements = models.TextField(blank=True)
    resume = models.FileField(upload_to='resumes/', null=True, blank=True)
    
    def __str__(self):
        return f"Profile of {self.user.username}"


class VerificationToken(BaseModel):
    """Email verification tokens"""
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    token = models.CharField(max_length=255, unique=True)
    expires_at = models.DateTimeField()
    is_used = models.BooleanField(default=False)
    
    def __str__(self):
        return f"Token for {self.user.email}"
