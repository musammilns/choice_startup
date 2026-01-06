from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import APIView
from django.contrib.auth.models import User
from django.core.mail import send_mail
from django.conf import settings
from django.utils import timezone
import re

from register.models import EmailOTP, PhoneOTP
from .serializers import (
    SignupSerializer,
    SendOTPSerializer,
    VerifyOTPSerializer,
    SendPhoneOTPSerializer,
    VerifyPhoneOTPSerializer
)
from .utils import send_sms_otp


class SendOTPView(APIView):
    """Send OTP to email for signup verification"""
    def post(self, request):
        print("\n" + "="*60)
        print("📥 SEND EMAIL OTP REQUEST")
        print(f"Request Data: {request.data}")
        
        serializer = SendOTPSerializer(data=request.data)
        if serializer.is_valid():
            email = serializer.validated_data['email']
            print(f"✅ Email Validated: {email}")
            
            otp_entry, created = EmailOTP.objects.get_or_create(email=email)
            otp = otp_entry.generate_otp()
            print(f"✅ OTP Generated: {otp}")

            email_message = f"""Hello,

Your verification code for CHOICE is: {otp}

This code will expire in 5 minutes.

If you didn't request this code, please ignore this email.

Thanks,
CHOICE Team"""

            try:
                send_mail(
                    subject="Your CHOICE Verification Code",
                    message=email_message,
                    from_email=settings.DEFAULT_FROM_EMAIL,
                    recipient_list=[email],
                    fail_silently=False,
                )
                print(f"✅ EMAIL SENT to {email}")
                print("="*60 + "\n")
                
                return Response({
                    "message": "OTP sent successfully!",
                    "success": True,
                    "debug_otp": otp if settings.DEBUG else None
                }, status=status.HTTP_200_OK)
                
            except Exception as e:
                print(f"❌ EMAIL ERROR: {str(e)}")
                print("="*60 + "\n")
                
                return Response({
                    "message": "OTP sent! (Check console)",
                    "success": True,
                    "debug_otp": otp
                }, status=status.HTTP_200_OK)

        print("❌ VALIDATION FAILED")
        print(f"Errors: {serializer.errors}")
        print("="*60 + "\n")
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class VerifyOTPView(APIView):
    """Verify email OTP"""
    def post(self, request):
        print("\n" + "="*60)
        print("📥 VERIFY EMAIL OTP REQUEST")
        print(f"Request Data: {request.data}")
        
        serializer = VerifyOTPSerializer(data=request.data)
        if serializer.is_valid():
            email = serializer.validated_data['email']
            entered_otp = serializer.validated_data['otp']
            print(f"Email: {email}, OTP: {entered_otp}")

            try:
                otp_entry = EmailOTP.objects.get(email=email)
                print(f"✅ Found OTP: {otp_entry.otp}")
            except EmailOTP.DoesNotExist:
                print("❌ NO OTP FOUND")
                print("="*60 + "\n")
                return Response({
                    "error": "No OTP found for this email"
                }, status=status.HTTP_400_BAD_REQUEST)

            if otp_entry.is_expired():
                print("❌ OTP EXPIRED")
                print("="*60 + "\n")
                return Response({
                    "error": "OTP expired! Please request a new one."
                }, status=status.HTTP_400_BAD_REQUEST)

            if str(otp_entry.otp) != str(entered_otp):
                print("❌ INVALID OTP")
                print(f"Expected: {otp_entry.otp}, Got: {entered_otp}")
                print("="*60 + "\n")
                return Response({
                    "error": "Invalid OTP!"
                }, status=status.HTTP_400_BAD_REQUEST)

            otp_entry.validated = True
            otp_entry.save()
            print("✅ OTP VERIFIED")
            print("="*60 + "\n")

            return Response({
                "message": "OTP verified successfully!",
                "success": True
            }, status=status.HTTP_200_OK)

        print("❌ VALIDATION FAILED")
        print(f"Errors: {serializer.errors}")
        print("="*60 + "\n")
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class SignupView(APIView):
    """Complete signup after email verification"""
    def post(self, request):
        print("\n" + "="*60)
        print("📥 SIGNUP REQUEST")
        print(f"Request Data: {request.data}")
        
        # Get data from request
        email = request.data.get("email")
        username = request.data.get("username") or request.data.get("fullName")
        password = request.data.get("password")
        
        print(f"Parsed - Email: {email}, Username: {username}, Password: {'***' if password else None}")
        
        # Validate required fields
        if not email:
            print("❌ Email missing")
            return Response({
                "error": "Email is required!"
            }, status=status.HTTP_400_BAD_REQUEST)
        
        if not username:
            print("❌ Username missing")
            return Response({
                "error": "Username/Full name is required!"
            }, status=status.HTTP_400_BAD_REQUEST)
        
        if not password:
            print("❌ Password missing")
            return Response({
                "error": "Password is required!"
            }, status=status.HTTP_400_BAD_REQUEST)

        # Check if email is verified
        try:
            otp_entry = EmailOTP.objects.get(email=email)
            if not otp_entry.validated:
                print("❌ EMAIL NOT VERIFIED")
                print("="*60 + "\n")
                return Response({
                    "error": "Email is not verified! Please verify OTP first."
                }, status=status.HTTP_400_BAD_REQUEST)
            print("✅ Email verified")
        except EmailOTP.DoesNotExist:
            print("❌ NO OTP VERIFICATION FOUND")
            print("="*60 + "\n")
            return Response({
                "error": "No OTP verification found! Please send OTP first."
            }, status=status.HTTP_400_BAD_REQUEST)

        # Create user
        try:
            # Clean username - remove special chars, replace spaces with underscore
            clean_username = re.sub(r'[^a-zA-Z0-9@.+_-]', '', username.replace(' ', '_'))
            
            # Make sure username is not empty
            if not clean_username:
                clean_username = email.split('@')[0]
            
            print(f"Cleaned username: {clean_username}")
            
            # Check if user already exists with this email
            if User.objects.filter(email=email).exists():
                print("❌ EMAIL ALREADY EXISTS")
                print("="*60 + "\n")
                return Response({
                    "error": "User with this email already exists!"
                }, status=status.HTTP_400_BAD_REQUEST)
            
            # If username exists, make it unique
            original_username = clean_username
            counter = 1
            while User.objects.filter(username=clean_username).exists():
                clean_username = f"{original_username}{counter}"
                counter += 1
                print(f"Username exists, trying: {clean_username}")
            
            print(f"Final username: {clean_username}")
            
            # Create user
            user = User.objects.create_user(
                username=clean_username,
                email=email,
                password=password,
                first_name=username  # Store original full name
            )
            
            print(f"✅ USER CREATED: {user.username} (ID: {user.id})")
            
            # Generate JWT tokens
            try:
                from rest_framework_simplejwt.tokens import RefreshToken
                refresh = RefreshToken.for_user(user)
                access_token = str(refresh.access_token)
                refresh_token = str(refresh)
                
                print("✅ JWT TOKENS GENERATED")
                print("="*60 + "\n")
                
                return Response({
                    "message": "Signup successful!",
                    "success": True,
                    "user": {
                        "id": user.id,
                        "username": user.username,
                        "email": user.email,
                        "name": user.first_name
                    },
                    "tokens": {
                        "access": access_token,
                        "refresh": refresh_token
                    }
                }, status=status.HTTP_201_CREATED)
                
            except ImportError as ie:
                print(f"⚠️ JWT Import Error: {str(ie)}")
                print("="*60 + "\n")
                
                return Response({
                    "message": "Signup successful!",
                    "success": True,
                    "user": {
                        "id": user.id,
                        "username": user.username,
                        "email": user.email,
                        "name": user.first_name
                    }
                }, status=status.HTTP_201_CREATED)
                
        except Exception as e:
            print(f"❌ SIGNUP ERROR: {str(e)}")
            import traceback
            print("Full traceback:")
            traceback.print_exc()
            print("="*60 + "\n")
            return Response({
                "error": f"Signup failed: {str(e)}"
            }, status=status.HTTP_400_BAD_REQUEST)


class SendPhoneOTPView(APIView):
    """Send OTP to phone number"""
    def post(self, request):
        print("\n" + "="*60)
        print("📥 SEND PHONE OTP REQUEST")
        print(f"Request Data: {request.data}")
        
        serializer = SendPhoneOTPSerializer(data=request.data)
        
        if not serializer.is_valid():
            print("❌ VALIDATION FAILED")
            print(f"Errors: {serializer.errors}")
            print("="*60 + "\n")
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
        
        phone = serializer.validated_data['phone']
        print(f"✅ Phone Validated: {phone}")
        
        otp_entry, created = PhoneOTP.objects.get_or_create(phone=phone)
        otp = otp_entry.generate_otp()
        print(f"✅ OTP Generated: {otp}")
        
        print(f"📤 Attempting to send SMS...")
        success, message = send_sms_otp(phone, otp)
        print(f"SMS Result - Success: {success}, Message: {message}")
        
        if not success:
            print("⚠️ SMS FAILED - Returning OTP for testing")
            print("="*60 + "\n")
            return Response({
                "message": "OTP generated! (Check console)",
                "success": True,
                "debug_otp": otp
            }, status=status.HTTP_200_OK)
        
        print("✅ OTP SENT VIA SMS")
        print("="*60 + "\n")
        
        return Response({
            "message": "OTP sent to your phone!",
            "success": True
        }, status=status.HTTP_200_OK)


class VerifyPhoneOTPView(APIView):
    """Verify phone OTP and login/signup"""
    def post(self, request):
        print("\n" + "="*60)
        print("📥 VERIFY PHONE OTP REQUEST")
        print(f"Request Data: {request.data}")
        
        serializer = VerifyPhoneOTPSerializer(data=request.data)
        
        if not serializer.is_valid():
            print("❌ VALIDATION FAILED")
            print(f"Errors: {serializer.errors}")
            print("="*60 + "\n")
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
        
        phone = serializer.validated_data['phone']
        entered_otp = serializer.validated_data['otp']
        print(f"Phone: {phone}, OTP: {entered_otp}")
        
        try:
            otp_entry = PhoneOTP.objects.get(phone=phone)
            print(f"✅ Found OTP: {otp_entry.otp}")
        except PhoneOTP.DoesNotExist:
            print("❌ NO OTP FOUND")
            print("="*60 + "\n")
            return Response({
                "error": "No OTP found. Please request a new one.",
                "success": False
            }, status=status.HTTP_400_BAD_REQUEST)
        
        if otp_entry.is_expired():
            print("❌ OTP EXPIRED")
            print("="*60 + "\n")
            return Response({
                "error": "OTP expired! Please request a new one.",
                "success": False
            }, status=status.HTTP_400_BAD_REQUEST)
        
        if str(otp_entry.otp) != str(entered_otp):
            print("❌ INVALID OTP")
            print(f"Expected: {otp_entry.otp}, Got: {entered_otp}")
            print("="*60 + "\n")
            return Response({
                "error": "Invalid OTP!",
                "success": False
            }, status=status.HTTP_400_BAD_REQUEST)
        
        print("✅ OTP VERIFIED")
        
        otp_entry.validated = True
        otp_entry.save()
        
        # Get or create user
        user, created = User.objects.get_or_create(
            username=phone,
            defaults={'first_name': phone}
        )
        
        if created:
            user.set_password(User.objects.make_random_password())
            user.save()
            print(f"✅ NEW USER CREATED: {user.username}")
        else:
            print(f"✅ EXISTING USER: {user.username}")
        
        # Generate tokens
        try:
            from rest_framework_simplejwt.tokens import RefreshToken
            refresh = RefreshToken.for_user(user)
            access_token = str(refresh.access_token)
            refresh_token = str(refresh)
            print("✅ JWT TOKENS GENERATED")
        except ImportError:
            print("⚠️ JWT not available")
            access_token = None
            refresh_token = None
        
        print("✅ LOGIN SUCCESSFUL")
        print("="*60 + "\n")
        
        response_data = {
            "message": "Login successful!",
            "success": True,
            "user": {
                "id": user.id,
                "username": user.username,
                "phone": phone,
                "name": user.first_name or phone,
                "is_new_user": created
            }
        }
        
        if access_token and refresh_token:
            response_data["tokens"] = {
                "access": access_token,
                "refresh": refresh_token
            }
        
        return Response(response_data, status=status.HTTP_200_OK)


class ResendPhoneOTPView(APIView):
    """Resend OTP to phone"""
    def post(self, request):
        print("\n" + "="*60)
        print("📥 RESEND PHONE OTP REQUEST")
        
        serializer = SendPhoneOTPSerializer(data=request.data)
        
        if not serializer.is_valid():
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
        
        phone = serializer.validated_data['phone']
        
        try:
            otp_entry = PhoneOTP.objects.get(phone=phone)
            time_since_last = (timezone.now() - otp_entry.last_sent).total_seconds()
            
            if time_since_last < 60:
                wait_time = int(60 - time_since_last)
                print(f"⚠️ RATE LIMITED - Wait {wait_time}s")
                print("="*60 + "\n")
                return Response({
                    "error": f"Please wait {wait_time} seconds",
                    "success": False
                }, status=status.HTTP_429_TOO_MANY_REQUESTS)
            
            otp = otp_entry.generate_otp()
            print(f"✅ New OTP: {otp}")
            success, message = send_sms_otp(phone, otp)
            
            if not success:
                print("⚠️ SMS FAILED")
                print("="*60 + "\n")
                return Response({
                    "message": "OTP generated! (Check console)",
                    "success": True,
                    "debug_otp": otp
                }, status=status.HTTP_200_OK)
            
            print("✅ OTP RESENT")
            print("="*60 + "\n")
            return Response({
                "message": "OTP resent successfully!",
                "success": True
            }, status=status.HTTP_200_OK)
            
        except PhoneOTP.DoesNotExist:
            print("❌ NO PREVIOUS OTP")
            print("="*60 + "\n")
            return Response({
                "error": "No previous OTP found.",
                "success": False
            }, status=status.HTTP_400_BAD_REQUEST)


class UpdateUsernameView(APIView):
    """Update username after verification"""
    def post(self, request):
        print("\n" + "="*60)
        print("📥 UPDATE USERNAME REQUEST")
        
        phone = request.data.get('phone')
        username = request.data.get('username', '').strip()
        
        if not phone or not username:
            return Response({
                "error": "Phone and username required",
                "success": False
            }, status=status.HTTP_400_BAD_REQUEST)
        
        try:
            user = User.objects.get(username=phone)
            user.first_name = username
            user.save()
            
            print(f"✅ Username updated: {username}")
            print("="*60 + "\n")
            
            return Response({
                "message": "Username updated!",
                "success": True,
                "user": {
                    "id": user.id,
                    "username": user.username,
                    "name": user.first_name
                }
            }, status=status.HTTP_200_OK)
            
        except User.DoesNotExist:
            print("❌ USER NOT FOUND")
            print("="*60 + "\n")
            return Response({
                "error": "User not found",
                "success": False
            }, status=status.HTTP_404_NOT_FOUND)