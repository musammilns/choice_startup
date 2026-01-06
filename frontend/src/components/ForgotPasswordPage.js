import React, { useState } from "react";
import styled, { createGlobalStyle, keyframes, css } from "styled-components";
import {
  FiLock,
  FiEye,
  FiEyeOff,
  FiCheck,
  FiArrowLeft,
  FiShield,
  FiZap,
} from "react-icons/fi";

const fadeInUp = keyframes`
  from { opacity: 0; transform: translateY(40px); }
  to { opacity: 1; transform: translateY(0); }
`;

const slideIn = keyframes`
  from { transform: translateX(100%); opacity: 0; }
  to { transform: translateX(0); opacity: 1; }
`;

const spin = keyframes`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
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

const pulse = keyframes`
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.8; transform: scale(1.05); }
`;

const float = keyframes`
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-20px); }
`;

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

const Container = styled.div`
  display: flex;
  min-height: 100vh;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  background: linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #0f172a 100%);
  background-size: 200% 200%;
  ${css`animation: ${gradientShift} 15s ease infinite;`}
  position: relative;
  overflow: hidden;
`;

const BackgroundBlob = styled.div`
  position: fixed;
  border-radius: 50%;
  filter: blur(80px);
  opacity: 0.2;
  ${css`animation: ${blob} 7s infinite;`}
  pointer-events: none;
  
  &:nth-child(1) {
    top: -100px;
    right: -100px;
    width: 600px;
    height: 600px;
    background: #8b5cf6;
  }
  
  &:nth-child(2) {
    top: 50%;
    left: -100px;
    width: 500px;
    height: 500px;
    background: #3b82f6;
    animation-delay: 2s;
  }
  
  &:nth-child(3) {
    bottom: -100px;
    right: 20%;
    width: 550px;
    height: 550px;
    background: #ec4899;
    animation-delay: 4s;
  }
`;

const Panel = styled.div`
  display: flex;
  width: 100%;
  max-width: 1100px;
  background: rgba(30, 27, 75, 0.6);
  backdrop-filter: blur(20px);
  border-radius: 24px;
  overflow: hidden;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.4);
  border: 1px solid rgba(139, 92, 246, 0.3);
  position: relative;
  z-index: 10;
  ${css`animation: ${fadeInUp} 0.8s ease-out;`}

  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

const IllustrationSide = styled.div`
  flex: 1;
  background: linear-gradient(135deg, rgba(139, 92, 246, 0.2) 0%, rgba(59, 130, 246, 0.2) 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 3rem;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    width: 400px;
    height: 400px;
    background: radial-gradient(circle, rgba(139, 92, 246, 0.3) 0%, transparent 70%);
    border-radius: 50%;
    filter: blur(60px);
    ${css`animation: ${pulse} 4s ease-in-out infinite;`}
  }

  @media (max-width: 768px) {
    min-height: 300px;
    padding: 2rem;
  }
`;

const IllustrationContent = styled.div`
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2rem;
  ${css`animation: ${float} 6s ease-in-out infinite;`}
`;

const ShieldCircle = styled.div`
  width: 200px;
  height: 200px;
  border-radius: 50%;
  background: linear-gradient(135deg, #8b5cf6 0%, #3b82f6 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 20px 60px rgba(139, 92, 246, 0.4);
  ${css`animation: ${pulse} 3s ease-in-out infinite;`}

  @media (max-width: 768px) {
    width: 150px;
    height: 150px;
  }
`;

const ShieldInner = styled.div`
  width: 160px;
  height: 160px;
  border-radius: 50%;
  background: linear-gradient(135deg, #7c3aed 0%, #2563eb 100%);
  display: flex;
  align-items: center;
  justify-content: center;

  svg {
    width: 80px;
    height: 80px;
    color: white;
  }

  @media (max-width: 768px) {
    width: 120px;
    height: 120px;

    svg {
      width: 60px;
      height: 60px;
    }
  }
`;

const IllustrationText = styled.div`
  text-align: center;
  color: white;
  
  h3 {
    font-size: 1.5rem;
    font-weight: 800;
    margin-bottom: 0.5rem;
    background: linear-gradient(135deg, #a78bfa 0%, #60a5fa 100%);
    background-clip: text;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }

  p {
    font-size: 0.95rem;
    color: #d1d5db;
    line-height: 1.6;
  }
`;

const FormSide = styled.div`
  flex: 1;
  padding: 4rem 3rem;
  background: rgba(15, 23, 42, 0.8);
  backdrop-filter: blur(10px);

  @media (max-width: 768px) {
    padding: 2rem 1.5rem;
  }
`;

const FormHeader = styled.div`
  margin-bottom: 2.5rem;
`;

const Badge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background: rgba(139, 92, 246, 0.2);
  backdrop-filter: blur(10px);
  padding: 0.5rem 1rem;
  border-radius: 9999px;
  margin-bottom: 1.5rem;

  svg {
    color: #a78bfa;
  }

  span {
    font-size: 0.875rem;
    font-weight: 600;
    color: #c4b5fd;
  }
`;

const Title = styled.h2`
  font-size: 2.5rem;
  font-weight: 900;
  margin-bottom: 0.75rem;
  color: #ffffff;
  line-height: 1.2;

  @media (max-width: 768px) {
    font-size: 2rem;
  }
`;

const Subtitle = styled.p`
  font-size: 1.05rem;
  color: #d1d5db;
  line-height: 1.6;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const InputWrapper = styled.div`
  position: relative;
`;

const InputLabel = styled.label`
  display: block;
  font-size: 0.875rem;
  font-weight: 600;
  color: #e5e7eb;
  margin-bottom: 0.5rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;

  svg {
    color: #a78bfa;
  }
`;

const Input = styled.input`
  width: 100%;
  padding: 1rem 3rem 1rem 1rem;
  border: 2px solid rgba(139, 92, 246, 0.3);
  border-radius: 12px;
  background: rgba(30, 27, 75, 0.5);
  color: #ffffff;
  font-size: 1rem;
  transition: all 0.3s ease;
  backdrop-filter: blur(10px);

  &::placeholder {
    color: #9ca3af;
  }

  &:focus {
    outline: none;
    border-color: #8b5cf6;
    background: rgba(30, 27, 75, 0.7);
    box-shadow: 0 0 0 4px rgba(139, 92, 246, 0.2);
  }
`;

const ToggleButton = styled.button`
  position: absolute;
  right: 1rem;
  bottom: 1rem;
  border: none;
  background: none;
  color: #9ca3af;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  padding: 0.25rem;

  &:hover {
    color: #a78bfa;
    transform: scale(1.1);
  }
`;

const PasswordStrength = styled.div`
  display: flex;
  gap: 0.5rem;
  margin-top: 0.5rem;
`;

const StrengthBar = styled.div`
  flex: 1;
  height: 4px;
  border-radius: 2px;
  background: ${props => props.$active 
    ? props.$color || 'linear-gradient(90deg, #8b5cf6, #3b82f6)'
    : 'rgba(75, 85, 99, 0.5)'
  };
  transition: all 0.3s ease;
`;

const PasswordRequirement = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.875rem;
  color: ${props => props.$met ? '#10b981' : '#9ca3af'};
  margin-top: 0.75rem;
  transition: all 0.3s ease;

  svg {
    font-size: 1rem;
  }
`;

const SubmitButton = styled.button`
  padding: 1.25rem;
  background: linear-gradient(135deg, #8b5cf6 0%, #3b82f6 100%);
  color: white;
  border: none;
  border-radius: 12px;
  font-weight: 700;
  font-size: 1.1rem;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 0.75rem;
  box-shadow: 0 10px 30px rgba(139, 92, 246, 0.4);
  margin-top: 1rem;

  &:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 20px 40px rgba(139, 92, 246, 0.5);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

const LoadingSpinner = styled.div`
  width: 20px;
  height: 20px;
  border: 3px solid rgba(255, 255, 255, 0.3);
  border-top-color: white;
  border-radius: 50%;
  ${css`animation: ${spin} 0.8s linear infinite;`}
`;

const SuccessMessage = styled.div`
  position: fixed;
  top: 2rem;
  right: 2rem;
  background: linear-gradient(135deg, #10b981 0%, #059669 100%);
  color: white;
  padding: 1.25rem 1.75rem;
  border-radius: 12px;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  box-shadow: 0 10px 30px rgba(16, 185, 129, 0.4);
  ${css`animation: ${slideIn} 0.4s ease-out;`}
  font-weight: 600;
  z-index: 1000;
  backdrop-filter: blur(10px);

  svg {
    font-size: 1.5rem;
  }
`;

const BackLink = styled`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  margin-top: 2rem;
  color: #a78bfa;
  text-decoration: none;
  font-weight: 600;
  transition: all 0.3s ease;
  padding: 0.75rem;

  &:hover {
    color: #c4b5fd;
    transform: translateX(-5px);
  }

  svg {
    transition: transform 0.3s ease;
  }

  &:hover svg {
    transform: translateX(-3px);
  }
`;

const ForgotPasswordPage = () => {
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [status, setStatus] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);
  // const navigate = useNavigate();

  const calculatePasswordStrength = (password) => {
    let strength = 0;
    if (password.length >= 8) strength++;
    if (password.match(/[a-z]/) && password.match(/[A-Z]/)) strength++;
    if (password.match(/[0-9]/)) strength++;
    if (password.match(/[^a-zA-Z0-9]/)) strength++;
    return strength;
  };

  const strength = calculatePasswordStrength(newPassword);
  const hasMinLength = newPassword.length >= 8;
  const hasUpperLower = /[a-z]/.test(newPassword) && /[A-Z]/.test(newPassword);
  const hasNumber = /[0-9]/.test(newPassword);
  const passwordsMatch = confirmPassword && newPassword === confirmPassword;

  const handleSubmit = (e) => {
    e.preventDefault();

    if (newPassword !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    if (strength < 3) {
      alert("Please create a stronger password!");
      return;
    }

    setStatus("loading");

    setTimeout(() => {
      setStatus("success");
      setShowSuccess(true);
      // setTimeout(() => navigate("/"), 2000);
    }, 1500);
  };

  return (
    <>
      <GlobalStyle />
      {showSuccess && (
        <SuccessMessage>
          <FiCheck /> Password reset successful! Redirecting...
        </SuccessMessage>
      )}

      <Container>
        <BackgroundBlob />
        <BackgroundBlob />
        <BackgroundBlob />

        <Panel>
          <IllustrationSide>
            <IllustrationContent>
              <ShieldCircle>
                <ShieldInner>
                  <FiShield />
                </ShieldInner>
              </ShieldCircle>
              <IllustrationText>
                <h3>Secure Reset</h3>
                <p>Create a strong password to protect your account and personal information</p>
              </IllustrationText>
            </IllustrationContent>
          </IllustrationSide>

          <FormSide>
            <FormHeader>
              <Badge>
                <FiZap />
                <span>Secure Password Reset</span>
              </Badge>
              <Title>Reset Password</Title>
              <Subtitle>Choose a strong, unique password for your account</Subtitle>
            </FormHeader>

            <Form onSubmit={handleSubmit}>
              <InputWrapper>
                <InputLabel>
                  <FiLock size={16} />
                  New Password
                </InputLabel>
                <Input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your new password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  required
                />
                <ToggleButton
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <FiEyeOff size={20} /> : <FiEye size={20} />}
                </ToggleButton>
                
                {newPassword && (
                  <>
                    <PasswordStrength>
                      {[1, 2, 3, 4].map((level) => (
                        <StrengthBar 
                          key={level}
                          $active={strength >= level}
                          $color={
                            strength === 1 ? '#ef4444' :
                            strength === 2 ? '#f59e0b' :
                            strength === 3 ? '#10b981' :
                            'linear-gradient(90deg, #10b981, #059669)'
                          }
                        />
                      ))}
                    </PasswordStrength>
                    <PasswordRequirement $met={hasMinLength}>
                      <FiCheck />
                      At least 8 characters
                    </PasswordRequirement>
                    <PasswordRequirement $met={hasUpperLower}>
                      <FiCheck />
                      Upper and lowercase letters
                    </PasswordRequirement>
                    <PasswordRequirement $met={hasNumber}>
                      <FiCheck />
                      Contains a number
                    </PasswordRequirement>
                  </>
                )}
              </InputWrapper>

              <InputWrapper>
                <InputLabel>
                  <FiLock size={16} />
                  Confirm Password
                </InputLabel>
                <Input
                  type={showPassword ? "text" : "password"}
                  placeholder="Confirm your new password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                />
                {confirmPassword && (
                  <PasswordRequirement $met={passwordsMatch}>
                    <FiCheck />
                    Passwords match
                  </PasswordRequirement>
                )}
              </InputWrapper>

              <SubmitButton type="submit" disabled={status === "loading"}>
                {status === "loading" ? (
                  <>
                    <LoadingSpinner /> Resetting Password...
                  </>
                ) : (
                  <>
                    <FiShield /> Reset Password
                  </>
                )}
              </SubmitButton>
            </Form>

            <BackLink to="/">
              <FiArrowLeft /> Back to Login
            </BackLink>
          </FormSide>
        </Panel>
      </Container>
    </>
  );
};

export default ForgotPasswordPage;