from rest_framework import serializers
from django.contrib.auth.models import User
from register.models import EmailOTP, PhoneOTP

class SignupSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = ['username', 'email', 'password']

    def create(self, validated_data):
        """
        Create a new user with a hashed password.
        """
        return User.objects.create_user(**validated_data)

class SendOTPSerializer(serializers.Serializer):
    """
    Serializer for sending OTP to an email.
    """
    email = serializers.EmailField()


class VerifyOTPSerializer(serializers.Serializer):
    """
    Serializer for verifying an email OTP.
    """
    email = serializers.EmailField()
    otp = serializers.CharField(max_length=6)

    def validate_otp(self, value):
        """
        Validate OTP format (must be exactly 6 digits).
        """
        if not value.isdigit() or len(value) != 6:
            raise serializers.ValidationError("OTP must be exactly 6 digits")
        return value


class SendPhoneOTPSerializer(serializers.Serializer):
    """
    Serializer for sending OTP to a phone number.
    """
    phone = serializers.CharField(max_length=10, min_length=10)

    def validate_phone(self, value):
        """
        Ensure phone number is numeric and 10 digits long.
        """
        if not value.isdigit() or len(value) != 10:
            raise serializers.ValidationError("Phone number must be exactly 10 digits")
        return value


class VerifyPhoneOTPSerializer(serializers.Serializer):
    """
    Serializer for verifying a phone OTP.
    """
    phone = serializers.CharField(max_length=10)
    otp = serializers.CharField(max_length=6)

    def validate_phone(self, value):
        """
        Validate phone number format.
        """
        if not value.isdigit() or len(value) != 10:
            raise serializers.ValidationError("Invalid phone number format")
        return value

    def validate_otp(self, value):
        """
        Validate OTP format (must be 6 digits).
        """
        if not value.isdigit() or len(value) != 6:
            raise serializers.ValidationError("OTP must be exactly 6 digits")
        return value
