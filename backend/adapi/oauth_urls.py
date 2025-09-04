
from django.urls import path
from . import views

urlpatterns = [
    path('oauth/<str:provider>/start/', views.oauth_start, name='oauth-start'),
    path('oauth/<str:provider>/callback/', views.oauth_callback, name='oauth-callback'),
]
