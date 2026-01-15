"""
Events and mentorship models.
"""
from django.db import models
from apps.core.models import User, BaseModel


class Event(BaseModel):
    """Event model"""
    organizer = models.ForeignKey(User, on_delete=models.CASCADE, related_name='organized_events')
    title = models.CharField(max_length=255)
    description = models.TextField()
    event_type = models.CharField(max_length=50, choices=[
        ('workshop', 'Workshop'),
        ('seminar', 'Seminar'),
        ('networking', 'Networking'),
        ('mentorship', 'Mentorship'),
        ('other', 'Other'),
    ])
    location = models.CharField(max_length=255)
    is_virtual = models.BooleanField(default=False)
    meeting_link = models.URLField(blank=True)
    start_time = models.DateTimeField()
    end_time = models.DateTimeField()
    max_participants = models.IntegerField(null=True, blank=True)
    image = models.ImageField(upload_to='events/', null=True, blank=True)
    
    class Meta:
        ordering = ['start_time']
    
    def __str__(self):
        return self.title


class EventRegistration(BaseModel):
    """Event registration model"""
    event = models.ForeignKey(Event, on_delete=models.CASCADE, related_name='registrations')
    participant = models.ForeignKey(User, on_delete=models.CASCADE, related_name='event_registrations')
    status = models.CharField(max_length=50, choices=[
        ('registered', 'Registered'),
        ('attended', 'Attended'),
        ('cancelled', 'Cancelled'),
    ], default='registered')
    
    class Meta:
        unique_together = ['event', 'participant']
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.participant.username} -> {self.event.title}"
