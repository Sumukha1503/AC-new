from django.contrib import admin
from .models import College, User


@admin.register(College)
class CollegeAdmin(admin.ModelAdmin):
    list_display = ['name', 'slug', 'domain', 'is_active', 'created_at']
    list_filter = ['is_active', 'created_at']
    search_fields = ['name', 'slug', 'domain']
    prepopulated_fields = {'slug': ('name',)}


@admin.register(User)
class UserAdmin(admin.ModelAdmin):
    list_display = ['username', 'email', 'college', 'user_type', 'is_verified', 'created_at']
    list_filter = ['user_type', 'is_verified', 'college', 'created_at']
    search_fields = ['username', 'email', 'first_name', 'last_name']
    readonly_fields = ['created_at', 'updated_at']
