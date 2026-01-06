import React, { useState } from 'react';
import styled, { keyframes } from 'styled-components';
import { ArrowRight, Mail, Lock, User, Eye, EyeOff, Sparkles, CheckCircle, AlertCircle, Phone } from 'lucide-react';

// Animations
const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`;

const float = keyframes`
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
`;

// Styled Components
const Container = styled.div`
  min-height: 100vh;
  background: linear-gradient(180deg, #0f172a 0%, #1e293b 50%, #334155 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  position: relative;
  overflow: hidden;
`;

const GridPattern = styled.div`
  position: fixed;
  inset: 0;
  background-image: 
    linear-gradient(rgba(59, 130, 246, 0.05) 1px, transparent 1px),
    linear-gradient(90deg, rgba(59, 130, 246, 0.05) 1px, transparent 1px);
  background-size: 50px 50px;
  pointer-events: none;
  z-index: 0;
`;

const BackgroundBlob = styled.div`
  position: fixed;
  border-radius: 50%;
  filter: blur(80px);
  pointer-events: none;
  z-index: 0;
  animation: ${float} 6s ease-in-out infinite;
  
  &:nth-child(2) {
    top: 10%;
    left: 10%;
    width: 300px;
    height: 300px;
    background: rgba(59, 130, 246, 0.2);
  }
  
  &:nth-child(3) {
    bottom: 10%;
    right: 10%;
    width: 400px;
    height: 400px;
    background: rgba(139, 92, 246, 0.2);
    animation-delay: 2s;
  }
`;

const SignupCard = styled.div`
  position: relative;
  z-index: 10;
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 30px;
  padding: 3rem;
  width: 100%;
  max-width: 480px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
  animation: ${fadeIn} 0.6s ease-out;
  
  @media (max-width: 768px) {
    padding: 2rem;
  }
`;

const Logo = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  font-size: 1.75rem;
  font-weight: 800;
  margin-bottom: 2rem;
  color: white;
  cursor: pointer;
  transition: transform 0.3s;
  
  &:hover {
    transform: scale(1.05);
  }
  
  svg {
    color: #3b82f6;
  }
  
  span {
    background: linear-gradient(135deg, #3b82f6, #8b5cf6);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }
`;

const Title = styled.h1`
  font-size: 2rem;
  font-weight: 800;
  text-align: center;
  margin-bottom: 0.5rem;
  color: white;
  letter-spacing: -0.5px;
`;

const Subtitle = styled.p`
  text-align: center;
  color: rgba(255, 255, 255, 0.6);
  margin-bottom: 2.5rem;
  font-size: 0.95rem;
`;

const FormWrapper = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const InputGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const Label = styled.label`
  color: rgba(255, 255, 255, 0.8);
  font-size: 0.9rem;
  font-weight: 600;
  margin-left: 0.5rem;
`;

const InputWrapper = styled.div`
  position: relative;
  display: flex;
  align-items: center;
`;

const InputIcon = styled.div`
  position: absolute;
  left: 1.25rem;
  color: rgba(255, 255, 255, 0.4);
  pointer-events: none;
`;

const Input = styled.input`
  width: 100%;
  padding: 1rem 1.25rem 1rem 3.5rem;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 15px;
  color: white;
  font-size: 1rem;
  transition: all 0.3s;
  
  &::placeholder {
    color: rgba(255, 255, 255, 0.3);
  }
  
  &:focus {
    outline: none;
    border-color: #3b82f6;
    background: rgba(255, 255, 255, 0.08);
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  }
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const PasswordToggle = styled.button`
  position: absolute;
  right: 1.25rem;
  background: none;
  border: none;
  color: rgba(255, 255, 255, 0.4);
  cursor: pointer;
  padding: 0;
  display: flex;
  align-items: center;
  transition: color 0.3s;
  
  &:hover {
    color: rgba(255, 255, 255, 0.7);
  }
`;

const ErrorMessage = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #ef4444;
  font-size: 0.85rem;
  margin-top: 0.25rem;
  
  svg {
    flex-shrink: 0;
  }
`;

const SuccessMessage = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #10b981;
  font-size: 0.85rem;
  margin-top: 0.25rem;
  padding: 1rem;
  background: rgba(16, 185, 129, 0.1);
  border-radius: 10px;
  border: 1px solid rgba(16, 185, 129, 0.2);
  
  svg {
    flex-shrink: 0;
  }
`;

const CheckboxWrapper = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  margin: 0.5rem 0;
`;

const Checkbox = styled.input`
  width: 18px;
  height: 18px;
  cursor: pointer;
  accent-color: #3b82f6;
  margin-top: 2px;
`;

const CheckboxLabel = styled.label`
  color: rgba(255, 255, 255, 0.7);
  font-size: 0.9rem;
  line-height: 1.5;
  cursor: pointer;
  
  span {
    color: #60a5fa;
    cursor: pointer;
    transition: color 0.3s;
    
    &:hover {
      color: #3b82f6;
      text-decoration: underline;
    }
  }
`;

const SubmitButton = styled.button`
  width: 100%;
  background: linear-gradient(135deg, #3b82f6, #8b5cf6);
  color: white;
  padding: 1.25rem;
  border-radius: 15px;
  border: none;
  font-weight: 700;
  font-size: 1.05rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  transition: all 0.3s;
  margin-top: 1rem;
  
  &:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 10px 30px rgba(59, 130, 246, 0.4);
  }
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const OTPInput = styled(Input)`
  letter-spacing: 0.5rem;
  text-align: center;
  font-size: 1.5rem;
  font-weight: 600;
`;

const ResendButton = styled.button`
  background: none;
  border: none;
  color: #60a5fa;
  cursor: pointer;
  font-size: 0.9rem;
  padding: 0.5rem;
  transition: color 0.3s;
  
  &:hover:not(:disabled) {
    color: #3b82f6;
    text-decoration: underline;
  }
  
  &:disabled {
    color: rgba(255, 255, 255, 0.3);
    cursor: not-allowed;
  }
`;

const Footer = styled.div`
  text-align: center;
  margin-top: 2rem;
  color: rgba(255, 255, 255, 0.6);
  font-size: 0.95rem;
  
  span {
    color: #60a5fa;
    cursor: pointer;
    font-weight: 600;
    transition: color 0.3s;
    
    &:hover {
      color: #3b82f6;
      text-decoration: underline;
    }
  }
`;

const DEFAULT_API_URL = 'http://localhost:8000';

class AuthService {
  constructor(baseUrl) {
    this.baseUrl = baseUrl;
  }

  async sendOTP(email) {
    try {
      console.log('🔄 API Call: POST', `${this.baseUrl}/api/v1/auth/send-otp/`);
      console.log('📦 Payload:', { email });
      
      const response = await fetch(`${this.baseUrl}/api/v1/auth/send-otp/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email })
      });

      const data = await response.json();
      console.log('📨 Response Status:', response.status);
      console.log('📨 Response Data:', data);

      if (!response.ok) {
        throw new Error(data.error || data.details || data.message || 'Failed to send OTP');
      }

      return { success: true, data };
    } catch (error) {
      console.error('❌ Send OTP Error:', error);
      return { success: false, error: error.message };
    }
  }

  async verifyOTP(email, otp) {
    try {
      console.log('🔄 API Call: POST', `${this.baseUrl}/api/v1/auth/verify-otp/`);
      console.log('📦 Payload:', { email, otp });
      
      const response = await fetch(`${this.baseUrl}/api/v1/auth/verify-otp/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, otp })
      });

      const data = await response.json();
      console.log('📨 Response Status:', response.status);
      console.log('📨 Response Data:', data);

      if (!response.ok) {
        throw new Error(data.error || 'Failed to verify OTP');
      }

      return { success: true, data };
    } catch (error) {
      console.error('❌ Verify OTP Error:', error);
      return { success: false, error: error.message };
    }
  }

  async signup(email, username, password) {
    try {
      console.log('🔄 API Call: POST', `${this.baseUrl}/api/v1/auth/signup/`);
      console.log('📦 Payload:', { email, username, password: '***' });
      
      const response = await fetch(`${this.baseUrl}/api/v1/auth/signup/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          
        },
        body: JSON.stringify({ email, username, password })
      });

      const data = await response.json();
      console.log('📨 Response Status:', response.status);
      console.log('📨 Response Data:', data);

      if (!response.ok) {
        const errorMsg = data.error || (data.email && data.email[0]) || (data.username && data.username[0]) || Object.values(data)[0] || 'Signup failed';
        throw new Error(errorMsg);
      }

      return { success: true, data };
    } catch (error) {
      console.error('❌ Signup Error:', error);
      return { success: false, error: error.message };
    }
  }

  async sendPhoneOTP(phone) {
    try {
      console.log('🔄 API Call: POST', `${this.baseUrl}/api/v1/auth/send-phone-otp/`);
      console.log('📦 Payload:', { phone });
      
      const response = await fetch(`${this.baseUrl}/api/v1/auth/send-phone-otp/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ phone })
      });

      const data = await response.json();
      console.log('📨 Response Status:', response.status);
      console.log('📨 Response Data:', data);

      if (!response.ok) {
        throw new Error(data.error || data.details || 'Failed to send OTP');
      }

      return { success: true, data };
    } catch (error) {
      console.error('❌ Send Phone OTP Error:', error);
      return { success: false, error: error.message };
    }
  }

  async verifyPhoneOTP(phone, otp) {
    try {
      console.log('🔄 API Call: POST', `${this.baseUrl}/api/v1/auth/verify-phone-otp/`);
      console.log('📦 Payload:', { phone, otp });
      
      const response = await fetch(`${this.baseUrl}/api/v1/auth/verify-phone-otp/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ phone, otp })
      });

      const data = await response.json();
      console.log('📨 Response Status:', response.status);
      console.log('📨 Response Data:', data);

      if (!response.ok) {
        throw new Error(data.error || 'Failed to verify OTP');
      }

      return { success: true, data };
    } catch (error) {
      console.error('❌ Verify Phone OTP Error:', error);
      return { success: false, error: error.message };
    }
  }
}

export default function SignupPage() {
  const [apiUrl] = useState(DEFAULT_API_URL);
  
  const [step, setStep] = useState(1); 
  const [signupMethod, setSignupMethod] = useState('email');
  
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    agreeToTerms: false,
    otp: ''
  });
  
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [resendTimer, setResendTimer] = useState(0);

  const authService = new AuthService(apiUrl);

  React.useEffect(() => {
    if (resendTimer > 0) {
      const timer = setTimeout(() => setResendTimer(resendTimer - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [resendTimer]);

  const validateEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const validatePhone = (phone) => {
    return /^\d{10}$/.test(phone);
  };

  const validatePassword = (password) => {
    return password.length >= 8;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
    if (errors.submit) {
      setErrors(prev => ({ ...prev, submit: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const newErrors = {};
    
    // Validation based on signup method
    if (signupMethod === 'email') {
      if (!formData.fullName.trim()) {
        newErrors.fullName = 'Full name is required';
      }
      
      if (!formData.email.trim()) {
        newErrors.email = 'Email is required';
      } else if (!validateEmail(formData.email)) {
        newErrors.email = 'Please enter a valid email';
      }
      
      if (!formData.password) {
        newErrors.password = 'Password is required';
      } else if (!validatePassword(formData.password)) {
        newErrors.password = 'Password must be at least 8 characters';
      }
      
      if (!formData.confirmPassword) {
        newErrors.confirmPassword = 'Please confirm your password';
      } else if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = 'Passwords do not match';
      }
    } else {
      // Phone signup
      if (!formData.phone.trim()) {
        newErrors.phone = 'Phone number is required';
      } else if (!validatePhone(formData.phone)) {
        newErrors.phone = 'Please enter a valid 10-digit phone number';
      }
    }
    
    if (!formData.agreeToTerms) {
      newErrors.agreeToTerms = 'You must agree to the terms and conditions';
    }
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsLoading(true);
    setSuccessMessage('');
    setErrors({});

    try {
      if (signupMethod === 'email') {
        console.log('📤 Sending OTP to email:', formData.email);
        
        // Send OTP to email
        const result = await authService.sendOTP(formData.email);
        
        console.log('📥 Email OTP Response:', result);
        
        if (result.success) {
          setStep(2);
          setResendTimer(60);
          setSuccessMessage('OTP sent to your email! Please check your inbox.');
        } else {
          setErrors({ submit: result.error || 'Failed to send OTP. Please check your email configuration.' });
        }
      } else {
        console.log('📤 Sending OTP to phone:', formData.phone);
        
        // Send OTP to phone
        const result = await authService.sendPhoneOTP(formData.phone);
        
        console.log('📥 Phone OTP Response:', result);
        
        if (result.success) {
          setStep(2);
          setResendTimer(60);
          setSuccessMessage('OTP sent to your phone! Please check your SMS.');
        } else {
          setErrors({ submit: result.error || 'Failed to send OTP. Please check your phone number and Twilio configuration.' });
        }
      }
    } catch (error) {
      console.error('❌ Network Error:', error);
      setErrors({ submit: `Network error: ${error.message}. Please check if your backend is running at ${apiUrl}` });
    }

    setIsLoading(false);
  };

  const handleVerifyOTP = async (e) => {
    e.preventDefault();
    
    if (!formData.otp || formData.otp.length !== 6) {
      setErrors({ otp: 'Please enter a valid 6-digit OTP' });
      return;
    }

    setIsLoading(true);
    setSuccessMessage('');
    setErrors({});

    try {
      if (signupMethod === 'email') {
        console.log('📤 Step 1: Verifying OTP...');
        
        // Verify email OTP
        const verifyResult = await authService.verifyOTP(formData.email, formData.otp);
        
        console.log('📥 Verify Result:', verifyResult);
        
        if (verifyResult.success) {
          console.log('📤 Step 2: Creating account...');
          console.log('Signup data:', {
            email: formData.email,
            username: formData.fullName,
            password: '***'
          });
          
          // Complete signup
          const signupResult = await authService.signup(
            formData.email,
            formData.fullName,
            formData.password
          );
          
          console.log('📥 Signup Result:', signupResult);
          
          if (signupResult.success) {
            // Store user data in localStorage
            const userData = {
              id: signupResult.data.user?.id,
              username: signupResult.data.user?.username,
              email: formData.email,
              name: formData.fullName,
              tokens: signupResult.data.tokens
            };
            localStorage.setItem('user', JSON.stringify(userData));
            localStorage.setItem('isAuthenticated', 'true');
            
            if (signupResult.data.tokens) {
              localStorage.setItem('accessToken', signupResult.data.tokens.access);
              localStorage.setItem('refreshToken', signupResult.data.tokens.refresh);
            }
            
            setStep(3);
            setSuccessMessage('Account created successfully! Redirecting to dashboard...');
            
            console.log('✅ User data stored:', userData);
          } else {
            // Check if email already exists
            if (signupResult.error.includes('already exists')) {
              setErrors({ 
                submit: 'This email is already registered. Please login instead or use a different email.' 
              });
            } else {
              setErrors({ submit: signupResult.error });
            }
            // Go back to step 1 if signup fails
            setStep(1);
          }
        } else {
          setErrors({ otp: verifyResult.error });
        }
      } else {
        console.log('📤 Verifying phone OTP...');
        
        // Verify phone OTP
        const result = await authService.verifyPhoneOTP(formData.phone, formData.otp);
        
        console.log('📥 Phone verify result:', result);
        
        if (result.success) {
          // Store user data in localStorage
          const userData = {
            id: result.data.user?.id,
            username: result.data.user?.username,
            phone: formData.phone,
            name: result.data.user?.name || formData.phone,
            isNewUser: result.data.user?.is_new_user,
            tokens: result.data.tokens
          };
          localStorage.setItem('user', JSON.stringify(userData));
          localStorage.setItem('isAuthenticated', 'true');
          
          if (result.data.tokens) {
            localStorage.setItem('accessToken', result.data.tokens.access);
            localStorage.setItem('refreshToken', result.data.tokens.refresh);
            console.log('✅ Access Token:', result.data.tokens.access);
            console.log('✅ Refresh Token:', result.data.tokens.refresh);
          }
          
          setStep(3);
          setSuccessMessage('Login successful! Redirecting to dashboard...');
          
          console.log('✅ User data stored:', userData);
        } else {
          setErrors({ otp: result.error });
        }
      }
    } catch (error) {
      console.error('❌ Verify OTP Error:', error);
      setErrors({ submit: 'Network error. Please try again.' });
    }

    setIsLoading(false);
  };

  const handleResendOTP = async () => {
    setIsLoading(true);
    setSuccessMessage('');
    setErrors({});

    try {
      if (signupMethod === 'email') {
        const result = await authService.sendOTP(formData.email);
        
        if (result.success) {
          setResendTimer(60);
          setSuccessMessage('OTP resent successfully!');
        } else {
          setErrors({ submit: result.error });
        }
      } else {
        const result = await authService.sendPhoneOTP(formData.phone);
        
        if (result.success) {
          setResendTimer(60);
          setSuccessMessage('OTP resent successfully!');
        } else {
          setErrors({ submit: result.error });
        }
      }
    } catch (error) {
      setErrors({ submit: 'Failed to resend OTP' });
    }

    setIsLoading(false);
  };

  const renderStepContent = () => {
    if (step === 1) {
      return (
        <FormWrapper onSubmit={handleSubmit}>
          {/* Signup Method Toggle */}
          <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
            <SubmitButton
              type="button"
              onClick={() => setSignupMethod('email')}
              style={{
                background: signupMethod === 'email' ? 'linear-gradient(135deg, #3b82f6, #8b5cf6)' : 'rgba(255, 255, 255, 0.05)',
                marginTop: 0
              }}
            >
              <Mail size={18} />
              Email
            </SubmitButton>
            <SubmitButton
              type="button"
              onClick={() => setSignupMethod('phone')}
              style={{
                background: signupMethod === 'phone' ? 'linear-gradient(135deg, #3b82f6, #8b5cf6)' : 'rgba(255, 255, 255, 0.05)',
                marginTop: 0
              }}
            >
              <Phone size={18} />
              Phone
            </SubmitButton>
          </div>

          {signupMethod === 'email' ? (
            <>
              <InputGroup>
                <Label>Full Name</Label>
                <InputWrapper>
                  <InputIcon>
                    <User size={20} />
                  </InputIcon>
                  <Input
                    type="text"
                    name="fullName"
                    placeholder="Enter your full name"
                    value={formData.fullName}
                    onChange={handleChange}
                    disabled={isLoading}
                  />
                </InputWrapper>
                {errors.fullName && (
                  <ErrorMessage>
                    <AlertCircle size={16} />
                    {errors.fullName}
                  </ErrorMessage>
                )}
              </InputGroup>
              
              <InputGroup>
                <Label>Email Address</Label>
                <InputWrapper>
                  <InputIcon>
                    <Mail size={20} />
                  </InputIcon>
                  <Input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    disabled={isLoading}
                  />
                </InputWrapper>
                {errors.email && (
                  <ErrorMessage>
                    <AlertCircle size={16} />
                    {errors.email}
                  </ErrorMessage>
                )}
              </InputGroup>
              
              <InputGroup>
                <Label>Password</Label>
                <InputWrapper>
                  <InputIcon>
                    <Lock size={20} />
                  </InputIcon>
                  <Input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    placeholder="Create a password"
                    value={formData.password}
                    onChange={handleChange}
                    disabled={isLoading}
                  />
                  <PasswordToggle
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </PasswordToggle>
                </InputWrapper>
                {errors.password && (
                  <ErrorMessage>
                    <AlertCircle size={16} />
                    {errors.password}
                  </ErrorMessage>
                )}
              </InputGroup>
              
              <InputGroup>
                <Label>Confirm Password</Label>
                <InputWrapper>
                  <InputIcon>
                    <Lock size={20} />
                  </InputIcon>
                  <Input
                    type={showConfirmPassword ? 'text' : 'password'}
                    name="confirmPassword"
                    placeholder="Confirm your password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    disabled={isLoading}
                  />
                  <PasswordToggle
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  >
                    {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </PasswordToggle>
                </InputWrapper>
                {errors.confirmPassword && (
                  <ErrorMessage>
                    <AlertCircle size={16} />
                    {errors.confirmPassword}
                  </ErrorMessage>
                )}
              </InputGroup>
            </>
          ) : (
            <InputGroup>
              <Label>Phone Number</Label>
              <InputWrapper>
                <InputIcon>
                  <Phone size={20} />
                </InputIcon>
                <Input
                  type="tel"
                  name="phone"
                  placeholder="Enter 10-digit phone number"
                  value={formData.phone}
                  onChange={handleChange}
                  disabled={isLoading}
                  maxLength={10}
                />
              </InputWrapper>
              {errors.phone && (
                <ErrorMessage>
                  <AlertCircle size={16} />
                  {errors.phone}
                </ErrorMessage>
              )}
            </InputGroup>
          )}
          
          <CheckboxWrapper>
            <Checkbox
              type="checkbox"
              id="agreeToTerms"
              name="agreeToTerms"
              checked={formData.agreeToTerms}
              onChange={handleChange}
              disabled={isLoading}
            />
            <CheckboxLabel htmlFor="agreeToTerms">
              I agree to the <span>Terms of Service</span> and <span>Privacy Policy</span>
            </CheckboxLabel>
          </CheckboxWrapper>
          {errors.agreeToTerms && (
            <ErrorMessage>
              <AlertCircle size={16} />
              {errors.agreeToTerms}
            </ErrorMessage>
          )}
          
          {errors.submit && (
            <ErrorMessage>
              <AlertCircle size={16} />
              {errors.submit}
            </ErrorMessage>
          )}
          
          <SubmitButton type="submit" disabled={isLoading}>
            {isLoading ? 'Sending OTP...' : 'Send OTP'}
            {!isLoading && <ArrowRight size={20} />}
          </SubmitButton>
        </FormWrapper>
      );
    }

    if (step === 2) {
      return (
        <FormWrapper onSubmit={handleVerifyOTP}>
          {successMessage && (
            <SuccessMessage>
              <CheckCircle size={20} />
              {successMessage}
            </SuccessMessage>
          )}
          
          <InputGroup>
            <Label>Enter OTP</Label>
            <InputWrapper>
              <OTPInput
                type="text"
                name="otp"
                value={formData.otp}
                onChange={handleChange}
                disabled={isLoading}
                maxLength={6}
                style={{ paddingLeft: '1.25rem' }}
              />
            </InputWrapper>
            {errors.otp && (
              <ErrorMessage>
                <AlertCircle size={16} />
                {errors.otp}
              </ErrorMessage>
            )}
            <div style={{ textAlign: 'center', marginTop: '1rem' }}>
              <ResendButton
                type="button"
                onClick={handleResendOTP}
                disabled={resendTimer > 0 || isLoading}
              >
                {resendTimer > 0 ? `Resend in ${resendTimer}s` : 'Resend OTP'}
              </ResendButton>
            </div>
          </InputGroup>
          
          {errors.submit && (
            <ErrorMessage>
              <AlertCircle size={16} />
              {errors.submit}
            </ErrorMessage>
          )}
          
          <SubmitButton type="submit" disabled={isLoading}>
            {isLoading ? 'Verifying...' : 'Verify OTP'}
            {!isLoading && <ArrowRight size={20} />}
          </SubmitButton>
          
          <button
            type="button"
            onClick={() => setStep(1)}
            style={{
              width: '100%',
              padding: '1rem',
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: '15px',
              color: 'white',
              cursor: 'pointer',
              fontSize: '0.95rem'
            }}
          >
            Back to Signup
          </button>
        </FormWrapper>
      );
    }

    if (step === 3) {
      return (
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🎉</div>
          <SuccessMessage style={{ justifyContent: 'center', fontSize: '1rem' }}>
            <CheckCircle size={24} />
            {successMessage}
          </SuccessMessage>
          <SubmitButton
            onClick={() => {
              setStep(1);
              setFormData({
                fullName: '',
                email: '',
                phone: '',
                password: '',
                confirmPassword: '',
                agreeToTerms: false,
                otp: ''
              });
            }}
            style={{ marginTop: '2rem' }}
          >
            Continue to Dashboard
            <ArrowRight size={20} />
          </SubmitButton>
        </div>
      );
    }
  };

  return (
    <Container>
      <GridPattern />
      <BackgroundBlob />
      <BackgroundBlob />
      <SignupCard>
        <Logo>
          <Sparkles size={32} />
          <span>CHOICE</span>
        </Logo>
        
        <Title>
          {step === 1 ? 'Create Your Account' : step === 2 ? 'Verify OTP' : 'Welcome!'}
        </Title>
        <Subtitle>
          {step === 1 ? 'Start your career journey today' : 
           step === 2 ? `Enter the code sent to your ${signupMethod}` : 
           'Your account is ready'}
        </Subtitle>
        
        {renderStepContent()}
        
        {step === 1 && (
          <Footer>
            Already have an account? <span onClick={() => alert('/login')}>Sign In</span>
          </Footer>
        )}
      </SignupCard>
    </Container>
  );
}