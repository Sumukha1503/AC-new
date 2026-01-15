"""
URL configuration for alumni_platform project.
"""
from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/core/', include('apps.core.urls')),
    path('api/accounts/', include('apps.accounts.urls')),
    path('api/directory/', include('apps.directory.urls')),
    path('api/connections/', include('apps.connections.urls')),
    path('api/posts/', include('apps.posts.urls')),
    path('api/chat/', include('apps.chat.urls')),
    path('api/jobs/', include('apps.jobs.urls')),
    path('api/events/', include('apps.events.urls')),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
    urlpatterns += static(settings.STATIC_URL, document_root=settings.STATIC_ROOT)
