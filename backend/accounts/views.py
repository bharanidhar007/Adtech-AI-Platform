from rest_framework import generics
from django.contrib.auth import get_user_model
from rest_framework import serializers

User = get_user_model()

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ('id','username','email','is_adops')

class UserList(generics.ListAPIView):
    queryset = User.objects.all()
    serializer_class = UserSerializer