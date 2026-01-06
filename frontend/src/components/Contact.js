import React, { useState, useEffect, useCallback, useMemo } from 'react';
import styled, { createGlobalStyle, keyframes, css } from 'styled-components';
import {FiMail,FiPhone,FiMapPin,FiSend,FiCheckCircle,FiAlertCircle,FiSettings,
        FiX,FiMoon,FiSun,FiBell,FiGlobe,FiSave,FiVolume2,FiVolumeX,FiInstagram,FiZap,
        FiHeart,FiUser,FiUsers,FiTrendingUp,FiAward,FiBookOpen,FiTarget,FiCalendar,FiMessageCircle} from 'react-icons/fi';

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

const blob = keyframes`
  0%, 100% { transform: translate(0, 0) scale(1); }
  25% { transform: translate(20px, -20px) scale(1.1); }
  50% { transform: translate(-20px, 20px) scale(0.9); }
  75% { transform: translate(20px, 20px) scale(1.05); }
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

const gradientShift = keyframes`
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
`;

const spin = keyframes`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`;

const shimmer = keyframes`
  0% { transform: translateX(-100%); }
  100% { transform: translateX(100%); }
`;

const float = keyframes`
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-20px); }
`;

const pulse = keyframes`
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.05); }
`;

const Container = styled.div`
  min-height: 100vh;
  background: ${props => props.$darkMode 
    ? 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #0f172a 100%)'
    : 'linear-gradient(135deg, #eff6ff 0%, #e0e7ff 50%, #faf5ff 100%)'
  };
  background-size: 200% 200%;
  ${css`animation: ${gradientShift} 15s ease infinite;`}
  transition: all 0.5s ease;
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

const SettingsButton = styled.button`
  position: fixed;
  top: 2rem;
  right: 2rem;
  z-index: 100;
  padding: 0.75rem;
  border-radius: 12px;
  background: ${props => props.$darkMode 
    ? 'rgba(139, 92, 246, 0.2)'
    : 'rgba(139, 92, 246, 0.1)'
  };
  border: 1px solid ${props => props.$darkMode 
    ? 'rgba(139, 92, 246, 0.3)'
    : 'rgba(139, 92, 246, 0.2)'
  };
  color: ${props => props.$darkMode ? '#a78bfa' : '#8b5cf6'};
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover {
    transform: rotate(90deg) scale(1.1);
    background: ${props => props.$darkMode 
      ? 'rgba(139, 92, 246, 0.3)'
      : 'rgba(139, 92, 246, 0.2)'
    };
  }
`;

const ChatWidget = styled.button`
  position: fixed;
  bottom: 2rem;
  right: 2rem;
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: linear-gradient(135deg, #8b5cf6, #ec4899);
  border: none;
  box-shadow: 0 8px 32px rgba(139, 92, 246, 0.4);
  cursor: pointer;
  z-index: 1000;
  ${css`animation: ${float} 3s ease-in-out infinite;`}
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  
  &:hover {
    transform: scale(1.1);
    box-shadow: 0 12px 40px rgba(139, 92, 246, 0.6);
  }

  &::before {
    content: '';
    position: absolute;
    top: -5px;
    right: -5px;
    width: 20px;
    height: 20px;
    background: #ef4444;
    border-radius: 50%;
    border: 3px solid ${props => props.$darkMode ? '#0f172a' : '#ffffff'};
    ${css`animation: ${pulse} 2s ease-in-out infinite;`}
  }
`;

const SettingsPanel = styled.div`
  position: fixed;
  top: 0;
  right: ${props => props.$isOpen ? '0' : '-400px'};
  height: 100vh;
  width: 400px;
  max-width: 100%;
  background: ${props => props.$darkMode 
    ? 'rgba(15, 23, 42, 0.98)'
    : 'rgba(255, 255, 255, 0.98)'
  };
  backdrop-filter: blur(20px);
  box-shadow: -5px 0 30px rgba(0, 0, 0, 0.2);
  z-index: 1000;
  transition: right 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55);
  padding: 2rem;
  overflow-y: auto;

  @media (max-width: 768px) {
    width: 100%;
    right: ${props => props.$isOpen ? '0' : '-100%'};
  }
`;

const SettingsHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 2rem;
  padding-bottom: 1rem;
  border-bottom: 2px solid ${props => props.$darkMode 
    ? 'rgba(139, 92, 246, 0.3)'
    : 'rgba(139, 92, 246, 0.2)'
  };
`;

const SettingsTitle = styled.h2`
  font-size: 1.5rem;
  font-weight: 800;
  color: ${props => props.$darkMode ? '#ffffff' : '#0f172a'};
  display: flex;
  align-items: center;
  gap: 0.5rem;

  svg {
    color: #8b5cf6;
  }
`;

const CloseButton = styled.button`
  background: none;
  border: none;
  font-size: 1.5rem;
  color: ${props => props.$darkMode ? '#ffffff' : '#0f172a'};
  cursor: pointer;
  transition: all 0.3s ease;
  padding: 0.5rem;

  &:hover {
    transform: rotate(90deg) scale(1.2);
    color: #8b5cf6;
  }
`;

const SettingItem = styled.label`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1.25rem;
  background: ${props => props.$darkMode 
    ? 'rgba(30, 27, 75, 0.5)'
    : 'rgba(241, 245, 249, 0.5)'
  };
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-bottom: 1rem;
  border: 1px solid ${props => props.$darkMode 
    ? 'rgba(139, 92, 246, 0.2)'
    : 'rgba(139, 92, 246, 0.1)'
  };

  &:hover {
    background: ${props => props.$darkMode 
      ? 'rgba(30, 27, 75, 0.7)'
      : 'rgba(226, 232, 240, 0.7)'
    };
    transform: translateX(5px);
  }
`;

const SettingInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;

  svg {
    font-size: 1.25rem;
    color: #8b5cf6;
  }
`;

const SettingText = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
`;

const SettingName = styled.span`
  font-size: 1rem;
  font-weight: 700;
  color: ${props => props.$darkMode ? '#ffffff' : '#0f172a'};
`;

const SettingDescription = styled.span`
  font-size: 0.85rem;
  color: ${props => props.$darkMode ? '#9ca3af' : '#64748b'};
`;

const Toggle = styled.div`
  width: 48px;
  height: 24px;
  background: ${props => props.$checked 
    ? 'linear-gradient(135deg, #8b5cf6, #3b82f6)'
    : props.$darkMode ? '#475569' : '#cbd5e1'
  };
  border-radius: 12px;
  position: relative;
  transition: all 0.3s ease;
  cursor: pointer;

  &::after {
    content: '';
    position: absolute;
    width: 18px;
    height: 18px;
    background: white;
    border-radius: 50%;
    top: 3px;
    left: ${props => props.$checked ? '27px' : '3px'};
    transition: all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55);
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
  }
`;

const SelectWrapper = styled.div`
  padding: 1.25rem;
  background: ${props => props.$darkMode 
    ? 'rgba(30, 27, 75, 0.5)'
    : 'rgba(241, 245, 249, 0.5)'
  };
  border-radius: 12px;
  border: 1px solid ${props => props.$darkMode 
    ? 'rgba(139, 92, 246, 0.2)'
    : 'rgba(139, 92, 246, 0.1)'
  };
`;

const SelectLabel = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 0.75rem;

  svg {
    font-size: 1.25rem;
    color: #8b5cf6;
  }

  span {
    font-weight: 700;
    color: ${props => props.$darkMode ? '#ffffff' : '#0f172a'};
  }
`;

const Select = styled.select`
  width: 100%;
  padding: 0.75rem;
  background: ${props => props.$darkMode 
    ? 'rgba(51, 65, 85, 0.5)'
    : 'rgba(255, 255, 255, 0.5)'
  };
  border: 1px solid ${props => props.$darkMode 
    ? 'rgba(139, 92, 246, 0.2)'
    : 'rgba(203, 213, 225, 0.5)'
  };
  border-radius: 8px;
  color: ${props => props.$darkMode ? '#ffffff' : '#0f172a'};
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background: ${props => props.$darkMode 
      ? 'rgba(51, 65, 85, 0.7)'
      : 'rgba(255, 255, 255, 0.7)'
    };
  }

  &:focus {
    outline: none;
    border-color: #8b5cf6;
  }

  option {
    background: ${props => props.$darkMode ? '#1e293b' : '#ffffff'};
    color: ${props => props.$darkMode ? '#ffffff' : '#0f172a'};
  }
`;

const ContentWrapper = styled.div`
  position: relative;
  z-index: 10;
  padding: 3rem 1.5rem;
  max-width: 1400px;
  margin: 0 auto;

  @media (min-width: 768px) {
    padding: 4rem 2rem;
  }
`;

const Header = styled.div`
  text-align: center;
  margin-bottom: 3rem;
  ${css`animation: ${fadeInUp} 1s ease-out;`}
`;

const Badge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem 2rem;
  border-radius: 50px;
  background: rgba(139, 92, 246, 0.2);
  backdrop-filter: blur(20px);
  border: 2px solid rgba(139, 92, 246, 0.3);
  color: ${props => props.$darkMode ? '#c4b5fd' : '#7c3aed'};
  font-size: 1rem;
  font-weight: 700;
  margin-bottom: 2rem;
  box-shadow: 0 8px 32px rgba(139, 92, 246, 0.2);
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent);
    ${css`animation: ${shimmer} 3s infinite;`}
  }

  svg {
    ${css`animation: ${float} 3s ease-in-out infinite;`}
  }
`;

const Title = styled.h1`
  font-size: clamp(2.5rem, 8vw, 5rem);
  font-weight: 900;
  margin-bottom: 1.5rem;
  letter-spacing: -3px;
  line-height: 1.1;
  color: ${props => props.$darkMode ? '#ffffff' : '#0f172a'};
  
  span {
    background: linear-gradient(135deg, #a78bfa 0%, #ec4899 50%, #60a5fa 100%);
    background-size: 200% 200%;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    ${css`animation: ${gradientShift} 5s ease infinite;`}
  }
`;

const Subtitle = styled.p`
  font-size: 1.25rem;
  color: ${props => props.$darkMode ? '#d1d5db' : '#64748b'};
  max-width: 900px;
  margin: 0 auto;
  line-height: 1.8;
  font-weight: 500;

  strong {
    color: ${props => props.$darkMode ? '#a78bfa' : '#7c3aed'};
  }

  @media (max-width: 768px) {
    font-size: 1.1rem;
  }
`;

const UrgencyBanner = styled.div`
  background: linear-gradient(135deg, #ef4444, #dc2626);
  color: white;
  padding: 1.5rem;
  border-radius: 1rem;
  text-align: center;
  margin: 2rem auto;
  max-width: 900px;
  font-weight: 600;
  box-shadow: 0 8px 32px rgba(239, 68, 68, 0.3);
  ${css`animation: ${fadeInUp} 1s ease-out 0.2s both;`}
  
  strong {
    font-size: 1.2rem;
    display: block;
    margin-bottom: 0.5rem;
  }

  p {
    font-size: 1rem;
    margin: 0;
  }
`;

const AudienceSelector = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  margin: 3rem auto;
  max-width: 1000px;
  ${css`animation: ${fadeInUp} 1s ease-out 0.3s both;`}
`;

const AudienceCard = styled.button`
  padding: 2rem 1.5rem;
  background: ${props => props.$selected 
    ? 'linear-gradient(135deg, #8b5cf6, #3b82f6)' 
    : props.$darkMode ? 'rgba(30, 27, 75, 0.5)' : 'rgba(255, 255, 255, 0.9)'
  };
  border: 2px solid ${props => props.$selected ? '#8b5cf6' : 'rgba(139, 92, 246, 0.2)'};
  border-radius: 1.5rem;
  cursor: pointer;
  transition: all 0.3s ease;
  text-align: center;
  color: ${props => props.$selected ? '#ffffff' : props.$darkMode ? '#ffffff' : '#0f172a'};
  
  &:hover {
    transform: translateY(-8px);
    border-color: #8b5cf6;
    box-shadow: 0 15px 40px rgba(139, 92, 246, 0.3);
  }

  svg {
    margin-bottom: 1rem;
    color: ${props => props.$selected ? '#ffffff' : '#8b5cf6'};
  }

  h4 {
    font-size: 1.1rem;
    font-weight: 700;
    margin-bottom: 0.5rem;
  }

  p {
    font-size: 0.95rem;
    opacity: 0.9;
  }
`;

const QuickActions = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;
  margin: 3rem auto;
  max-width: 1200px;
  ${css`animation: ${fadeInUp} 1s ease-out 0.4s both;`}
`;

const QuickActionButton = styled.button`
  padding: 1.5rem;
  background: ${props => props.$gradient};
  color: white;
  border: none;
  border-radius: 1rem;
  font-weight: 700;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.15);
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 15px 40px rgba(0, 0, 0, 0.25);
  }

  svg {
    flex-shrink: 0;
  }
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2rem;
  margin: 4rem auto;
  max-width: 1200px;
  ${css`animation: ${fadeInUp} 1s ease-out 0.5s both;`}
`;

const StatCard = styled.div`
  background: ${props => props.$darkMode 
    ? 'rgba(30, 27, 75, 0.5)'
    : 'rgba(255, 255, 255, 0.9)'
  };
  backdrop-filter: blur(20px);
  border-radius: 1.5rem;
  padding: 2.5rem;
  border: 2px solid ${props => props.$borderColor};
  transition: all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.08);
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.1), transparent);
    transition: left 0.5s ease;
  }

  &:hover {
    border-color: ${props => props.$hoverBorderColor};
    transform: translateY(-12px) scale(1.02);
    box-shadow: 0 20px 50px rgba(0, 0, 0, 0.15);
  }

  &:hover::before {
    left: 100%;
  }
`;

const StatContent = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
`;

const StatIconWrapper = styled.div`
  width: 5rem;
  height: 5rem;
  background: ${props => props.$bgGradient};
  border-radius: 1.25rem;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1.5rem;
  box-shadow: 0 10px 30px ${props => props.$shadowColor};
  transition: transform 0.3s ease;

  ${StatCard}:hover & {
    transform: scale(1.15) rotate(5deg);
  }
`;

const StatNumber = styled.h3`
  font-size: 3rem;
  font-weight: 900;
  background: ${props => props.$gradient};
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: 0.5rem;
`;

const StatLabel = styled.p`
  font-size: 1.1rem;
  color: ${props => props.$darkMode ? '#9ca3af' : '#6b7280'};
  font-weight: 600;
`;

const ContactCardsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin: 4rem auto;
  max-width: 1200px;
  ${css`animation: ${fadeInUp} 1s ease-out 0.6s both;`}
`;

const ContactCard = styled.div`
  background: ${props => props.$darkMode 
    ? 'rgba(30, 27, 75, 0.5)'
    : 'rgba(255, 255, 255, 0.9)'
  };
  backdrop-filter: blur(20px);
  padding: 2.5rem;
  border-radius: 2rem;
  border: 2px solid ${props => props.$borderColor};
  transition: all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.08);
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.1), transparent);
    transition: left 0.5s ease;
  }

  &:hover {
    border-color: ${props => props.$hoverBorderColor};
    transform: translateY(-15px) scale(1.02);
    box-shadow: 0 25px 60px rgba(0, 0, 0, 0.15);
  }

  &:hover::before {
    left: 100%;
  }
`;

const ContactIconWrapper = styled.div`
  width: 5rem;
  height: 5rem;
  background: ${props => props.$gradient};
  border-radius: 1.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1.5rem;
  box-shadow: 0 15px 40px ${props => props.$shadowColor};
  transition: transform 0.3s ease;

  ${ContactCard}:hover & {
    transform: scale(1.2) rotate(10deg);
  }
`;

const ContactTitle = styled.h3`
  font-size: 1.5rem;
  font-weight: 800;
  color: ${props => props.$darkMode ? '#ffffff' : '#1f2937'};
  text-align: center;
  margin-bottom: 0.75rem;
`;

const ContactInfo = styled.p`
  color: ${props => props.$color};
  text-align: center;
  font-size: 1.1rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
  word-break: break-word;
`;

const ContactSubtext = styled.p`
  color: ${props => props.$darkMode ? '#9ca3af' : '#6b7280'};
  font-size: 0.95rem;
  text-align: center;
`;

const FAQSection = styled.div`
  margin: 4rem auto;
  max-width: 900px;
  ${css`animation: ${fadeInUp} 1s ease-out 0.7s both;`}
`;

const FAQTitle = styled.h2`
  font-size: 2.5rem;
  font-weight: 900;
  color: ${props => props.$darkMode ? '#ffffff' : '#0f172a'};
  text-align: center;
  margin-bottom: 2rem;
`;

const FAQItem = styled.details`
  background: ${props => props.$darkMode 
    ? 'rgba(30, 27, 75, 0.5)' 
    : 'rgba(255, 255, 255, 0.9)'};
  padding: 1.5rem;
  border-radius: 1rem;
  margin-bottom: 1rem;
  border: 2px solid rgba(139, 92, 246, 0.2);
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    border-color: rgba(139, 92, 246, 0.5);
    transform: translateX(5px);
  }

  summary {
    font-weight: 700;
    font-size: 1.1rem;
    color: ${props => props.$darkMode ? '#ffffff' : '#0f172a'};
    list-style: none;
    display: flex;
    align-items: center;
    justify-content: space-between;

    &::-webkit-details-marker {
      display: none;
    }

    &::after {
      content: '+';
      font-size: 1.5rem;
      color: #8b5cf6;
      transition: transform 0.3s ease;
    }
  }

  &[open] summary::after {
    transform: rotate(45deg);
  }

  p {
    margin-top: 1rem;
    color: ${props => props.$darkMode ? '#d1d5db' : '#64748b'};
    line-height: 1.6;
  }
`;

const FormContainer = styled.div`
  max-width: 900px;
  margin: 4rem auto 0;
  ${css`animation: ${fadeInUp} 1s ease-out 0.8s both;`}
`;

const FormCard = styled.div`
  background: ${props => props.$darkMode 
    ? 'rgba(30, 27, 75, 0.5)'
    : 'rgba(255, 255, 255, 0.95)'
  };
  backdrop-filter: blur(20px);
  border-radius: 2.5rem;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.15);
  overflow: hidden;
  border: 2px solid ${props => props.$darkMode 
    ? 'rgba(139, 92, 246, 0.3)'
    : 'rgba(255, 255, 255, 0.8)'
  };
`;

const FormHeader = styled.div`
  background: linear-gradient(135deg, #2563eb 0%, #7c3aed 100%);
  background-size: 200% 200%;
  ${css`animation: ${gradientShift} 8s ease infinite;`}
  padding: 3rem 2.5rem;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: -50%;
    right: -20%;
    width: 300px;
    height: 300px;
    background: rgba(255, 255, 255, 0.1);
    border-radius: 50%;
    ${css`animation: ${float} 6s ease-in-out infinite;`}
  }
`;

const FormHeaderTitle = styled.h2`
  font-size: 2.5rem;
  font-weight: 900;
  color: #ffffff;
  margin-bottom: 1rem;
  position: relative;
  z-index: 1;

  @media (max-width: 768px) {
    font-size: 2rem;
  }
`;

const FormHeaderSubtitle = styled.p`
  color: #e0e7ff;
  font-size: 1.15rem;
  font-weight: 500;
  position: relative;
  z-index: 1;
`;

const FormContent = styled.div`
  padding: 3rem 2.5rem;

  @media (max-width: 768px) {
    padding: 2rem 1.5rem;
  }
`;

const SuccessMessage = styled.div`
  background: ${props => props.$darkMode 
    ? 'linear-gradient(135deg, rgba(34, 197, 94, 0.2), rgba(16, 185, 129, 0.2))'
    : 'linear-gradient(135deg, rgba(34, 197, 94, 0.15), rgba(16, 185, 129, 0.15))'
  };
  border: 2px solid #10b981;
  border-radius: 1.5rem;
  padding: 2rem;
  display: flex;
  align-items: start;
  gap: 1.5rem;
  margin-bottom: 2.5rem;
  ${css`animation: ${fadeInUp} 0.5s ease-out;`}
  box-shadow: 0 8px 32px rgba(16, 185, 129, 0.2);
`;

const ErrorMessageBox = styled.div`
  background: ${props => props.$darkMode 
    ? 'linear-gradient(135deg, rgba(239, 68, 68, 0.2), rgba(220, 38, 38, 0.2))'
    : 'linear-gradient(135deg, rgba(239, 68, 68, 0.15), rgba(220, 38, 38, 0.15))'
  };
  border: 2px solid #ef4444;
  border-radius: 1.5rem;
  padding: 2rem;
  display: flex;
  align-items: start;
  gap: 1.5rem;
  margin-bottom: 2.5rem;
  ${css`animation: ${fadeInUp} 0.5s ease-out;`}
  box-shadow: 0 8px 32px rgba(239, 68, 68, 0.2);
`;

const SuccessIconWrapper = styled.div`
  flex-shrink: 0;
  ${css`animation: ${float} 2s ease-in-out infinite;`}
`;

const SuccessContent = styled.div`
  flex: 1;
`;

const SuccessTitle = styled.h4`
  font-weight: 800;
  color: #059669;
  font-size: 1.5rem;
  margin-bottom: 0.5rem;
`;

const ErrorTitle = styled.h4`
  font-weight: 800;
  color: #dc2626;
  font-size: 1.5rem;
  margin-bottom: 0.5rem;
`;

const SuccessText = styled.p`
  color: #047857;
  font-size: 1.05rem;
  line-height: 1.6;
`;

const ErrorText = styled.p`
  color: #b91c1c;
  font-size: 1.05rem;
  line-height: 1.6;
`;

const FormGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
  margin-bottom: 2rem;

  @media (min-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
`;

const Label = styled.label`
  font-size: 0.95rem;
  font-weight: 800;
  color: ${props => props.$darkMode ? '#d1d5db' : '#374151'};
  margin-bottom: 1rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
`;

const Input = styled.input`
  width: 100%;
  padding: 1.25rem 1.5rem;
  background: ${props => 
    props.$hasError 
      ? 'rgba(254, 226, 226, 0.5)' 
      : props.$darkMode 
        ? 'rgba(51, 65, 85, 0.5)' 
        : '#f9fafb'
  };
  border: 2px solid ${props => 
    props.$hasError 
      ? '#ef4444' 
      : props.$darkMode 
        ? 'rgba(139, 92, 246, 0.2)' 
        : '#e5e7eb'
  };
  border-radius: 1rem;
  color: ${props => props.$darkMode ? '#ffffff' : '#1f2937'};
  font-size: 1.05rem;
  transition: all 0.3s ease;

  &::placeholder {
    color: ${props => props.$darkMode ? '#6b7280' : '#9ca3af'};
  }

  &:focus {
    outline: none;
    border-color: ${props => props.$hasError ? '#ef4444' : '#2563eb'};
    background: ${props => props.$darkMode ? 'rgba(51, 65, 85, 0.7)' : 'white'};
    box-shadow: 0 0 0 4px ${props => 
      props.$hasError 
        ? 'rgba(239, 68, 68, 0.1)' 
        : 'rgba(37, 99, 235, 0.1)'
    };
    transform: translateY(-2px);
  }
`;

const Textarea = styled.textarea`
  width: 100%;
  padding: 1.25rem 1.5rem;
  background: ${props => 
    props.$hasError 
      ? 'rgba(254, 226, 226, 0.5)' 
      : props.$darkMode 
        ? 'rgba(51, 65, 85, 0.5)' 
        : '#f9fafb'
  };
  border: 2px solid ${props => 
    props.$hasError 
      ? '#ef4444' 
      : props.$darkMode 
        ? 'rgba(139, 92, 246, 0.2)' 
        : '#e5e7eb'
  };
  border-radius: 1rem;
  color: ${props => props.$darkMode ? '#ffffff' : '#1f2937'};
  font-size: 1.05rem;
  transition: all 0.3s ease;
  resize: vertical;
  min-height: 180px;
  font-family: inherit;

  &::placeholder {
    color: ${props => props.$darkMode ? '#6b7280' : '#9ca3af'};
  }

  &:focus {
    outline: none;
    border-color: ${props => props.$hasError ? '#ef4444' : '#2563eb'};
    background: ${props => props.$darkMode ? 'rgba(51, 65, 85, 0.7)' : 'white'};
    box-shadow: 0 0 0 4px ${props => 
      props.$hasError 
        ? 'rgba(239, 68, 68, 0.1)' 
        : 'rgba(37, 99, 235, 0.1)'
    };
    transform: translateY(-2px);
  }
`;

const ErrorMessage = styled.p`
  color: #ef4444;
  font-size: 0.95rem;
  margin-top: 0.75rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-weight: 600;
`;

const CharacterCount = styled.p`
  font-size: 0.85rem;
  color: ${props => props.$darkMode ? '#9ca3af' : '#6b7280'};
  text-align: right;
  margin-top: 0.5rem;
`;

const SubmitButton = styled.button`
  width: 100%;
  background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%);
  background-size: 200% 200%;
  color: #ffffff;
  font-weight: 900;
  padding: 1.5rem 2rem;
  border-radius: 1rem;
  border: none;
  font-size: 1.25rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  transition: all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55);
  box-shadow: 0 10px 40px rgba(37, 99, 235, 0.4);
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    width: 0;
    height: 0;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.3);
    transform: translate(-50%, -50%);
    transition: width 0.6s ease, height 0.6s ease;
  }

  &:hover:not(:disabled) {
    transform: translateY(-5px) scale(1.02);
    box-shadow: 0 20px 60px rgba(37, 99, 235, 0.5);
    ${css`animation: ${gradientShift} 3s ease infinite;`}
  }

  &:hover:not(:disabled)::before {
    width: 400px;
    height: 400px;
  }

  &:active:not(:disabled) {
    transform: translateY(-2px) scale(1);
  }

  &:disabled {
    opacity: 0.7;
    cursor: not-allowed;
  }

  svg {
    position: relative;
    z-index: 1;
  }
`;

const Spinner = styled.div`
  width: 1.75rem;
  height: 1.75rem;
  border: 3px solid #ffffff;
  border-top-color: transparent;
  border-radius: 50%;
  ${css`animation: ${spin} 1s linear infinite;`}
`;

const PrivacyNotice = styled.p`
  font-size: 0.9rem;
  color: ${props => props.$darkMode ? '#9ca3af' : '#6b7280'};
  text-align: center;
  margin-top: 1.5rem;
  line-height: 1.6;
  
  a {
    color: #8b5cf6;
    text-decoration: underline;
    
    &:hover {
      color: #7c3aed;
    }
  }
`;

const SocialSection = styled.div`
  margin: 6rem auto 3rem;
  text-align: center;
  max-width: 900px;
  ${css`animation: ${fadeInUp} 1s ease-out 0.9s both;`}
`;

const SocialTitle = styled.h3`
  font-size: 2.5rem;
  font-weight: 900;
  color: ${props => props.$darkMode ? '#ffffff' : '#1f2937'};
  margin-bottom: 1rem;
`;

const SocialSubtitle = styled.p`
  color: ${props => props.$darkMode ? '#9ca3af' : '#6b7280'};
  font-size: 1.25rem;
  margin-bottom: 2.5rem;
  font-weight: 500;
`;

const SocialButtons = styled.div`
  display: flex;
  justify-content: center;
  gap: 2rem;
  flex-wrap: wrap;
`;

const SocialButton = styled.button`
  width: 5rem;
  height: 5rem;
  background: ${props => props.$gradient};
  background-size: 200% 200%;
  color: #ffffff;
  border-radius: 1.5rem;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55);
  box-shadow: 0 8px 32px ${props => props.$shadowColor};
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    width: 0;
    height: 0;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.3);
    transform: translate(-50%, -50%);
    transition: width 0.6s ease, height 0.6s ease;
  }

  &:hover {
    transform: scale(1.2) ${props => props.$rotation};
    box-shadow: 0 15px 50px ${props => props.$shadowColor};
    ${css`animation: ${gradientShift} 3s ease infinite;`}
  }

  &:hover::before {
    width: 200px;
    height: 200px;
  }

  svg {
    position: relative;
    z-index: 1;
  }
`;

const TestimonialSection = styled.div`
  margin: 5rem auto;
  max-width: 1200px;
  ${css`animation: ${fadeInUp} 1s ease-out 1s both;`}
`;

const TestimonialTitle = styled.h3`
  font-size: 2.5rem;
  font-weight: 900;
  color: ${props => props.$darkMode ? '#ffffff' : '#0f172a'};
  text-align: center;
  margin-bottom: 3rem;
`;

const TestimonialGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 2rem;
`;

const TestimonialCard = styled.div`
  background: ${props => props.$darkMode 
    ? 'rgba(30, 27, 75, 0.5)' 
    : 'rgba(255, 255, 255, 0.9)'};
  padding: 2rem;
  border-radius: 1.5rem;
  border: 2px solid rgba(139, 92, 246, 0.2);
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-8px);
    border-color: rgba(139, 92, 246, 0.5);
    box-shadow: 0 15px 40px rgba(0, 0, 0, 0.15);
  }

  p {
    color: ${props => props.$darkMode ? '#d1d5db' : '#64748b'};
    font-size: 1rem;
    line-height: 1.7;
    margin-bottom: 1.5rem;
    font-style: italic;
  }

  strong {
    color: ${props => props.$darkMode ? '#a78bfa' : '#7c3aed'};
    font-weight: 700;
    display: block;
  }

  small {
    color: ${props => props.$darkMode ? '#9ca3af' : '#6b7280'};
  }
`;

const translations = {
  en: {
    badge: "Let's Connect & Create Your Future",
    title: "Get In Touch",
    subtitle: "Confused about your career after +2? Have questions about UG courses, colleges, or your 10-year roadmap? We're here to guide you!",
    audienceTitle: "I am a...",
    urgency: "⏰ Admissions Season Alert!",
    urgencyText: "Don't miss UG application deadlines. Get your personalized career roadmap today!",
    quickAction1: "📚 Book Free Career Counseling",
    quickAction2: "🎯 Take Free Career Assessment",
    quickAction3: "📞 Schedule Expert Call",
    stats1: "Students Guided",
    stats2: "Career Clarity Rate",
    stats3: "Partner Institutions",
    faqTitle: "Quick Questions?",
    formTitle: "Send Your Message",
    formSubtitle: "Let's start designing your future together",
    yourName: "Your Name *",
    yourEmail: "Your Email *",
    subject: "Subject *",
    message: "Your Message *",
    iAm: "I am a *",
    helpWith: "What do you need help with? *",
    submit: "Launch Message",
    submitting: "Sending Magic...",
    successTitle: "Success! Message Delivered 🚀",
    successText: "We've received your message and will respond within 24 hours. Get ready for greatness!",
    errorTitle: "Oops! Something went wrong",
    errorText: "Please try again or contact us directly via WhatsApp or email.",
    privacy: "🔒 Your data is safe with us. We follow strict privacy guidelines.",
    socialTitle: "Connect With Us",
    socialSubtitle: "Follow our journey and stay updated with the latest",
    testimonialTitle: "Success Stories"
  },
  ml: {
    badge: "നമുക്ക് ബന്ധപ്പെടാം",
    title: "ബന്ധപ്പെടുക",
    subtitle: "+2 കഴിഞ്ഞ് എന്തു ചെയ്യണമെന്ന് ആശയക്കുഴപ്പമുണ്ടോ? യുജി കോഴ്‌സുകൾ, കോളേജുകൾ, അല്ലെങ്കിൽ നിങ്ങളുടെ 10 വർഷത്തെ റോഡ്മാപ്പ് എന്നിവയെക്കുറിച്ച് ചോദ്യങ്ങളുണ്ടോ? ഞങ്ങൾ സഹായിക്കാൻ ഇവിടെയുണ്ട്!",
    audienceTitle: "ഞാനാണ്...",
    urgency: "⏰ പ്രവേശന സീസൺ മുന്നറിയിപ്പ്!",
    urgencyText: "യുജി അപേക്ഷാ സമയപരിധി നഷ്‌ടമാക്കരുത്. ഇന്നുതന്നെ നിങ്ങളുടെ കരിയർ റോഡ്മാപ്പ് നേടൂ!",
    quickAction1: "📚 സൗജന്യ കരിയർ കൗൺസലിംഗ് ബുക്ക് ചെയ്യുക",
    quickAction2: "🎯 സൗജന്യ കരിയർ വിലയിരുത്തൽ എടുക്കുക",
    quickAction3: "📞 വിദഗ്ധ കോൾ ഷെഡ്യൂൾ ചെയ്യുക",
    stats1: "വിദ്യാർത്ഥികളെ നയിച്ചു",
    stats2: "കരിയർ വ്യക്തത നിരക്ക്",
    stats3: "പങ്കാളി സ്ഥാപനങ്ങൾ",
    faqTitle: "പെട്ടെന്നുള്ള ചോദ്യങ്ങൾ?",
    formTitle: "നിങ്ങളുടെ സന്ദേശം അയക്കുക",
    formSubtitle: "നമുക്ക് ഒരുമിച്ച് നിങ്ങളുടെ ഭാവി രൂപകൽപ്പന ചെയ്യാം",
    yourName: "നിങ്ങളുടെ പേര് *",
    yourEmail: "നിങ്ങളുടെ ഇമെയിൽ *",
    subject: "വിഷയം *",
    message: "നിങ്ങളുടെ സന്ദേശം *",
    iAm: "ഞാനാണ് *",
    helpWith: "നിങ്ങൾക്ക് എന്തിൽ സഹായം വേണം? *",
    submit: "സന്ദേശം അയക്കുക",
    submitting: "അയയ്ക്കുന്നു...",
    successTitle: "വിജയം! സന്ദേശം എത്തിച്ചു 🚀",
    successText: "ഞങ്ങൾക്ക് നിങ്ങളുടെ സന്ദേശം ലഭിച്ചു, 24 മണിക്കൂറിനുള്ളിൽ മറുപടി നൽകും!",
    errorTitle: "ക്ഷമിക്കണം! എന്തോ തെറ്റ് സംഭവിച്ചു",
    errorText: "ദയവായി വീണ്ടും ശ്രമിക്കുക അല്ലെങ്കിൽ WhatsApp വഴി ഞങ്ങളെ നേരിട്ട് ബന്ധപ്പെടുക.",
    privacy: "🔒 നിങ്ങളുടെ ഡാറ്റ ഞങ്ങളുടെ പക്കൽ സുരക്ഷിതമാണ്.",
    socialTitle: "ഞങ്ങളുമായി ബന്ധപ്പെടുക",
    socialSubtitle: "ഞങ്ങളുടെ യാത്ര പിന്തുടരുക",
    testimonialTitle: "വിജയഗാഥകൾ"
  }
};

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    audience: '',
    inquiryType: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [settings, setSettings] = useState({
    darkMode: true,
    notifications: true,
    emailNotifications: false,
    soundEffects: true,
    autoSave: true,
    language: 'en'
  });
  const [selectedAudience, setSelectedAudience] = useState('');
  const [lastSubmitTime, setLastSubmitTime] = useState(0);
  useEffect(() => {
    const savedSettings = localStorage.getItem('decoContactSettings');
    if (savedSettings) {
      try {
        setSettings(JSON.parse(savedSettings));
      } catch (e) {
        console.error('Failed to parse settings');
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('decoContactSettings', JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && settingsOpen) {
        setSettingsOpen(false);
      }
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [settingsOpen]);

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    
    if (!formData.subject.trim()) {
      newErrors.subject = 'Subject is required';
    }
    
    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters';
    }

    if (!formData.audience) {
      newErrors.audience = 'Please select who you are';
    }

    if (!formData.inquiryType) {
      newErrors.inquiryType = 'Please select what you need help with';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  }, [errors]);

  const handleSubmit = async () => {
    if (!validateForm()) {
      return;
    }

    const now = Date.now();
    const SUBMIT_COOLDOWN = 10000; 
    if (now - lastSubmitTime < SUBMIT_COOLDOWN) {
      setSubmitStatus('error');
      setTimeout(() => setSubmitStatus(null), 3000);
      return;
    }
    
    setIsSubmitting(true);
    setLastSubmitTime(now);
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
        setIsSubmitting(false);
        setSubmitStatus('success');
        setFormData({
          name: '',
          email: '',
          subject: '',
          message: '',
          audience: '',
          inquiryType: ''
        });
        setSelectedAudience('');
        
        setTimeout(() => {
          setSubmitStatus(null);
        }, 5000);
      // }
    } catch (error) {
      setIsSubmitting(false);
      setSubmitStatus('error');
      console.error('Submission error:', error);
      
      setTimeout(() => {
        setSubmitStatus(null);
      }, 5000);
    }
  };

  const toggleSettings = () => setSettingsOpen(!settingsOpen);
  
  const handleSettingChange = (key, value) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const handleAudienceSelect = (audienceType) => {
    setSelectedAudience(audienceType);
    setFormData(prev => ({ ...prev, audience: audienceType }));
    if (errors.audience) {
      setErrors(prev => ({ ...prev, audience: '' }));
    }
  };

  const isDarkMode = settings.darkMode;
  const t = translations[settings.language] || translations.en;

  const settingsConfig = useMemo(() => [
    { icon: isDarkMode ? FiSun : FiMoon, key: 'darkMode', label: 'Dark Mode', desc: 'Toggle theme' },
    { icon: FiBell, key: 'notifications', label: 'Notifications', desc: 'App notifications' },
    { icon: FiGlobe, key: 'emailNotifications', label: 'Email Updates', desc: 'Get updates via email' },
    { icon: settings.soundEffects ? FiVolume2 : FiVolumeX, key: 'soundEffects', label: 'Sound Effects', desc: 'Enable sounds' },
    { icon: FiSave, key: 'autoSave', label: 'Auto Save', desc: 'Save automatically' }
  ], [isDarkMode, settings.soundEffects]);

  return (
    <>
      <GlobalStyle />
      <Container $darkMode={isDarkMode}>
        <BackgroundBlob $darkMode={isDarkMode} />
        <BackgroundBlob $darkMode={isDarkMode} />
        <BackgroundBlob $darkMode={isDarkMode} />

        <SettingsButton onClick={toggleSettings} $darkMode={isDarkMode} aria-label="Open settings">
          <FiSettings size={24} />
        </SettingsButton>

        <ChatWidget 
          onClick={() => window.open('https://wa.me/91919656443092?text=Hi%20Deco!%20I%20need%20career%20guidance', '_blank', 'noopener,noreferrer')}
          $darkMode={isDarkMode}
          aria-label="Chat on WhatsApp"
        >
          <FiMessageCircle size={28} />
        </ChatWidget>

        <SettingsPanel 
          $isOpen={settingsOpen} 
          $darkMode={isDarkMode}
          role="dialog"
          aria-label="Settings"
          aria-hidden={!settingsOpen}
        >
          <SettingsHeader $darkMode={isDarkMode}>
            <SettingsTitle $darkMode={isDarkMode}>
              <FiSettings />
              Settings
            </SettingsTitle>
            <CloseButton onClick={toggleSettings} $darkMode={isDarkMode} aria-label="Close settings">
              <FiX />
            </CloseButton>
          </SettingsHeader>

          <div>
            {settingsConfig.map((setting) => (
              <SettingItem key={setting.key} $darkMode={isDarkMode}>
                <SettingInfo>
                  <setting.icon />
                  <SettingText>
                    <SettingName $darkMode={isDarkMode}>{setting.label}</SettingName>
                    <SettingDescription $darkMode={isDarkMode}>{setting.desc}</SettingDescription>
                  </SettingText>
                </SettingInfo>
                <Toggle
                  $checked={settings[setting.key]}
                  $darkMode={isDarkMode}
                  onClick={() => handleSettingChange(setting.key, !settings[setting.key])}
                  role="switch"
                  aria-checked={settings[setting.key]}
                />
              </SettingItem>
            ))}

            <SelectWrapper $darkMode={isDarkMode}>
              <SelectLabel $darkMode={isDarkMode}>
                <FiGlobe />
                <span>Language</span>
              </SelectLabel>
              <Select
                value={settings.language}
                onChange={(e) => handleSettingChange('language', e.target.value)}
                $darkMode={isDarkMode}
                aria-label="Select language"
              >
                <option value="en">English</option>
                <option value="ml">മലയാളം (Malayalam)</option>
                <option value="hi">हिन्दी (Hindi)</option>
                <option value="ta">தமிழ் (Tamil)</option>
                <option value="te">తెలుగు (Telugu)</option>
                <option value="kn">ಕನ್ನಡ (Kannada)</option>
              </Select>
            </SelectWrapper>
          </div>
        </SettingsPanel>

        <ContentWrapper>
          <Header>
            <Badge $darkMode={isDarkMode}>
              <FiZap />
              {t.badge}
            </Badge>
            <Title $darkMode={isDarkMode}>
              {t.title.split(' ')[0]} <span>{t.title.split(' ').slice(1).join(' ')}</span>
            </Title>
            <Subtitle $darkMode={isDarkMode}>
              {t.subtitle}
            </Subtitle>
          </Header>

          <UrgencyBanner>
            <strong>{t.urgency}</strong>
            <p>{t.urgencyText}</p>
          </UrgencyBanner>

          <AudienceSelector>
            <AudienceCard 
              $selected={selectedAudience === 'student'} 
              onClick={() => handleAudienceSelect('student')}
              $darkMode={isDarkMode}
              aria-label="I'm a student"
            >
              <FiUser size={36} />
              <h4>I'm a Student</h4>
              <p>Looking for career guidance</p>
            </AudienceCard>
            
            <AudienceCard 
              $selected={selectedAudience === 'parent'} 
              onClick={() => handleAudienceSelect('parent')}
              $darkMode={isDarkMode}
              aria-label="I'm a parent"
            >
              <FiHeart size={36} />
              <h4>I'm a Parent</h4>
              <p>Seeking guidance for my child</p>
            </AudienceCard>
            
            <AudienceCard 
              $selected={selectedAudience === 'school'} 
              onClick={() => handleAudienceSelect('school')}
              $darkMode={isDarkMode}
              aria-label="I'm from a school/institute"
            >
              <FiSettings size={36} />
              <h4>I'm from a School/Institute</h4>
              <p>Interested in partnerships</p>
            </AudienceCard>
          </AudienceSelector>

          <QuickActions>
            <QuickActionButton 
              $gradient="linear-gradient(135deg, #8b5cf6, #ec4899)"
              onClick={() => window.open('https://wa.me/91919656443092?text=I%20want%20to%20book%20a%20free%20career%20counseling%20session', '_blank', 'noopener,noreferrer')}
            >
              <FiBookOpen size={24} />
              {t.quickAction1}
            </QuickActionButton>
            <QuickActionButton 
              $gradient="linear-gradient(135deg, #3b82f6, #06b6d4)"
              onClick={() => window.open('https://wa.me/91919656443092?text=I%20want%20to%20take%20a%20free%20career%20assessment%20test', '_blank', 'noopener,noreferrer')}
            >
              <FiTarget size={24} />
              {t.quickAction2}
            </QuickActionButton>
            <QuickActionButton 
              $gradient="linear-gradient(135deg, #10b981, #059669)"
              onClick={() => window.open('https://wa.me/919656443092?text=I%20want%20to%20schedule%20a%20call%20with%20an%20expert', '_blank', 'noopener,noreferrer')}
            >
              <FiCalendar size={24} />
              {t.quickAction3}
            </QuickActionButton>
          </QuickActions>

          <StatsGrid>
            <StatCard 
              $darkMode={isDarkMode}
              $borderColor="rgba(168, 85, 247, 0.2)"
              $hoverBorderColor="rgba(168, 85, 247, 0.6)"
            >
              <StatContent>
                <StatIconWrapper 
                  $bgGradient="linear-gradient(135deg, #a855f7, #ec4899)"
                  $shadowColor="rgba(168, 85, 247, 0.3)"
                >
                  <FiUsers size={36} color="#ffffff" />
                </StatIconWrapper>
                <StatNumber $gradient="linear-gradient(135deg, #a855f7, #ec4899)">5,000+</StatNumber>
                <StatLabel $darkMode={isDarkMode}>{t.stats1}</StatLabel>
              </StatContent>
            </StatCard>

            <StatCard 
              $darkMode={isDarkMode}
              $borderColor="rgba(59, 130, 246, 0.2)"
              $hoverBorderColor="rgba(59, 130, 246, 0.6)"
            >
              <StatContent>
                <StatIconWrapper 
                  $bgGradient="linear-gradient(135deg, #3b82f6, #06b6d4)"
                  $shadowColor="rgba(59, 130, 246, 0.3)"
                >
                  <FiTrendingUp size={36} color="#ffffff" />
                </StatIconWrapper>
                <StatNumber $gradient="linear-gradient(135deg, #3b82f6, #06b6d4)">92%</StatNumber>
                <StatLabel $darkMode={isDarkMode}>{t.stats2}</StatLabel>
              </StatContent>
            </StatCard>

            <StatCard 
              $darkMode={isDarkMode}
              $borderColor="rgba(251, 191, 36, 0.2)"
              $hoverBorderColor="rgba(251, 191, 36, 0.6)"
            >
              <StatContent>
                <StatIconWrapper 
                  $bgGradient="linear-gradient(135deg, #fbbf24, #f59e0b)"
                  $shadowColor="rgba(251, 191, 36, 0.3)"
                >
                  <FiAward size={36} color="#ffffff" />
                </StatIconWrapper>
                <StatNumber $gradient="linear-gradient(135deg, #fbbf24, #f59e0b)">50+</StatNumber>
                <StatLabel $darkMode={isDarkMode}>{t.stats3}</StatLabel>
              </StatContent>
            </StatCard>
          </StatsGrid>

          <ContactCardsGrid>
            <ContactCard 
              $darkMode={isDarkMode}
              $borderColor="rgba(168, 85, 247, 0.25)"
              $hoverBorderColor="#a855f7"
            >
              <ContactIconWrapper 
                $gradient="linear-gradient(135deg, #a855f7, #ec4899)"
                $shadowColor="rgba(168, 85, 247, 0.4)"
              >
                <FiMail size={48} color="#ffffff" />
              </ContactIconWrapper>
              <ContactTitle $darkMode={isDarkMode}>Email</ContactTitle>
              <ContactInfo $color="#7c3aed">choicestartup.official@gmail.com</ContactInfo>
              <ContactSubtext $darkMode={isDarkMode}>Lightning-fast responses within 24 hours</ContactSubtext>
            </ContactCard>

            <ContactCard 
              $darkMode={isDarkMode}
              $borderColor="rgba(37, 211, 102, 0.25)"
              $hoverBorderColor="#25D366"
            >
              <ContactIconWrapper 
                $gradient="linear-gradient(135deg, #25D366, #128C7E)"
                $shadowColor="rgba(37, 211, 102, 0.4)"
              >
                <FiMessageCircle size={48} color="#ffffff" />
              </ContactIconWrapper>
              <ContactTitle $darkMode={isDarkMode}>WhatsApp</ContactTitle>
              <ContactInfo $color="#25D366">+91 919656916739</ContactInfo>
              <ContactSubtext $darkMode={isDarkMode}>Quick replies, career tips & updates</ContactSubtext>
            </ContactCard>

            <ContactCard 
              $darkMode={isDarkMode}
              $borderColor="rgba(59, 130, 246, 0.25)"
              $hoverBorderColor="#3b82f6"
            >
              <ContactIconWrapper 
                $gradient="linear-gradient(135deg, #3b82f6, #06b6d4)"
                $shadowColor="rgba(59, 130, 246, 0.4)"
              >
                <FiPhone size={48} color="#ffffff" />
              </ContactIconWrapper>
              <ContactTitle $darkMode={isDarkMode}>Phone</ContactTitle>
              <ContactInfo $color="#2563eb">+91 9656443092</ContactInfo>
              <ContactSubtext $darkMode={isDarkMode}>Mon-Fri, 9AM-6PM IST</ContactSubtext>
            </ContactCard>

            <ContactCard 
              $darkMode={isDarkMode}
              $borderColor="rgba(236, 72, 153, 0.25)"
              $hoverBorderColor="#ec4899"
            >
              <ContactIconWrapper 
                $gradient="linear-gradient(135deg, #ec4899, #f43f5e)"
                $shadowColor="rgba(236, 72, 153, 0.4)"
              >
                <FiMapPin size={48} color="#ffffff" />
              </ContactIconWrapper>
              <ContactTitle $darkMode={isDarkMode}>Location</ContactTitle>
              <ContactInfo $color="#db2777">Kallara, Trivandrum</ContactInfo>
              <ContactSubtext $darkMode={isDarkMode}>Kerala, India</ContactSubtext>
            </ContactCard>
          </ContactCardsGrid>

          <FAQSection>
            <FAQTitle $darkMode={isDarkMode}>{t.faqTitle}</FAQTitle>
            <FAQItem $darkMode={isDarkMode}>
              <summary>How much does CHOICE cost?</summary>
              <p>Basic career roadmap is FREE! Premium features with AI-powered guidance start at ₹499/month. We also offer annual plans with discounts.</p>
            </FAQItem>
            <FAQItem $darkMode={isDarkMode}>
              <summary>Can I get a demo before subscribing?</summary>
              <p>Absolutely! Book a free 30-minute demo session with our career experts. We'll walk you through the platform and answer all your questions.</p>
            </FAQItem>
            <FAQItem $darkMode={isDarkMode}>
              <summary>Do you offer school partnerships?</summary>
              <p>Yes! We provide bulk licensing and integration options for schools and career counseling centers. Contact us for special institutional pricing.</p>
            </FAQItem>
            <FAQItem $darkMode={isDarkMode}>
              <summary>How accurate are your career predictions?</summary>
              <p>Our AI analyzes industry trends, job market data, and your unique profile to provide 92% accurate career guidance. We update our database monthly.</p>
            </FAQItem>
            <FAQItem $darkMode={isDarkMode}>
              <summary>What if I'm still in 11th grade?</summary>
              <p>Perfect timing! Start exploring early. We offer pre-assessment tools to help you choose the right stream and subjects for your career goals.</p>
            </FAQItem>
          </FAQSection>

          <FormContainer>
            <FormCard $darkMode={isDarkMode}>
              <FormHeader>
                <FormHeaderTitle>{t.formTitle}</FormHeaderTitle>
                <FormHeaderSubtitle>{t.formSubtitle}</FormHeaderSubtitle>
              </FormHeader>

              <FormContent>
                {submitStatus === 'success' && (
                  <SuccessMessage $darkMode={isDarkMode}>
                    <SuccessIconWrapper>
                      <FiCheckCircle size={40} color="#10b981" />
                    </SuccessIconWrapper>
                    <SuccessContent>
                      <SuccessTitle>{t.successTitle}</SuccessTitle>
                      <SuccessText>{t.successText}</SuccessText>
                    </SuccessContent>
                  </SuccessMessage>
                )}

                {submitStatus === 'error' && (
                  <ErrorMessageBox $darkMode={isDarkMode}>
                    <SuccessIconWrapper>
                      <FiAlertCircle size={40} color="#ef4444" />
                    </SuccessIconWrapper>
                    <SuccessContent>
                      <ErrorTitle>{t.errorTitle}</ErrorTitle>
                      <ErrorText>{t.errorText}</ErrorText>
                    </SuccessContent>
                  </ErrorMessageBox>
                )}

                <FormGrid>
                  <FormGroup>
                    <Label htmlFor="name" $darkMode={isDarkMode}>{t.yourName}</Label>
                    <Input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      $hasError={errors.name}
                      $darkMode={isDarkMode}
                      aria-required="true"
                      aria-invalid={!!errors.name}
                    />
                    {errors.name && (
                      <ErrorMessage>
                        <FiAlertCircle size={18} />
                        {errors.name}
                      </ErrorMessage>
                    )}
                  </FormGroup>

                  <FormGroup>
                    <Label htmlFor="email" $darkMode={isDarkMode}>{t.yourEmail}</Label>
                    <Input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      $hasError={errors.email}
                      $darkMode={isDarkMode}
                      aria-required="true"
                      aria-invalid={!!errors.email}
                    />
                    {errors.email && (
                      <ErrorMessage>
                        <FiAlertCircle size={18} />
                        {errors.email}
                      </ErrorMessage>
                    )}
                  </FormGroup>
                </FormGrid>

                <FormGrid>
                  <FormGroup>
                    <Label htmlFor="audience" $darkMode={isDarkMode}>{t.iAm}</Label>
                    <Select
                      id="audience"
                      name="audience"
                      value={formData.audience}
                      onChange={handleChange}
                      $hasError={errors.audience}
                      $darkMode={isDarkMode}
                      aria-required="true"
                    >
                      <option value="">Select...</option>
                      <option value="student">Student (Completed +2)</option>
                      <option value="parent">Parent</option>
                      <option value="school">School/College Representative</option>
                      <option value="counselor">Career Counselor</option>
                      <option value="other">Other</option>
                    </Select>
                    {errors.audience && (
                      <ErrorMessage>
                        <FiAlertCircle size={18} />
                        {errors.audience}
                      </ErrorMessage>
                    )}
                  </FormGroup>

                  <FormGroup>
                    <Label htmlFor="inquiryType" $darkMode={isDarkMode}>{t.helpWith}</Label>
                    <Select
                      id="inquiryType"
                      name="inquiryType"
                      value={formData.inquiryType}
                      onChange={handleChange}
                      $darkMode={isDarkMode}
                      aria-required="true"
                    >
                      <option value="">Select...</option>
                      <option value="career-guidance">Career Guidance</option>
                      <option value="platform-demo">Platform Demo</option>
                      <option value="pricing">Pricing & Plans</option>
                      <option value="partnership">School/College Partnership</option>
                      <option value="technical-support">Technical Support</option>
                      <option value="feedback">Feedback/Suggestions</option>
                    </Select>
                    {errors.inquiryType && (
                      <ErrorMessage>
                        <FiAlertCircle size={18} />
                        {errors.inquiryType}
                      </ErrorMessage>
                    )}
                  </FormGroup>
                </FormGrid>

                <FormGroup style={{ marginBottom: '2rem' }}>
                  <Label htmlFor="subject" $darkMode={isDarkMode}>{t.subject}</Label>
                  <Input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="What's on your mind?"
                    $hasError={errors.subject}
                    $darkMode={isDarkMode}
                    aria-required="true"
                  />
                  {errors.subject && (
                    <ErrorMessage>
                      <FiAlertCircle size={18} />
                      {errors.subject}
                    </ErrorMessage>
                  )}
                </FormGroup>

                <FormGroup style={{ marginBottom: '2.5rem' }}>
                  <Label htmlFor="message" $darkMode={isDarkMode}>{t.message}</Label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us your story..."
                    $hasError={errors.message}
                    $darkMode={isDarkMode}
                    aria-required="true"
                  />
                  <CharacterCount $darkMode={isDarkMode}>
                    {formData.message.length} / 1000 characters
                  </CharacterCount>
                  {errors.message && (
                    <ErrorMessage>
                      <FiAlertCircle size={18} />
                      {errors.message}
                    </ErrorMessage>
                  )}
                </FormGroup>

                <SubmitButton
                  type="button"
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  aria-busy={isSubmitting}
                  aria-label={isSubmitting ? "Sending message" : "Send message"}
                >
                  {isSubmitting ? (
                    <>
                      <Spinner />
                      {t.submitting}
                    </>
                  ) : (
                    <>
                      <FiSend size={28} />
                      {t.submit}
                    </>
                  )}
                </SubmitButton>

                <PrivacyNotice $darkMode={isDarkMode}>
                  {t.privacy}
                  <br />
                  <a href="/privacy-policy">Terms of Service</a> | <a href="/terms">Privacy Policy</a>
                </PrivacyNotice>
              </FormContent>
            </FormCard>
          </FormContainer>

          <TestimonialSection>
            <TestimonialTitle $darkMode={isDarkMode}>{t.testimonialTitle}</TestimonialTitle>
            <TestimonialGrid>
              <TestimonialCard $darkMode={isDarkMode}>
                <p>"CHOICE helped me choose Computer Science at CUSAT. Best decision ever! Now I'm placed at Google."</p>
                <strong>- Arjun K</strong>
                <small>BTech CS Graduate, Google Employee</small>
              </TestimonialCard>
              <TestimonialCard $darkMode={isDarkMode}>
                <p>"As a parent, I was confused about my daughter's career. CHOICE's roadmap gave us clarity and confidence!"</p>
                <strong>- Priya Menon</strong>
                <small>Parent, Kochi</small>
              </TestimonialCard>
              <TestimonialCard $darkMode={isDarkMode}>
                <p>"We partnered with CHOICE for our school. Our students now make informed career choices. Highly recommended!"</p>
                <strong>- Dr. Rajeev Kumar</strong>
                <small>Principal, Kerala Public School</small>
              </TestimonialCard>
            </TestimonialGrid>
          </TestimonialSection>

          <SocialSection>
            <SocialTitle $darkMode={isDarkMode}>{t.socialTitle}</SocialTitle>
            <SocialSubtitle $darkMode={isDarkMode}>{t.socialSubtitle}</SocialSubtitle>
            <SocialButtons>
              <SocialButton 
                $gradient="linear-gradient(135deg, #ec4899, #be185d)"
                $shadowColor="rgba(236, 72, 153, 0.4)"
                $rotation="rotate(-8deg)"
                onClick={() => window.open('https://instagram.com/_choice.official_', '_blank', 'noopener,noreferrer')}
                aria-label="Follow us on Instagram"
              >
                <FiInstagram size={36} />
              </SocialButton>
              
              <SocialButton 
                $gradient="linear-gradient(135deg, #25D366, #128C7E)"
                $shadowColor="rgba(37, 211, 102, 0.4)"
                $rotation="rotate(5deg)"
                onClick={() => window.open('https://wa.me/919656443092?text=Hi%20Deco!%20I%20need%20career%20guidance', '_blank', 'noopener,noreferrer')}
                aria-label="Chat on WhatsApp"
              >
                <FiMessageCircle size={36} />
              </SocialButton>
              
              <SocialButton 
                $gradient="linear-gradient(135deg, #0ea5e9, #0284c7)"
                $shadowColor="rgba(14, 165, 233, 0.4)"
                $rotation="rotate(8deg)"
                onClick={() => window.open('mailto:choicestartup.official@gmail.com', '_blank', 'noopener,noreferrer')}
                aria-label="Send us an email"
              >
                <FiMail size={36} />
              </SocialButton>
              
              <SocialButton 
                $gradient="linear-gradient(135deg, #3b82f6, #1d4ed8)"
                $shadowColor="rgba(59, 130, 246, 0.4)"
                $rotation="rotate(-8deg)"
                onClick={() => window.open('tel:+919656443092', '_blank', 'noopener,noreferrer')}
                aria-label="Call us"
              >
                <FiPhone size={36} />
              </SocialButton>
            </SocialButtons>
          </SocialSection>
        </ContentWrapper>
      </Container>
    </>
  );
};

export default Contact;