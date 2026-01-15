"""
WebSocket URL routing for alumni_platform project.
"""
from django.urls import path
from apps.chat import routing as chat_routing

websocket_urlpatterns = [
    *chat_routing.websocket_urlpatterns,
]
