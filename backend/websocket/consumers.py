
import json
from channels.generic.websocket import AsyncWebsocketConsumer

class CampaignConsumer(AsyncWebsocketConsumer):
    async def connect(self):
        # join a common group for campaign updates
        self.group_name = "campaign_updates"
        await self.channel_layer.group_add(self.group_name, self.channel_name)
        await self.accept()

    async def disconnect(self, close_code):
        await self.channel_layer.group_discard(self.group_name, self.channel_name)

    async def receive(self, text_data=None, bytes_data=None):
        # no-op: frontend is passive in this example
        pass

    async def campaign_update(self, event):
        # event contains 'type' and 'payload'
        await self.send(text_data=json.dumps(event))
