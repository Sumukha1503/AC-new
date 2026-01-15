from rest_framework import serializers
from .models import College, User


class CollegeSerializer(serializers.ModelSerializer):
    class Meta:
        model = College
        fields = ['id', 'name', 'slug', 'domain', 'logo', 'description', 'website', 'is_active']
        read_only_fields = ['id']


class UserSerializer(serializers.ModelSerializer):
    college_name = serializers.CharField(source='college.name', read_only=True)
    
    class Meta:
        model = User
        fields = [
            'id', 'username', 'email', 'first_name', 'last_name',
            'college', 'college_name', 'user_type', 'profile_picture',
            'bio', 'phone', 'graduation_year', 'department',
            'current_company', 'current_position', 'location',
            'linkedin_url', 'github_url', 'is_verified', 'created_at'
        ]
        read_only_fields = ['id', 'created_at', 'is_verified']
        extra_kwargs = {'password': {'write_only': True}}
