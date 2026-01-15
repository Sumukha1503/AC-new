from rest_framework import serializers
from apps.core.serializers import UserSerializer
from .models import Connection


class ConnectionSerializer(serializers.ModelSerializer):
    sender = UserSerializer(read_only=True)
    receiver = UserSerializer(read_only=True)
    
    class Meta:
        model = Connection
        fields = '__all__'
        read_only_fields = ['sender', 'created_at']
