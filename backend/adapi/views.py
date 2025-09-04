from rest_framework.decorators import api_view
from rest_framework.response import Response

@api_view(['GET'])
def connectors(request):
    # Placeholder list of supported connectors and their status
    connectors = [
        {"platform":"facebook","status":"not-configured"},
        {"platform":"google","status":"not-configured"},
        {"platform":"tiktok","status":"not-configured"},
        {"platform":"youtube","status":"not-configured"},
    ]
    return Response({"connectors": connectors})

@api_view(['POST'])
def sync_campaign(request):
    # Placeholder: accept a campaign id and pretend to sync to network
    campaign_id = request.data.get('campaign_id')
    return Response({"campaign_id": campaign_id, "status": "queued"})

from django.shortcuts import redirect
from django.http import JsonResponse
import uuid

# Placeholder OAuth2 start endpoints - in production, redirect to provider auth URLs
def oauth_start(request, provider):
    # generate a fake state and pretend to redirect
    state = str(uuid.uuid4())
    # In a real flow, you'd redirect to the provider's auth URL with client_id, redirect_uri, state, scope
    return JsonResponse({"provider": provider, "redirect_to": f"https://auth.example.com/{provider}/authorize?state={state}"})

# Placeholder callback endpoint - exchange code for token (mock)
def oauth_callback(request, provider):
    # provider would be 'meta' or 'google'
    code = request.GET.get('code', 'demo-code')
    # In real flow, exchange code for access token. Here we return a fake token.
    token = f"fake-{provider}-access-token-{code}"
    return JsonResponse({"provider": provider, "access_token": token})
