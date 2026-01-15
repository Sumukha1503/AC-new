from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import CollegeViewSet, UserViewSet

router = DefaultRouter()
router.register(r'colleges', CollegeViewSet)
router.register(r'users', UserViewSet)

urlpatterns = [
    path('', include(router.urls)),
]
