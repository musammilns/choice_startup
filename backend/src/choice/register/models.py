from django.db import models
from django.utils import timezone
import random


class EmailOTP(models.Model):
    email = models.EmailField(unique=True)
    otp = models.CharField(max_length=6, blank=True, null=True)
    validated = models.BooleanField(default=False)
    count = models.IntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)
    last_sent = models.DateTimeField(default=timezone.now)

    def generate_otp(self):
        self.otp = str(random.randint(100000, 999999))
        self.count += 1
        self.validated = False
        self.last_sent = timezone.now()
        self.save()
        return self.otp

    def is_expired(self, minutes=10):
        return (timezone.now() - self.last_sent).total_seconds() > (minutes * 60)


class PhoneOTP(models.Model):
    phone = models.CharField(max_length=10, unique=True)
    otp = models.CharField(max_length=6, blank=True, null=True)
    validated = models.BooleanField(default=False)
    count = models.IntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)
    last_sent = models.DateTimeField(default=timezone.now)

    def generate_otp(self):
        self.otp = str(random.randint(100000, 999999))
        self.count += 1
        self.validated = False
        self.last_sent = timezone.now()
        self.save()
        return self.otp

    def is_expired(self, minutes=10):
        return (timezone.now() - self.last_sent).total_seconds() > (minutes * 60)