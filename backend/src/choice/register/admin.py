from django.contrib import admin
from .models import EmailOTP


@admin.register(EmailOTP)
class EmailOTPAdmin(admin.ModelAdmin):
    list_display = ('email', 'otp', 'validated', 'last_sent', 'count')
    search_fields = ('email', 'otp')
    list_filter = ('validated', 'last_sent')
    readonly_fields = ('otp', 'last_sent', 'count', 'created_at')
