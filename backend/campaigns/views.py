from rest_framework import generics, permissions

from asgiref.sync import async_to_sync
from channels.layers import get_channel_layer

def broadcast_campaign_event(event_type, payload):
    channel_layer = get_channel_layer()
    async_to_sync(channel_layer.group_send)(
        "campaign_updates",
        {
            "type": "campaign_update",
            "event": event_type,
            "payload": payload,
        }
    )

from .models import Campaign
from .serializers import CampaignSerializer



class CampaignListCreate(generics.ListCreateAPIView):
    queryset = Campaign.objects.all()
    serializer_class = CampaignSerializer

    def perform_create(self, serializer):
        obj = serializer.save()
        broadcast_campaign_event("created", CampaignSerializer(obj).data)

class CampaignDetail(generics.RetrieveUpdateDestroyAPIView):
    queryset = Campaign.objects.all()
    serializer_class = CampaignSerializer

    def perform_update(self, serializer):
        obj = serializer.save()
        broadcast_campaign_event("updated", CampaignSerializer(obj).data)
