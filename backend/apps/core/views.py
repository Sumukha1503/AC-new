from rest_framework import viewsets, permissions
from .models import College, User
from .serializers import CollegeSerializer, UserSerializer


class CollegeViewSet(viewsets.ReadOnlyModelViewSet):
    """ViewSet for viewing colleges"""
    queryset = College.objects.filter(is_active=True)
    serializer_class = CollegeSerializer
    permission_classes = [permissions.AllowAny]
    lookup_field = 'slug'


class UserViewSet(viewsets.ModelViewSet):
    """ViewSet for managing users"""
    queryset = User.objects.all()
    serializer_class = UserSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        """Filter users by college"""
        user = self.request.user
        return User.objects.filter(college=user.college)
