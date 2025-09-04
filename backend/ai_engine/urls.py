from django.urls import path
from . import views

urlpatterns = [
    path("text/", views.generate_text, name="ai-generate-text"),
    path("image/", views.generate_image, name="ai-generate-image"),
]