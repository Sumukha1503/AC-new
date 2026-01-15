import django_filters
from .models import AlumniProfile, StudentProfile


class AlumniProfileFilter(django_filters.FilterSet):
    graduation_year = django_filters.NumberFilter(field_name='user__graduation_year')
    department = django_filters.CharFilter(field_name='user__department', lookup_expr='icontains')
    industry = django_filters.CharFilter(lookup_expr='icontains')
    mentorship_available = django_filters.BooleanFilter()
    
    class Meta:
        model = AlumniProfile
        fields = ['graduation_year', 'department', 'industry', 'mentorship_available']


class StudentProfileFilter(django_filters.FilterSet):
    graduation_year = django_filters.NumberFilter(field_name='user__graduation_year')
    department = django_filters.CharFilter(field_name='user__department', lookup_expr='icontains')
    semester = django_filters.NumberFilter()
    seeking_mentorship = django_filters.BooleanFilter()
    
    class Meta:
        model = StudentProfile
        fields = ['graduation_year', 'department', 'semester', 'seeking_mentorship']
