
from django.contrib import admin
from django.urls import path, include

urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/accounts/", include("accounts.urls")),
    path('api/auth/', include('accounts.auth_urls')),

    path("api/campaigns/", include("campaigns.urls")),
    path("api/ai/", include("ai_engine.urls")),
    path("api/adapi/", include("adapi.urls")),
]
