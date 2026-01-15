from rest_framework import serializers
from apps.core.serializers import UserSerializer
from .models import Event, EventRegistration


class EventSerializer(serializers.ModelSerializer):
    organizer = UserSerializer(read_only=True)
    registered_count = serializers.SerializerMethodField()
    
    class Meta:
        model = Event
        fields = '__all__'
        read_only_fields = ['organizer', 'created_at']
    
    def get_registered_count(self, obj):
        return obj.registrations.filter(status='registered').count()


class EventRegistrationSerializer(serializers.ModelSerializer):
    participant = UserSerializer(read_only=True)
    event = EventSerializer(read_only=True)
    
    class Meta:
        model = EventRegistration
        fields = '__all__'
        read_only_fields = ['participant', 'created_at']
