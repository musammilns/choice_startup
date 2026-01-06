from django.urls import path
from .views import (
    SendOTPView,
    VerifyOTPView,
    SignupView,
    SendPhoneOTPView,
    VerifyPhoneOTPView,
    ResendPhoneOTPView,
    UpdateUsernameView
)

urlpatterns = [
    # Email OTP
    path('send-otp/', SendOTPView.as_view(), name='send_otp'),
    path('verify-otp/', VerifyOTPView.as_view(), name='verify_otp'),
    path('signup/', SignupView.as_view(), name='signup'),
    
    # Phone OTP
    path('send-phone-otp/', SendPhoneOTPView.as_view(), name='send_phone_otp'),
    path('verify-phone-otp/', VerifyPhoneOTPView.as_view(), name='verify_phone_otp'),
    path('resend-phone-otp/', ResendPhoneOTPView.as_view(), name='resend_phone_otp'),
    path('update-username/', UpdateUsernameView.as_view(), name='update_username'),
]