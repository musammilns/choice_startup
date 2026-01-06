from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from django.views.decorators.csrf import csrf_exempt
import random
from .models import User  # Make sure to import your User model

@csrf_exempt
@api_view(['POST'])
def send_otp(request):
    phone = request.data.get('phone')
    
    if not phone:
        return Response({
            'success': False,
            'message': 'Phone number is required'
        }, status=status.HTTP_400_BAD_REQUEST)
    
    try:
        user, created = User.objects.get_or_create(phone=phone)
        
        otp = str(random.randint(100000, 999999))
        user.otp = otp
        user.save()
        
        print(f"OTP for {phone}: {otp}")
        
        return Response({
            'success': True, 
            'message': 'OTP sent successfully',
            'otp': otp  # Remove in production
        }, status=status.HTTP_200_OK)
        
    except Exception as e:
        print(f"Error in send_otp: {str(e)}")
        return Response({
            'success': False,
            'message': str(e)
        }, status=status.HTTP_500_INTERNAL_SERVER_ERROR)


@csrf_exempt
@api_view(['POST'])
def verify_otp(request):
    phone = request.data.get('phone')
    otp = request.data.get('otp')
    
    if not phone or not otp:
        return Response({
            'success': False,
            'message': 'Phone number and OTP are required'
        }, status=status.HTTP_400_BAD_REQUEST)
    
    try:
        user = User.objects.get(phone=phone)
        
        if user.otp == otp:
            user.is_verified = True
            user.otp = None
            user.save()
            
            return Response({
                'success': True, 
                'message': 'OTP verified successfully',
                'username': user.username or phone,
                'name': user.name or phone
            }, status=status.HTTP_200_OK)
        else:
            return Response({
                'success': False,
                'message': 'Invalid OTP'
            }, status=status.HTTP_400_BAD_REQUEST)
            
    except User.DoesNotExist:
        return Response({
            'success': False,
            'message': 'User not found'
        }, status=status.HTTP_404_NOT_FOUND)
    except Exception as e:
        print(f"Error in verify_otp: {str(e)}")
        return Response({
            'success': False,
            'message': str(e)
        }, status=status.HTTP_500_INTERNAL_SERVER_ERROR)