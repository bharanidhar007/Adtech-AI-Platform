from django.db import models
from django.contrib.auth.models import AbstractUser

class User(AbstractUser):
    # Placeholder for RBAC fields
    is_adops = models.BooleanField(default=False)