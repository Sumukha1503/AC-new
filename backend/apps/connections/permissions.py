from rest_framework import permissions


class IsReceiverOrReadOnly(permissions.BasePermission):
    """Only receiver can accept/reject connection requests"""
    
    def has_object_permission(self, request, view, obj):
        if request.method in permissions.SAFE_METHODS:
            return obj.sender == request.user or obj.receiver == request.user
        return obj.receiver == request.user
