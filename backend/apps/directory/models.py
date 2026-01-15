"""
Alumni and student directory models.
"""
from django.db import models
from apps.core.models import User, BaseModel


class AlumniProfile(BaseModel):
    """Extended profile for alumni"""
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='alumni_profile')
    industry = models.CharField(max_length=100, blank=True)
    experience_years = models.IntegerField(default=0)
    mentorship_available = models.BooleanField(default=False)
    mentorship_areas = models.JSONField(default=list, blank=True)
    
    def __str__(self):
        return f"Alumni Profile: {self.user.get_full_name()}"


class StudentProfile(BaseModel):
    """Extended profile for students"""
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='student_profile')
    enrollment_number = models.CharField(max_length=50, unique=True)
    semester = models.IntegerField(default=1)
    gpa = models.DecimalField(max_digits=4, decimal_places=2, null=True, blank=True)
    seeking_mentorship = models.BooleanField(default=False)
    career_interests = models.JSONField(default=list, blank=True)
    
    def __str__(self):
        return f"Student Profile: {self.user.get_full_name()}"
