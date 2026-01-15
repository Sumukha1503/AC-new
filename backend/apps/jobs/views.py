from django.db import models
from rest_framework import viewsets, filters
from django_filters.rest_framework import DjangoFilterBackend
from .models import Job, JobApplication
from .serializers import JobSerializer, JobApplicationSerializer


class JobViewSet(viewsets.ModelViewSet):
    """ViewSet for managing job postings"""
    serializer_class = JobSerializer
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    search_fields = ['title', 'company', 'location']
    filterset_fields = ['job_type', 'is_active']
    ordering_fields = ['created_at', 'deadline']
    
    def get_queryset(self):
        return Job.objects.filter(posted_by__college=self.request.user.college, is_active=True)
    
    def perform_create(self, serializer):
        serializer.save(posted_by=self.request.user)


class JobApplicationViewSet(viewsets.ModelViewSet):
    """ViewSet for managing job applications"""
    serializer_class = JobApplicationSerializer
    
    def get_queryset(self):
        user = self.request.user
        # Users can see their own applications or applications to their job postings
        return JobApplication.objects.filter(
            models.Q(applicant=user) | models.Q(job__posted_by=user)
        )
    
    def perform_create(self, serializer):
        serializer.save(applicant=self.request.user)
