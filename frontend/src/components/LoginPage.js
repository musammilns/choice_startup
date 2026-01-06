import React, { useState, useEffect } from "react";
import styled, { createGlobalStyle, keyframes } from "styled-components";
import { FiArrowRight, FiCheck, FiAlertCircle, FiPhone, FiUser } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

const GlobalStyle = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }
  body {
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }
`;

const fadeInUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(40px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const spin = keyframes`
  to {
    transform: rotate(360deg);
  }
`;

const pulse = keyframes`
  0%, 100% {
    opacity: 1;
    transform: scale(1);
  }
  50% {
    opacity: 0.8;
    transform: scale(1.05);
  }
`;

const blob = keyframes`
  0%, 100% { transform: translate(0, 0) scale(1); }
  25% { transform: translate(20px, -20px) scale(1.1); }
  50% { transform: translate(-20px, 20px) scale(0.9); }
  75% { transform: translate(20px, 20px) scale(1.05); }
`;

const gradientShift = keyframes`
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
`;

const Container = styled.div`
  min-height: 100vh;
  background: ${props => props.$darkMode
    ? 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #0f172a 100%)'
    : 'linear-gradient(135deg, #eff6ff 0%, #e0e7ff 50%, #faf5ff 100%)'
  };
  background-size: 200% 200%;
  animation: ${gradientShift} 15s ease infinite;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  position: relative;
  overflow: hidden;
  transition: all 0.5s ease;
`;

const BackgroundBlob = styled.div`
  position: fixed;
  border-radius: 50%;
  filter: blur(80px);
  opacity: 0.2;
  animation: ${blob} 7s infinite;
  pointer-events: none;
  
  &:nth-child(1) {
    top: 0;
    right: 0;
    width: 600px;
    height: 600px;
    background: ${props => props.$darkMode ? '#8b5cf6' : '#6366f1'};
  }
  
  &:nth-child(2) {
    top: 0;
    left: 0;
    width: 600px;
    height: 600px;
    background: ${props => props.$darkMode ? '#3b82f6' : '#8b5cf6'};
    animation-delay: 2s;
  }
  
  &:nth-child(3) {
    bottom: 0;
    left: 50%;
    width: 600px;
    height: 600px;
    background: ${props => props.$darkMode ? '#ec4899' : '#f472b6'};
    animation-delay: 4s;
  }
`;

const CardWrapper = styled.div`
  width: 100%;
  max-width: 480px;
  animation: ${fadeInUp} 0.8s ease-out;
  z-index: 10;
  position: relative;
`;

const Card = styled.div`
  background: ${props => props.$darkMode
    ? 'rgba(30, 27, 75, 0.8)'
    : 'rgba(255, 255, 255, 0.8)'
  };
  backdrop-filter: blur(20px);
  border-radius: 24px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.08);
  padding: 3rem 2.5rem;
  border: 1px solid ${props => props.$darkMode
    ? 'rgba(139, 92, 246, 0.2)'
    : 'rgba(203, 213, 225, 0.5)'
  };
  transition: all 0.3s ease;

  &:hover {
    box-shadow: 0 25px 70px rgba(0, 0, 0, 0.12);
    transform: translateY(-5px);
  }

  @media (max-width: 640px) {
    padding: 2rem 1.5rem;
  }
`;

const IconContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 2rem;
`;

const IconWrapper = styled.div`
  position: relative;
`;

const IconGlow = styled.div`
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, #8b5cf6, #3b82f6);
  border-radius: 50%;
  filter: blur(25px);
  opacity: 0.4;
  animation: ${pulse} 3s ease-in-out infinite;
`;

const IconCircle = styled.div`
  position: relative;
  background: linear-gradient(135deg, #8b5cf6 0%, #3b82f6 100%);
  border-radius: 50%;
  padding: 1.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 10px 30px rgba(139, 92, 246, 0.4);

  svg {
    width: 3rem;
    height: 3rem;
    color: white;
  }
`;

const Title = styled.h1`
  font-size: 2.25rem;
  font-weight: 900;
  text-align: center;
  color: ${props => props.$darkMode ? '#ffffff' : '#0f172a'};
  margin-bottom: 1rem;

  @media (max-width: 640px) {
    font-size: 1.875rem;
  }
`;

const Subtitle = styled.p`
  text-align: center;
  color: ${props => props.$darkMode ? '#d1d5db' : '#64748b'};
  margin-bottom: 2.5rem;
  font-size: 1.05rem;
  font-weight: 500;
  line-height: 1.6;
`;

const InputGroup = styled.div`
  position: relative;
  margin-bottom: 1.5rem;
`;

const Input = styled.input`
  width: 100%;
  padding: 1rem 1rem 1rem 3rem;
  font-size: 1rem;
  font-weight: 500;
  border: 2px solid ${props => props.$darkMode
    ? 'rgba(139, 92, 246, 0.3)'
    : 'rgba(203, 213, 225, 0.5)'
  };
  border-radius: 16px;
  background: ${props => props.$darkMode
    ? 'rgba(51, 65, 85, 0.5)'
    : 'rgba(255, 255, 255, 0.5)'
  };
  backdrop-filter: blur(10px);
  color: ${props => props.$darkMode ? '#ffffff' : '#0f172a'};
  transition: all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55);
  outline: none;

  &:focus {
    border-color: #8b5cf6;
    box-shadow: 0 0 0 4px rgba(139, 92, 246, 0.15), 0 8px 20px rgba(139, 92, 246, 0.2);
    transform: translateY(-2px);
    background: ${props => props.$darkMode
    ? 'rgba(51, 65, 85, 0.7)'
    : 'rgba(255, 255, 255, 0.9)'
  };
  }

  &::placeholder {
    color: ${props => props.$darkMode ? '#9ca3af' : '#9ca3af'};
  }

  &:hover {
    border-color: rgba(139, 92, 246, 0.4);
  }
`;

const InputIcon = styled.div`
  position: absolute;
  left: 1rem;
  top: 50%;
  transform: translateY(-50%);
  color: #8b5cf6;
  display: flex;
  align-items: center;
  pointer-events: none;

  svg {
    width: 1.25rem;
    height: 1.25rem;
  }
`;

const OtpContainer = styled.div`
  display: flex;
  gap: 0.875rem;
  justify-content: center;
  margin-bottom: 2rem;

  @media (max-width: 640px) {
    gap: 0.5rem;
  }
`;

const OtpInput = styled.input`
  width: 3.5rem;
  height: 3.5rem;
  font-size: 1.5rem;
  font-weight: 800;
  text-align: center;
  border: 2px solid ${props => props.$darkMode
    ? 'rgba(139, 92, 246, 0.3)'
    : 'rgba(203, 213, 225, 0.5)'
  };
  border-radius: 16px;
  background: ${props => props.$darkMode
    ? 'rgba(51, 65, 85, 0.5)'
    : 'rgba(255, 255, 255, 0.5)'
  };
  backdrop-filter: blur(10px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  transition: all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55);
  outline: none;
  color: ${props => props.$darkMode ? '#ffffff' : '#0f172a'};

  &:focus {
    border-color: #8b5cf6;
    box-shadow: 0 0 0 4px rgba(139, 92, 246, 0.15), 0 8px 20px rgba(139, 92, 246, 0.2);
    transform: scale(1.1);
    background: ${props => props.$darkMode
    ? 'rgba(51, 65, 85, 0.7)'
    : 'rgba(255, 255, 255, 0.9)'
  };
  }

  &:hover {
    border-color: rgba(139, 92, 246, 0.4);
  }

  @media (max-width: 640px) {
    width: 3rem;
    height: 3rem;
    font-size: 1.25rem;
  }
`;

const SubmitButton = styled.button`
  width: 100%;
  background: linear-gradient(135deg, #8b5cf6 0%, #3b82f6 100%);
  color: white;
  font-weight: 700;
  font-size: 1.1rem;
  padding: 1.125rem;
  border: none;
  border-radius: 16px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  transition: all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55);
  box-shadow: 0 10px 30px rgba(139, 92, 246, 0.4);
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg, transparent 0%, rgba(255, 255, 255, 0.2) 50%, transparent 100%);
    transform: translateX(-100%);
    transition: transform 0.6s ease;
  }

  &:hover:not(:disabled) {
    transform: translateY(-3px);
    box-shadow: 0 20px 50px rgba(139, 92, 246, 0.5);
  }

  &:hover:not(:disabled)::before {
    transform: translateX(100%);
  }

  &:active:not(:disabled) {
    transform: translateY(-1px);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    transform: none;
  }

  svg {
    width: 1.25rem;
    height: 1.25rem;
    transition: transform 0.3s ease;
  }

  &:hover:not(:disabled) svg {
    transform: translateX(5px);
  }
`;

const Spinner = styled.div`
  width: 1.25rem;
  height: 1.25rem;
  border: 3px solid white;
  border-top-color: transparent;
  border-radius: 50%;
  animation: ${spin} 0.8s linear infinite;
`;

const Message = styled.div`
  margin-top: 1.5rem;
  padding: 1.125rem 1.25rem;
  border-radius: 16px;
  border-left: 4px solid;
  display: flex;
  align-items: center;
  gap: 0.875rem;
  animation: ${fadeInUp} 0.5s ease-out;
  backdrop-filter: blur(10px);

  svg {
    width: 1.375rem;
    height: 1.375rem;
    flex-shrink: 0;
  }

  span {
    font-weight: 600;
    font-size: 0.95rem;
    line-height: 1.5;
  }
`;

const SuccessMessage = styled(Message)`
  background: rgba(16, 185, 129, 0.1);
  border-color: #10b981;

  svg {
    color: #10b981;
  }

  span {
    color: #047857;
  }
`;

const ErrorMessage = styled(Message)`
  background: rgba(239, 68, 68, 0.1);
  border-color: #ef4444;

  svg {
    color: #ef4444;
  }

  span {
    color: #b91c1c;
  }
`;

const ResendSection = styled.div`
  margin: 1.5rem 0;
  text-align: center;
`;

const Timer = styled.p`
  color: ${props => props.$darkMode ? '#9ca3af' : '#64748b'};
  font-size: 0.95rem;
  font-weight: 500;
  margin-bottom: 0.75rem;
`;

const ResendButton = styled.button`
  background: none;
  border: none;
  color: #8b5cf6;
  font-weight: 700;
  cursor: pointer;
  font-size: 1rem;
  transition: all 0.3s ease;
  padding: 0.5rem 1rem;
  border-radius: 8px;

  &:hover:not(:disabled) {
    color: #7c3aed;
    background: rgba(139, 92, 246, 0.1);
    transform: scale(1.05);
  }

  &:disabled {
    cursor: default;
    color: #9ca3af;
  }
`;

const FooterText = styled.p`
  margin-top: 2.5rem;
  text-align: center;
  font-size: 0.95rem;
  color: ${props => props.$darkMode ? '#9ca3af' : '#64748b'};
  font-weight: 500;

  span {
    color: #8b5cf6;
    font-weight: 700;
    cursor: pointer;
    transition: all 0.2s ease;

    &:hover {
      color: #7c3aed;
      text-decoration: underline;
    }
  }
`;

const LoginPage = () => {
  const [phone, setPhone] = useState("");
  const [username, setUsername] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [otpSent, setOtpSent] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [timer, setTimer] = useState(60);
  const [canResend, setCanResend] = useState(false);
  const [darkMode] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    if (otpSent && timer > 0) {
      const interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(interval);
    } else if (timer === 0) {
      setCanResend(true);
    }
  }, [otpSent, timer]);

  const handleSendOTP = async () => {
    setLoading(true);
    setError("");

    if (!username.trim()) {
      setError("Please enter your name");
      setLoading(false);
      return;
    }

    if (username.trim().length < 2) {
      setError("Name must be at least 2 characters");
      setLoading(false);
      return;
    }

    if (phone.length !== 10 || !/^\d{10}$/.test(phone)) {
      setError("Please enter a valid 10-digit phone number");
      setLoading(false);
      return;
    }

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));

      setOtpSent(true);
      setTimer(60);
      setCanResend(false);
      setError("");
    } catch (error) {
      setError("Cannot connect to server. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOTP = async () => {
    setLoading(true);
    setError("");
    setSuccess(false);

    const otpCode = otp.join("");
    if (otpCode.length !== 6) {
      setError("Please enter the complete 6-digit OTP");
      setLoading(false);
      return;
    }

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Demo: Accept "123456" as valid OTP
      if (otpCode === "123456") {
        setSuccess(true);
        // Save username to localStorage and pass to Career page
        localStorage.setItem("loggedInUsername", username);
        setTimeout(() => {
          navigate("/careers", { state: { username: username } });
        }, 1500);
      } else {
        setError("Invalid OTP. Try 123456 for demo.");
      }
    } catch (error) {
      setError("Failed to complete login. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleOtpChange = (index, value) => {
    if (value.length > 1) return;
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      if (nextInput) nextInput.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      const prevInput = document.getElementById(`otp-${index - 1}`);
      if (prevInput) prevInput.focus();
    }
  };

  const handleResendOTP = async () => {
    setOtp(["", "", "", "", "", ""]);
    setError("");
    setLoading(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      setTimer(60);
      setCanResend(false);
      setError("");
    } catch (error) {
      setError("Failed to resend OTP. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <GlobalStyle />
      <Container $darkMode={darkMode}>
        <BackgroundBlob $darkMode={darkMode} />
        <BackgroundBlob $darkMode={darkMode} />
        <BackgroundBlob $darkMode={darkMode} />

        <CardWrapper>
          <Card $darkMode={darkMode}>
            <IconContainer>
              <IconWrapper>
                <IconGlow />
                <IconCircle>
                  <FiPhone />
                </IconCircle>
              </IconWrapper>
            </IconContainer>

            <Title $darkMode={darkMode}>
              {otpSent ? "Verify OTP" : "Welcome Back"}
            </Title>
            <Subtitle $darkMode={darkMode}>
              {otpSent
                ? `We've sent a 6-digit code to ${phone}`
                : "Login with your phone number"}
            </Subtitle>

            {!otpSent ? (
              <div>
                <InputGroup>
                  <InputIcon>
                    <FiUser />
                  </InputIcon>
                  <Input
                    type="text"
                    placeholder="Your Name"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    autoFocus
                    $darkMode={darkMode}
                  />
                </InputGroup>

                <InputGroup>
                  <InputIcon>
                    <FiPhone />
                  </InputIcon>
                  <Input
                    type="tel"
                    placeholder="Phone Number (10 digits)"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                    maxLength={10}
                    onKeyPress={(e) => e.key === "Enter" && handleSendOTP()}
                    $darkMode={darkMode}
                  />
                </InputGroup>

                <SubmitButton onClick={handleSendOTP} disabled={loading}>
                  {loading ? (
                    <>
                      <Spinner />
                      Sending OTP...
                    </>
                  ) : (
                    <>
                      Send OTP
                      <FiArrowRight />
                    </>
                  )}
                </SubmitButton>

                {error && (
                  <ErrorMessage>
                    <FiAlertCircle />
                    <span>{error}</span>
                  </ErrorMessage>
                )}
              </div>
            ) : (
              <div>
                <OtpContainer>
                  {otp.map((digit, index) => (
                    <OtpInput
                      key={index}
                      id={`otp-${index}`}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleOtpChange(index, e.target.value)}
                      onKeyDown={(e) => handleKeyDown(index, e)}
                      autoFocus={index === 0}
                      $darkMode={darkMode}
                    />
                  ))}
                </OtpContainer>

                <ResendSection>
                  {timer > 0 && (
                    <Timer $darkMode={darkMode}>
                      Resend OTP in {timer}s
                    </Timer>
                  )}
                  <ResendButton
                    onClick={handleResendOTP}
                    disabled={!canResend || loading}
                  >
                    {canResend ? "Resend OTP" : "Didn't receive code?"}
                  </ResendButton>
                </ResendSection>

                <SubmitButton onClick={handleVerifyOTP} disabled={loading}>
                  {loading ? (
                    <>
                      <Spinner />
                      Verifying...
                    </>
                  ) : (
                    <>
                      Verify & Login
                      <FiArrowRight />
                    </>
                  )}
                </SubmitButton>

                {success && (
                  <SuccessMessage>
                    <FiCheck />
                    <span>Login successful! Redirecting...</span>
                  </SuccessMessage>
                )}

                {error && (
                  <ErrorMessage>
                    <FiAlertCircle />
                    <span>{error}</span>
                  </ErrorMessage>
                )}
              </div>
            )}

            <FooterText $darkMode={darkMode}>
              Don't have an account?{" "}
              <span onClick={() => navigate("/signup")}>Sign up</span>
            </FooterText>
          </Card>
        </CardWrapper>
      </Container>
    </>
  );
};

export default LoginPage;