from rest_framework import viewsets, filters
from django_filters.rest_framework import DjangoFilterBackend
from .models import AlumniProfile, StudentProfile
from .serializers import AlumniProfileSerializer, StudentProfileSerializer


class AlumniProfileViewSet(viewsets.ReadOnlyModelViewSet):
    """ViewSet for alumni directory"""
    serializer_class = AlumniProfileSerializer
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    search_fields = ['user__first_name', 'user__last_name', 'user__current_company', 'industry']
    ordering_fields = ['user__graduation_year', 'created_at']
    
    def get_queryset(self):
        return AlumniProfile.objects.filter(user__college=self.request.user.college)


class StudentProfileViewSet(viewsets.ReadOnlyModelViewSet):
    """ViewSet for student directory"""
    serializer_class = StudentProfileSerializer
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    search_fields = ['user__first_name', 'user__last_name', 'user__department']
    ordering_fields = ['user__graduation_year', 'semester']
    
    def get_queryset(self):
        return StudentProfile.objects.filter(user__college=self.request.user.college)
