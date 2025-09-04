from rest_framework.decorators import api_view
from rest_framework.response import Response
import os

@api_view(['POST'])
def generate_text(request):
    prompt = request.data.get('prompt', '')
    # Placeholder: integrate OpenAI here
    generated = {
        "prompt": prompt,
        "generated_text": f"AI-generated copy for: {prompt}"
    }
    return Response(generated)

@api_view(['POST'])
def generate_image(request):
    prompt = request.data.get('prompt', '')
    # Placeholder: integrate Stable Diffusion here
    return Response({"prompt": prompt, "image_url": None, "note": "Stable Diffusion integration placeholder"})