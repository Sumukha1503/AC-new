from rest_framework import serializers
from apps.core.models import User
from .models import UserProfile


class UserRegistrationSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)
    
    class Meta:
        model = User
        fields = ['username', 'email', 'password', 'first_name', 'last_name', 'college', 'user_type']
    
    def create(self, validated_data):
        user = User.objects.create_user(**validated_data)
        UserProfile.objects.create(user=user)
        return user


class UserProfileSerializer(serializers.ModelSerializer):
    college_name = serializers.CharField(source='college.name', read_only=True)
    
    class Meta:
        model = User
        fields = [
            'id', 'username', 'email', 'first_name', 'last_name',
            'college', 'college_name', 'user_type', 'profile_picture',
            'bio', 'phone', 'graduation_year', 'department',
            'current_company', 'current_position', 'location',
            'linkedin_url', 'github_url', 'is_verified'
        ]
        read_only_fields = ['id', 'is_verified']
