from django.db import models
from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from .models import Connection
from .serializers import ConnectionSerializer


class ConnectionViewSet(viewsets.ModelViewSet):
    """ViewSet for managing connections"""
    serializer_class = ConnectionSerializer
    
    def get_queryset(self):
        user = self.request.user
        return Connection.objects.filter(
            models.Q(sender=user) | models.Q(receiver=user)
        )
    
    def perform_create(self, serializer):
        serializer.save(sender=self.request.user)
    
    @action(detail=True, methods=['post'])
    def accept(self, request, pk=None):
        """Accept a connection request"""
        connection = self.get_object()
        if connection.receiver == request.user:
            connection.status = 'accepted'
            connection.save()
            return Response({'status': 'accepted'})
        return Response({'error': 'Not authorized'}, status=status.HTTP_403_FORBIDDEN)
    
    @action(detail=True, methods=['post'])
    def reject(self, request, pk=None):
        """Reject a connection request"""
        connection = self.get_object()
        if connection.receiver == request.user:
            connection.status = 'rejected'
            connection.save()
            return Response({'status': 'rejected'})
        return Response({'error': 'Not authorized'}, status=status.HTTP_403_FORBIDDEN)
