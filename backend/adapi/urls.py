from django.urls import path, include
from . import views

urlpatterns = [
    path("", views.connectors, name="ad-connectors"),
    path("sync/", views.sync_campaign, name="ad-sync"),
]
from . import oauth_urls
urlpatterns += oauth_urls.__dict__.get('urlpatterns', [])
