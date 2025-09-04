from django.urls import path
from . import views

urlpatterns = [
    path("", views.CampaignListCreate.as_view(), name="campaign-list"),
    path("<int:pk>/", views.CampaignDetail.as_view(), name="campaign-detail"),
]