from rest_framework import viewsets, filters
from django_filters.rest_framework import DjangoFilterBackend
from .models import Event, EventRegistration
from .serializers import EventSerializer, EventRegistrationSerializer


class EventViewSet(viewsets.ModelViewSet):
    """ViewSet for managing events"""
    serializer_class = EventSerializer
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    search_fields = ['title', 'description', 'location']
    filterset_fields = ['event_type', 'is_virtual']
    ordering_fields = ['start_time', 'created_at']
    
    def get_queryset(self):
        return Event.objects.filter(organizer__college=self.request.user.college)
    
    def perform_create(self, serializer):
        serializer.save(organizer=self.request.user)


class EventRegistrationViewSet(viewsets.ModelViewSet):
    """ViewSet for managing event registrations"""
    serializer_class = EventRegistrationSerializer
    
    def get_queryset(self):
        return EventRegistration.objects.filter(participant=self.request.user)
    
    def perform_create(self, serializer):
        serializer.save(participant=self.request.user)
