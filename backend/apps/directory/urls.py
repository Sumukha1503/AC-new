from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import AlumniProfileViewSet, StudentProfileViewSet

router = DefaultRouter()
router.register(r'alumni', AlumniProfileViewSet, basename='alumni')
router.register(r'students', StudentProfileViewSet, basename='students')

urlpatterns = [
    path('', include(router.urls)),
]
