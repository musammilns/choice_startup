from django.core.mail import send_mail
from twilio.rest import Client
from django.conf import settings

def send_email_otp(email, otp):
    """Send OTP to email"""
    try:
        subject = "Your CHOICE Email Verification Code"
        message = f"Your OTP code is {otp}. It will expire in 10 minutes."
        send_mail(subject, message, settings.DEFAULT_FROM_EMAIL, [email])
        return True, "Email sent successfully"
    except Exception as e:
        print(f"❌ Email send failed: {e}")
        return False, str(e)


def send_sms_otp(phone, otp):
    """Send OTP to phone via Twilio SMS"""
    try:
        client = Client(settings.TWILIO_ACCOUNT_SID, settings.TWILIO_AUTH_TOKEN)
        message = client.messages.create(
            body=f"Your CHOICE verification code is {otp}.",
            from_=settings.TWILIO_PHONE_NUMBER,
            to=f"+91{phone}",
        )
        return True, "SMS sent successfully"
    except Exception as e:
        print(f"❌ SMS send failed: {e}")
        return False, str(e)
