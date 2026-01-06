import React, { useState } from "react";
import styled, { keyframes, createGlobalStyle } from "styled-components";
import {FiArrowLeft,FiTrendingUp,FiAward,FiBriefcase,FiTarget,FiDollarSign,FiZap,FiFilter,FiSearch,FiStar,FiChevronRight,FiBarChart2,FiBook,FiZapOff} from "react-icons/fi";

const GlobalStyle = createGlobalStyle`
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { font-family: 'Inter', sans-serif; overflow-x: hidden; }
`;

const fadeInUp = keyframes`
  from { opacity: 0; transform: translateY(30px); }
  to { opacity: 1; transform: translateY(0); }
`;

const float = keyframes`
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
`;

const gradientShift = keyframes`
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
`;

const pulse = keyframes`
  0%, 100% { transform: scale(1); opacity: 1; }
  50% { transform: scale(1.05); opacity: 0.8; }
`;

const Container = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%);
  background-size: 200% 200%;
  animation: ${gradientShift} 15s ease infinite;
  color: white;
  position: relative;
  overflow-x: hidden;
`;

const GridPattern = styled.div`
  position: fixed;
  inset: 0;
  background-image: 
    linear-gradient(rgba(139, 92, 246, 0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(139, 92, 246, 0.03) 1px, transparent 1px);
  background-size: 50px 50px;
  pointer-events: none;
  z-index: 0;
`;

const BackgroundBlob = styled.div`
  position: fixed;
  border-radius: 50%;
  filter: blur(100px);
  opacity: 0.15;
  animation: ${float} 8s ease-in-out infinite;
  pointer-events: none;
  
  &:nth-child(2) {
    top: -10%;
    left: 10%;
    width: 500px;
    height: 500px;
    background: #8b5cf6;
  }
  
  &:nth-child(3) {
    top: 40%;
    right: 10%;
    width: 400px;
    height: 400px;
    background: #3b82f6;
    animation-delay: 2s;
  }
  
  &:nth-child(4) {
    bottom: 10%;
    left: 40%;
    width: 450px;
    height: 450px;
    background: #ec4899;
    animation-delay: 4s;
  }
`;

const Content = styled.div`
  position: relative;
  z-index: 10;
  max-width: 1400px;
  margin: 0 auto;
  padding: 2rem;
`;

const Header = styled.div`
  padding: 2rem 0 3rem;
  animation: ${fadeInUp} 0.8s ease-out;
  text-align: center;
`;

const BackButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background: rgba(139, 92, 246, 0.1);
  border: 1px solid rgba(139, 92, 246, 0.3);
  color: #a78bfa;
  padding: 0.75rem 1.5rem;
  border-radius: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
  margin-bottom: 2rem;

  &:hover {
    background: rgba(139, 92, 246, 0.2);
    transform: translateX(-5px);
  }

  svg {
    transition: transform 0.3s;
  }

  &:hover svg {
    transform: translateX(-3px);
  }
`;

const Badge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background: rgba(139, 92, 246, 0.2);
  border: 1px solid rgba(139, 92, 246, 0.3);
  padding: 0.5rem 1.25rem;
  border-radius: 50px;
  font-size: 0.875rem;
  font-weight: 600;
  color: #a78bfa;
  margin-bottom: 1.5rem;
  animation: ${pulse} 2s ease-in-out infinite;

  svg {
    animation: ${float} 2s ease-in-out infinite;
  }
`;

const Title = styled.h1`
  font-size: clamp(2.5rem, 5vw, 4rem);
  font-weight: 900;
  margin-bottom: 1rem;
  background: linear-gradient(135deg, #8b5cf6, #3b82f6);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
`;

const Subtitle = styled.p`
  font-size: 1.25rem;
  color: rgba(255, 255, 255, 0.7);
  max-width: 900px;
  line-height: 1.6;
  margin: 0 auto;
`;

const StatsBar = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.5rem;
  margin: 3rem 0;
  animation: ${fadeInUp} 0.8s ease-out 0.3s both;
`;

const StatCard = styled.div`
  background: rgba(139, 92, 246, 0.1);
  border: 1px solid rgba(139, 92, 246, 0.2);
  border-radius: 16px;
  padding: 1.5rem;
  text-align: center;
  transition: all 0.3s;
  animation: ${fadeInUp} 0.6s ease-out both;
  animation-delay: ${props => props.$delay || '0s'};

  &:hover {
    transform: translateY(-5px);
    background: rgba(139, 92, 246, 0.15);
    box-shadow: 0 10px 40px rgba(139, 92, 246, 0.3);
  }

  svg {
    width: 2rem;
    height: 2rem;
    color: #a78bfa;
    margin-bottom: 0.75rem;
  }
`;

const StatNumber = styled.div`
  font-size: 2.5rem;
  font-weight: 900;
  background: linear-gradient(135deg, #8b5cf6, #3b82f6);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: 0.5rem;
`;

const StatLabel = styled.div`
  font-size: 0.9rem;
  color: rgba(255, 255, 255, 0.7);
  font-weight: 500;
`;

const FilterSection = styled.div`
  background: rgba(255, 255, 255, 0.03);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  padding: 1.5rem;
  margin-bottom: 2rem;
  animation: ${fadeInUp} 0.8s ease-out 0.4s both;
`;

const FilterRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  align-items: center;
`;

const FilterLabel = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: rgba(255, 255, 255, 0.9);
  font-weight: 600;
  font-size: 0.95rem;

  svg {
    color: #8b5cf6;
  }
`;

const StreamButton = styled.button`
  background: ${props => props.$active ? 'linear-gradient(135deg, #8b5cf6, #3b82f6)' : 'rgba(255, 255, 255, 0.05)'};
  color: ${props => props.$active ? 'white' : 'rgba(255, 255, 255, 0.7)'};
  border: 1px solid ${props => props.$active ? 'transparent' : 'rgba(255, 255, 255, 0.1)'};
  padding: 0.6rem 1.25rem;
  border-radius: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
  font-size: 0.9rem;

  &:hover {
    background: ${props => props.$active ? 'linear-gradient(135deg, #7c3aed, #2563eb)' : 'rgba(255, 255, 255, 0.08)'};
    transform: translateY(-2px);
  }
`;

const SearchBox = styled.div`
  position: relative;
  flex: 1;
  min-width: 250px;
  margin-left: auto;

  svg {
    position: absolute;
    left: 1rem;
    top: 50%;
    transform: translateY(-50%);
    color: rgba(255, 255, 255, 0.4);
  }
`;

const SearchInput = styled.input`
  width: 100%;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  color: white;
  padding: 0.75rem 1rem 0.75rem 3rem;
  border-radius: 12px;
  font-size: 0.9rem;
  transition: all 0.3s;

  &:focus {
    outline: none;
    border-color: #8b5cf6;
    background: rgba(255, 255, 255, 0.08);
  }

  &::placeholder {
    color: rgba(255, 255, 255, 0.4);
  }
`;

const TabContainer = styled.div`
  display: flex;
  gap: 0.75rem;
  margin-bottom: 2rem;
  overflow-x: auto;
  padding-bottom: 0.5rem;
  animation: ${fadeInUp} 0.8s ease-out 0.5s both;

  &::-webkit-scrollbar {
    height: 4px;
  }

  &::-webkit-scrollbar-track {
    background: rgba(255, 255, 255, 0.05);
    border-radius: 10px;
  }

  &::-webkit-scrollbar-thumb {
    background: rgba(139, 92, 246, 0.5);
    border-radius: 10px;
  }
`;

const Tab = styled.button`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: ${props => props.$active ? 'linear-gradient(135deg, #8b5cf6, #3b82f6)' : 'rgba(255, 255, 255, 0.05)'};
  color: ${props => props.$active ? 'white' : 'rgba(255, 255, 255, 0.7)'};
  border: 1px solid ${props => props.$active ? 'transparent' : 'rgba(255, 255, 255, 0.1)'};
  padding: 0.75rem 1.5rem;
  border-radius: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
  white-space: nowrap;
  font-size: 0.95rem;

  svg {
    width: 1.25rem;
    height: 1.25rem;
  }

  &:hover {
    background: ${props => props.$active ? 'linear-gradient(135deg, #7c3aed, #2563eb)' : 'rgba(255, 255, 255, 0.08)'};
    transform: translateY(-2px);
  }
`;

const ContentSection = styled.div`
  animation: ${fadeInUp} 0.8s ease-out 0.6s both;
`;

const SectionTitle = styled.h2`
  font-size: 2rem;
  font-weight: 700;
  color: white;
  margin-bottom: 1.5rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const ResultCount = styled.span`
  font-size: 1rem;
  color: rgba(255, 255, 255, 0.5);
  font-weight: 400;
`;

const JobGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const JobCard = styled.div`
  background: rgba(255, 255, 255, 0.03);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  padding: 1.75rem;
  transition: all 0.4s;
  animation: ${fadeInUp} 0.6s ease-out both;

  &:hover {
    transform: translateY(-5px);
    border-color: rgba(139, 92, 246, 0.4);
    box-shadow: 0 20px 60px rgba(139, 92, 246, 0.2);
  }
`;

const JobHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 1rem;
`;

const JobTitleBox = styled.div`
  flex: 1;
`;

const JobTitle = styled.h3`
  font-size: 1.25rem;
  font-weight: 700;
  color: white;
  margin-bottom: 0.5rem;
  transition: color 0.3s;

  ${JobCard}:hover & {
    color: #a78bfa;
  }
`;

const GrowthIndicator = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.85rem;
  color: #10b981;
  font-weight: 600;

  svg {
    width: 1rem;
    height: 1rem;
  }
`;

const DemandBadge = styled.span`
  background: ${props => {
    if (props.$level === 'high') return 'linear-gradient(135deg, #10b981, #059669)';
    if (props.$level === 'rising') return 'linear-gradient(135deg, #f59e0b, #d97706)';
    if (props.$level === 'emerging') return 'linear-gradient(135deg, #8b5cf6, #7c3aed)';
    return 'linear-gradient(135deg, #3b82f6, #2563eb)';
  }};
  color: white;
  padding: 0.4rem 0.9rem;
  border-radius: 50px;
  font-size: 0.7rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  animation: ${props => props.$level === 'high' ? pulse : 'none'} 2s infinite;
`;

const SalaryBox = styled.div`
  background: linear-gradient(135deg, rgba(251, 191, 36, 0.1), rgba(245, 158, 11, 0.1));
  border: 1px solid rgba(251, 191, 36, 0.3);
  border-radius: 12px;
  padding: 0.9rem;
  margin: 1rem 0;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const SalaryLabel = styled.div`
  font-size: 0.85rem;
  color: rgba(255, 255, 255, 0.8);
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 0.5rem;

  svg {
    color: #fbbf24;
  }
`;

const SalaryValue = styled.div`
  font-size: 0.95rem;
  color: #fbbf24;
  font-weight: 700;
`;

const JobDescription = styled.p`
  font-size: 0.9rem;
  color: rgba(255, 255, 255, 0.7);
  line-height: 1.6;
  margin-bottom: 1rem;
`;

const SkillsSection = styled.div`
  margin-bottom: 1rem;
`;

const SkillsLabel = styled.div`
  font-size: 0.7rem;
  color: rgba(255, 255, 255, 0.5);
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-bottom: 0.5rem;
  font-weight: 600;
`;

const SkillsList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
`;

const SkillTag = styled.span`
  background: rgba(59, 130, 246, 0.15);
  color: #60a5fa;
  border: 1px solid rgba(59, 130, 246, 0.3);
  padding: 0.35rem 0.75rem;
  border-radius: 8px;
  font-size: 0.75rem;
  font-weight: 600;
  transition: all 0.3s;

  &:hover {
    background: rgba(59, 130, 246, 0.25);
    transform: translateY(-2px);
  }
`;

const CourseTags = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
`;

const CourseTag = styled.span`
  background: rgba(139, 92, 246, 0.15);
  color: #a78bfa;
  border: 1px solid rgba(139, 92, 246, 0.3);
  padding: 0.35rem 0.75rem;
  border-radius: 8px;
  font-size: 0.75rem;
  font-weight: 600;
  transition: all 0.3s;

  &:hover {
    background: rgba(139, 92, 246, 0.25);
    transform: translateY(-2px);
  }
`;

const InfoBox = styled.div`
  background: linear-gradient(135deg, rgba(251, 191, 36, 0.1), rgba(245, 158, 11, 0.1));
  border: 1px solid rgba(251, 191, 36, 0.3);
  border-radius: 20px;
  padding: 1.75rem;
  margin: 2rem 0;
`;

const InfoTitle = styled.h4`
  font-size: 1.1rem;
  font-weight: 700;
  color: white;
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;

  svg {
    color: #fbbf24;
  }
`;

const InfoList = styled.ul`
  list-style: none;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
`;

const InfoItem = styled.li`
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  font-size: 0.9rem;
  color: rgba(255, 255, 255, 0.8);
  line-height: 1.6;

  svg {
    color: #8b5cf6;
    flex-shrink: 0;
    margin-top: 0.2rem;
  }
`;

const IndustryCard = styled.div`
  background: rgba(255, 255, 255, 0.03);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  padding: 1.75rem;
  margin-bottom: 1.5rem;
  transition: all 0.4s;

  &:hover {
    border-color: rgba(139, 92, 246, 0.4);
    box-shadow: 0 10px 40px rgba(139, 92, 246, 0.2);
  }
`;

const IndustryHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.25rem;
`;

const IndustryName = styled.h4`
  font-size: 1.4rem;
  font-weight: 700;
  color: white;
  display: flex;
  align-items: center;
  gap: 0.75rem;

  span {
    font-size: 2rem;
  }
`;

const GrowthRate = styled.div`
  background: ${props => {
    const rate = parseInt(props.$rate);
    if (rate >= 20) return 'linear-gradient(135deg, #10b981, #059669)';
    if (rate >= 10) return 'linear-gradient(135deg, #f59e0b, #d97706)';
    return 'linear-gradient(135deg, #3b82f6, #2563eb)';
  }};
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 50px;
  font-size: 0.85rem;
  font-weight: 700;
`;

const IndustryDetails = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 1rem;
  margin: 1.25rem 0;
`;

const DetailBox = styled.div`
  background: rgba(255, 255, 255, 0.05);
  border-left: 3px solid ${props => props.$color || '#8b5cf6'};
  border-radius: 8px;
  padding: 1rem;
`;

const DetailLabel = styled.div`
  font-size: 0.75rem;
  color: rgba(255, 255, 255, 0.6);
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-bottom: 0.5rem;
  font-weight: 600;
`;

const DetailValue = styled.div`
  font-size: 1.1rem;
  color: white;
  font-weight: 700;
`;

const TimelineContainer = styled.div`
  position: relative;
  padding: 1.5rem 0;
`;

const TimelineItem = styled.div`
  display: flex;
  gap: 1.5rem;
  margin-bottom: 2.5rem;
  position: relative;
  padding-left: 3rem;

  &::before {
    content: '';
    position: absolute;
    left: 1rem;
    top: 0.5rem;
    width: 0.75rem;
    height: 0.75rem;
    border-radius: 50%;
    background: ${props => props.$color || '#8b5cf6'};
    border: 3px solid rgba(15, 23, 42, 0.8);
    box-shadow: 0 0 0 2px ${props => props.$color || '#8b5cf6'};
    z-index: 2;
  }

  &::after {
    content: '';
    position: absolute;
    left: 1.35rem;
    top: 1.25rem;
    width: 2px;
    height: calc(100% + 2rem);
    background: linear-gradient(180deg, ${props => props.$color || '#8b5cf6'} 0%, transparent 100%);
  }

  &:last-child::after {
    display: none;
  }
`;

const TimelineYear = styled.div`
  font-size: 1.25rem;
  font-weight: 700;
  color: #a78bfa;
  min-width: 80px;
  flex-shrink: 0;
`;

const TimelineContent = styled.div`
  flex: 1;
`;

const TimelineTitle = styled.h5`
  font-size: 1.1rem;
  font-weight: 600;
  color: white;
  margin-bottom: 0.5rem;
`;

const TimelineDescription = styled.p`
  font-size: 0.9rem;
  color: rgba(255, 255, 255, 0.7);
  line-height: 1.5;
`;

const PathwayCard = styled.div`
  background: rgba(255, 255, 255, 0.03);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  padding: 1.75rem;
  transition: all 0.4s;

  &:hover {
    border-color: rgba(139, 92, 246, 0.4);
    transform: translateY(-5px);
  }
`;

const PathwayTitle = styled.h4`
  font-size: 1.15rem;
  font-weight: 700;
  color: #a78bfa;
  margin-bottom: 1.25rem;
`;

const PathwaySection = styled.div`
  margin-bottom: 1rem;

  &:last-child {
    margin-bottom: 0;
  }
`;

const PathwayLabel = styled.div`
  font-size: 0.7rem;
  color: rgba(255, 255, 255, 0.5);
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-bottom: 0.5rem;
  font-weight: 600;
`;

const PathwayText = styled.div`
  font-size: 0.85rem;
  color: ${props => props.$color || 'rgba(255, 255, 255, 0.8)'};
  font-family: 'Monaco', 'Courier New', monospace;
  font-weight: ${props => props.$bold ? '700' : '400'};
  line-height: 1.6;
`;

const CTASection = styled.div`
  background: linear-gradient(135deg, #8b5cf6, #3b82f6);
  border-radius: 24px;
  padding: 3rem;
  text-align: center;
  margin: 3rem 0;
`;

const CTATitle = styled.h2`
  font-size: 2rem;
  font-weight: 900;
  color: white;
  margin-bottom: 1rem;
`;

const CTADescription = styled.p`
  font-size: 1.1rem;
  color: rgba(255, 255, 255, 0.9);
  margin-bottom: 2rem;
`;

const CTAButtons = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  justify-content: center;
`;

const CTAButton = styled.button`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: ${props => props.$primary ? 'white' : 'rgba(255, 255, 255, 0.1)'};
  color: ${props => props.$primary ? '#8b5cf6' : 'white'};
  border: ${props => props.$primary ? 'none' : '1px solid rgba(255, 255, 255, 0.3)'};
  padding: 1rem 2rem;
  border-radius: 12px;
  font-weight: 700;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.3s;

  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
    background: ${props => props.$primary ? '#f3f4f6' : 'rgba(255, 255, 255, 0.15)'};
  }

  svg {
    width: 1.25rem;
    height: 1.25rem;
  }
`;

const FAQSection = styled.div`
  margin: 3rem 0;
`;

const FAQItem = styled.details`
  background: rgba(255, 255, 255, 0.03);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 16px;
  margin-bottom: 1rem;
  transition: all 0.3s;

  &:hover {
    border-color: rgba(139, 92, 246, 0.4);
  }

  &[open] {
    border-color: rgba(139, 92, 246, 0.4);
  }
`;

const FAQQuestion = styled.summary`
  padding: 1.25rem 1.5rem;
  cursor: pointer;
  font-weight: 600;
  font-size: 1rem;
  color: white;
  display: flex;
  justify-content: space-between;
  align-items: center;
  list-style: none;

  &::-webkit-details-marker {
    display: none;
  }

  svg {
    color: rgba(255, 255, 255, 0.5);
    transition: transform 0.3s;
  }

  ${FAQItem}[open] & svg {
    transform: rotate(90deg);
  }
`;

const FAQAnswer = styled.div`
  padding: 0 1.5rem 1.25rem;
  color: rgba(255, 255, 255, 0.7);
  line-height: 1.6;
`;

const Footer = styled.div`
  text-align: center;
  color: rgba(255, 255, 255, 0.5);
  font-size: 0.85rem;
  margin-top: 3rem;
  padding-top: 2rem;
  border-top: 1px solid rgba(255, 255, 255, 0.1);

  p {
    margin-bottom: 0.5rem;
  }
`;

const ComparisonGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 1.5rem;
  margin: 2rem 0;
`;

const ComparisonCard = styled.div`
  background: ${props => props.$gradient || 'rgba(139, 92, 246, 0.1)'};
  border: 1px solid ${props => props.$borderColor || 'rgba(139, 92, 246, 0.3)'};
  border-radius: 20px;
  padding: 1.75rem;
`;

const ComparisonTitle = styled.h3`
  font-size: 1.25rem;
  font-weight: 700;
  color: white;
  margin-bottom: 1.25rem;
  display: flex;
  align-items: center;
  gap: 0.75rem;

  svg {
    color: ${props => props.$iconColor || '#a78bfa'};
  }
`;

const ComparisonList = styled.ul`
  list-style: none;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
`;

const ComparisonItem = styled.li`
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  font-size: 0.85rem;
  color: rgba(255, 255, 255, 0.8);

  span:first-child {
    color: ${props => props.$positive ? '#10b981' : '#ef4444'};
    font-weight: 700;
    flex-shrink: 0;
  }
`;

export default function JobMarketForecasting() {
  const [activeTab, setActiveTab] = useState('trending');
  const [selectedStream, setSelectedStream] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const marketStats = [
    { value: '12.5M', label: 'Jobs Expected by 2026', icon: FiBriefcase },
    { value: '18%', label: 'Annual Growth Rate', icon: FiTrendingUp },
    { value: '₹8.5L', label: 'Average Starting Salary', icon: FiDollarSign },
    { value: '85%', label: 'Placement Rate', icon: FiTarget }
  ];

  const trendingJobs = [
    {
      id: 'ai-ml',
      title: 'AI/ML Engineer',
      demand: 'high',
      salaryMin: '₹10L',
      salaryMax: '₹35L',
      growth: '+45% YoY',
      stream: 'science',
      description: 'Developing intelligent systems and machine learning models. High demand across all industries.',
      skills: ['Python', 'TensorFlow', 'PyTorch', 'Deep Learning', 'NLP'],
      ugCourses: ['B.Tech CSE', 'B.Sc Computer Science', 'B.Tech AI/ML']
    },
    {
      id: 'data-scientist',
      title: 'Data Scientist',
      demand: 'high',
      salaryMin: '₹8L',
      salaryMax: '₹30L',
      growth: '+38% YoY',
      stream: 'science',
      description: 'Extracting insights from data to drive business decisions.',
      skills: ['Python', 'R', 'SQL', 'Statistics', 'Visualization'],
      ugCourses: ['B.Tech CSE', 'B.Sc Statistics', 'B.Sc Data Science']
    },
    {
      id: 'fullstack',
      title: 'Full Stack Developer',
      demand: 'high',
      salaryMin: '₹6L',
      salaryMax: '₹25L',
      growth: '+35% YoY',
      stream: 'science',
      description: 'Building end-to-end web applications.',
      skills: ['React', 'Node.js', 'MongoDB', 'APIs', 'Cloud'],
      ugCourses: ['B.Tech CSE', 'BCA', 'B.Sc IT']
    },
    {
      id: 'digital-marketing',
      title: 'Digital Marketing Manager',
      demand: 'rising',
      salaryMin: '₹5L',
      salaryMax: '₹18L',
      growth: '+28% YoY',
      stream: 'all',
      description: 'Creating and executing digital marketing campaigns.',
      skills: ['SEO', 'SEM', 'Social Media', 'Analytics', 'Content'],
      ugCourses: ['BBA', 'B.Com', 'BA Mass Communication']
    },
    {
      id: 'financial-analyst',
      title: 'Financial Analyst',
      demand: 'steady',
      salaryMin: '₹6L',
      salaryMax: '₹22L',
      growth: '+25% YoY',
      stream: 'commerce',
      description: 'Analyzing financial data and market trends.',
      skills: ['Excel', 'Financial Modeling', 'Analytics', 'CFA', 'Bloomberg'],
      ugCourses: ['B.Com', 'BBA Finance', 'B.Sc Economics']
    },
    {
      id: 'ux-designer',
      title: 'UX/UI Designer',
      demand: 'rising',
      salaryMin: '₹5L',
      salaryMax: '₹20L',
      growth: '+30% YoY',
      stream: 'all',
      description: 'Crafting user-centered digital experiences.',
      skills: ['Figma', 'User Research', 'Prototyping', 'Design Systems'],
      ugCourses: ['B.Des', 'BFA', 'B.Tech CSE']
    },
    {
      id: 'content-creator',
      title: 'Content Creator',
      demand: 'emerging',
      salaryMin: '₹4L',
      salaryMax: '₹15L',
      growth: '+40% YoY',
      stream: 'arts',
      description: 'Creating engaging content across digital platforms.',
      skills: ['Video Editing', 'Storytelling', 'Social Media', 'SEO'],
      ugCourses: ['BA Journalism', 'BA English', 'B.Des Communication']
    },
    {
      id: 'ca',
      title: 'Chartered Accountant',
      demand: 'steady',
      salaryMin: '₹7L',
      salaryMax: '₹25L',
      growth: '+20% YoY',
      stream: 'commerce',
      description: 'Managing accounts, audits, and taxation.',
      skills: ['Accounting', 'Taxation', 'Auditing', 'Financial Reporting'],
      ugCourses: ['B.Com + CA', 'BBA + CA']
    },
    {
      id: 'psychologist',
      title: 'Psychologist',
      demand: 'rising',
      salaryMin: '₹5L',
      salaryMax: '₹18L',
      growth: '+30% YoY',
      stream: 'arts',
      description: 'Mental health support and counseling.',
      skills: ['Counseling', 'Assessment', 'Therapy', 'Research'],
      ugCourses: ['BA Psychology', 'B.Sc Psychology']
    }
  ];

  const industries = [
    {
      name: 'Information Technology',
      icon: '💻',
      growthRate: '25%',
      jobs: '2.5M+',
      salaryRange: '₹6-40L',
      streams: ['science'],
      ugPaths: ['B.Tech CSE', 'BCA', 'B.Sc CS', 'B.Tech IT']
    },
    {
      name: 'Financial Services',
      icon: '💰',
      growthRate: '18%',
      jobs: '1.5M+',
      salaryRange: '₹6-60L',
      streams: ['commerce'],
      ugPaths: ['B.Com', 'BBA Finance', 'CA', 'CS']
    },
    {
      name: 'Creative & Media',
      icon: '🎨',
      growthRate: '22%',
      jobs: '800K+',
      salaryRange: '₹4-25L',
      streams: ['arts'],
      ugPaths: ['BA Journalism', 'B.Des', 'BFA', 'BA Mass Comm']
    },
    {
      name: 'Healthcare & Biotech',
      icon: '⚕️',
      growthRate: '22%',
      jobs: '1.8M+',
      salaryRange: '₹5-50L',
      streams: ['science'],
      ugPaths: ['MBBS', 'B.Pharm', 'BDS', 'B.Sc Nursing']
    },
    {
      name: 'Business & Management',
      icon: '📊',
      growthRate: '20%',
      jobs: '1.2M+',
      salaryRange: '₹5-30L',
      streams: ['commerce', 'arts'],
      ugPaths: ['BBA', 'B.Com', 'BA Economics', 'BMS']
    },
    {
      name: 'Design & Architecture',
      icon: '🏗️',
      growthRate: '24%',
      jobs: '600K+',
      salaryRange: '₹4-28L',
      streams: ['all'],
      ugPaths: ['B.Arch', 'B.Des', 'B.Planning', 'BFA']
    }
  ];

  const forecast = [
    {
      year: '2025',
      title: 'AI & Automation Dominance',
      description: 'AI integration creates 500K+ new roles. Traditional roles require AI literacy.',
      color: '#8b5cf6'
    },
    {
      year: '2026',
      title: 'Green Jobs Revolution',
      description: 'Renewable energy sector adds 400K+ jobs in solar, EV, and sustainable tech.',
      color: '#10b981'
    },
    {
      year: '2027',
      title: 'Metaverse & Web3 Growth',
      description: 'Virtual worlds create 300K+ opportunities in VR/AR, blockchain, and digital assets.',
      color: '#3b82f6'
    },
    {
      year: '2028',
      title: 'Creator Economy Boom',
      description: 'Content creation, influencer marketing, and digital media generate 350K+ roles.',
      color: '#ec4899'
    },
    {
      year: '2029',
      title: 'Healthcare Tech Expansion',
      description: 'Digital health and telemedicine create 600K+ positions.',
      color: '#f59e0b'
    },
    {
      year: '2030',
      title: 'Hybrid Work Standard',
      description: 'Remote work becomes default. Global teams and digital collaboration are the norm.',
      color: '#06b6d4'
    }
  ];

  const careerPathways = [
    {
      title: 'Science Stream → Tech Career',
      path: '+2 Science → B.Tech CSE → Software Engineer → Tech Lead → CTO',
      salary: '₹6L → ₹15L → ₹35L → ₹80L+',
      timeline: '4 years → 2 years → 4 years → 5+ years'
    },
    {
      title: 'Commerce Stream → Finance Career',
      path: '+2 Commerce → B.Com + CA → Financial Analyst → CFO',
      salary: '₹5L → ₹12L → ₹30L → ₹60L+',
      timeline: '3+3 years → 3 years → 5+ years'
    },
    {
      title: 'Arts Stream → Creative Career',
      path: '+2 Arts → BA + Mass Comm → Content Creator → Creative Director',
      salary: '₹4L → ₹10L → ₹25L → ₹50L+',
      timeline: '4 years → 3 years → 5+ years'
    },
    {
      title: 'Any Stream → Startup Founder',
      path: '+2 → Any UG → Early-stage Startup → Scale-up → Exit/IPO',
      salary: 'Variable → ₹10L+ → ₹50L+ → ₹1Cr+',
      timeline: '4 years → 2 years → 3 years → 5+ years'
    }
  ];

  const filteredJobs = trendingJobs.filter(job => {
    const matchesStream = selectedStream === 'all' || job.stream === selectedStream || job.stream === 'all';
    const matchesSearch = job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          job.skills.some(skill => skill.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesStream && matchesSearch;
  });

  return (
    <>
      <GlobalStyle />
      <Container>
        <GridPattern />
        <BackgroundBlob />
        <BackgroundBlob />
        <BackgroundBlob />

        <Content>
          <Header>
            <BackButton onClick={() => window.history.back()}>
              <FiArrowLeft />
              Back to Careers
            </BackButton>
            <Badge>
              <FiZap />
              Powered by AI & Real-time Data
            </Badge>
            <Title>Job Market Forecasting</Title>
            <Subtitle>
              Discover high-demand careers, salary trends, and 10-year forecasts tailored to your +2 stream
            </Subtitle>
          </Header>

          <StatsBar>
            {marketStats.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <StatCard key={idx} $delay={`${idx * 0.1}s`}>
                  <Icon />
                  <StatNumber>{stat.value}</StatNumber>
                  <StatLabel>{stat.label}</StatLabel>
                </StatCard>
              );
            })}
          </StatsBar>

          <FilterSection>
            <FilterRow>
              <FilterLabel>
                <FiFilter />
                Filter by Stream:
              </FilterLabel>
              {['all', 'science', 'commerce', 'arts'].map(stream => (
                <StreamButton
                  key={stream}
                  $active={selectedStream === stream}
                  onClick={() => setSelectedStream(stream)}
                >
                  {stream === 'all' ? 'All Streams' : stream.charAt(0).toUpperCase() + stream.slice(1)}
                </StreamButton>
              ))}
              <SearchBox>
                <FiSearch />
                <SearchInput
                  type="text"
                  placeholder="Search jobs or skills..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </SearchBox>
            </FilterRow>
          </FilterSection>

          <TabContainer>
            {[
              { id: 'trending', label: 'Trending Jobs', icon: FiTrendingUp },
              { id: 'industries', label: 'Industries', icon: FiAward },
              { id: 'forecast', label: 'Future Forecast', icon: FiZap },
              { id: 'pathways', label: 'Career Pathways', icon: FiZapOff }
            ].map(tab => {
              const Icon = tab.icon;
              return (
                <Tab
                  key={tab.id}
                  $active={activeTab === tab.id}
                  onClick={() => setActiveTab(tab.id)}
                >
                  <Icon />
                  {tab.label}
                </Tab>
              );
            })}
          </TabContainer>

          <ContentSection>
            {activeTab === 'trending' && (
              <>
                <SectionTitle>
                  High-Demand Jobs in 2025
                  <ResultCount>{filteredJobs.length} jobs found</ResultCount>
                </SectionTitle>
                <JobGrid>
                  {filteredJobs.map((job) => (
                    <JobCard key={job.id}>
                      <JobHeader>
                        <JobTitleBox>
                          <JobTitle>{job.title}</JobTitle>
                          <GrowthIndicator>
                            <FiTrendingUp />
                            {job.growth}
                          </GrowthIndicator>
                        </JobTitleBox>
                        <DemandBadge $level={job.demand}>
                          {job.demand}
                        </DemandBadge>
                      </JobHeader>

                      <SalaryBox>
                        <SalaryLabel>
                          <FiDollarSign />
                          Salary Range
                        </SalaryLabel>
                        <SalaryValue>{job.salaryMin} - {job.salaryMax}</SalaryValue>
                      </SalaryBox>

                      <JobDescription>{job.description}</JobDescription>

                      <SkillsSection>
                        <SkillsLabel>KEY SKILLS</SkillsLabel>
                        <SkillsList>
                          {job.skills.map((skill, idx) => (
                            <SkillTag key={idx}>{skill}</SkillTag>
                          ))}
                        </SkillsList>
                      </SkillsSection>

                      <SkillsSection>
                        <SkillsLabel>RECOMMENDED UG COURSES</SkillsLabel>
                        <CourseTags>
                          {job.ugCourses.map((course, idx) => (
                            <CourseTag key={idx}>{course}</CourseTag>
                          ))}
                        </CourseTags>
                      </SkillsSection>
                    </JobCard>
                  ))}
                </JobGrid>

                <InfoBox>
                  <InfoTitle>
                    <FiStar />
                    Pro Career Tips
                  </InfoTitle>
                  <InfoList>
                    <InfoItem>
                      <FiChevronRight />
                      Focus on emerging technologies like AI, Cloud, and Blockchain for maximum growth potential
                    </InfoItem>
                    <InfoItem>
                      <FiChevronRight />
                      Build a strong portfolio with real projects - GitHub for developers, Behance for designers
                    </InfoItem>
                    <InfoItem>
                      <FiChevronRight />
                      Network actively through LinkedIn, attend meetups, and connect with industry professionals
                    </InfoItem>
                    <InfoItem>
                      <FiChevronRight />
                      Consider internships early - practical experience is valued more than just degrees
                    </InfoItem>
                  </InfoList>
                </InfoBox>
              </>
            )}

            {activeTab === 'industries' && (
              <>
                <SectionTitle>Industry Growth Outlook (2025-2030)</SectionTitle>
                {industries.map((industry, idx) => (
                  <IndustryCard key={idx}>
                    <IndustryHeader>
                      <IndustryName>
                        <span>{industry.icon}</span>
                        {industry.name}
                      </IndustryName>
                      <GrowthRate $rate={industry.growthRate}>
                        Growth: {industry.growthRate}
                      </GrowthRate>
                    </IndustryHeader>

                    <IndustryDetails>
                      <DetailBox $color="#3b82f6">
                        <DetailLabel>JOB OPENINGS</DetailLabel>
                        <DetailValue>{industry.jobs}</DetailValue>
                      </DetailBox>
                      <DetailBox $color="#10b981">
                        <DetailLabel>SALARY RANGE</DetailLabel>
                        <DetailValue>{industry.salaryRange}</DetailValue>
                      </DetailBox>
                      <DetailBox $color="#8b5cf6">
                        <DetailLabel>UG PATHWAYS</DetailLabel>
                        <DetailValue>{industry.ugPaths.length}+</DetailValue>
                      </DetailBox>
                    </IndustryDetails>

                    <SkillsSection>
                      <SkillsLabel>RECOMMENDED UG COURSES</SkillsLabel>
                      <CourseTags>
                        {industry.ugPaths.map((path, idx) => (
                          <CourseTag key={idx}>{path}</CourseTag>
                        ))}
                      </CourseTags>
                    </SkillsSection>
                  </IndustryCard>
                ))}
              </>
            )}

            {activeTab === 'forecast' && (
              <>
                <SectionTitle>5-Year Job Market Forecast (2025-2030)</SectionTitle>
                <TimelineContainer>
                  {forecast.map((item, idx) => (
                    <TimelineItem key={idx} $color={item.color}>
                      <TimelineYear>{item.year}</TimelineYear>
                      <TimelineContent>
                        <TimelineTitle>{item.title}</TimelineTitle>
                        <TimelineDescription>{item.description}</TimelineDescription>
                      </TimelineContent>
                    </TimelineItem>
                  ))}
                </TimelineContainer>

                <InfoBox>
                  <InfoTitle>
                    <FiTarget />
                    Future-Proofing Your Career
                  </InfoTitle>
                  <InfoList>
                    <InfoItem>
                      <FiChevronRight />
                      Develop T-shaped skills: Deep expertise in one area + broad knowledge across multiple domains
                    </InfoItem>
                    <InfoItem>
                      <FiChevronRight />
                      Focus on uniquely human skills: creativity, emotional intelligence, complex problem-solving
                    </InfoItem>
                    <InfoItem>
                      <FiChevronRight />
                      Embrace lifelong learning: Dedicate 5-10 hours weekly to upskilling
                    </InfoItem>
                    <InfoItem>
                      <FiChevronRight />
                      Build adaptability: Be ready to pivot and learn new technologies quickly
                    </InfoItem>
                  </InfoList>
                </InfoBox>
              </>
            )}

            {activeTab === 'pathways' && (
              <>
                <SectionTitle>Career Pathway Designer</SectionTitle>
                
                <CTASection>
                  <CTATitle>Design Your 10-Year Career Roadmap</CTATitle>
                  <CTADescription>
                    Get personalized guidance from +2 to your dream career
                  </CTADescription>
                  <CTAButtons>
                    <CTAButton $primary>
                      <FiBook />
                      Get Course Recommendations
                    </CTAButton>
                    <CTAButton>
                      <FiZapOff />
                      Explore Startup Path
                    </CTAButton>
                  </CTAButtons>
                </CTASection>

                <SectionTitle style={{ marginTop: '3rem' }}>Popular Career Pathways</SectionTitle>
                <JobGrid>
                  {careerPathways.map((pathway, idx) => (
                    <PathwayCard key={idx}>
                      <PathwayTitle>{pathway.title}</PathwayTitle>
                      <PathwaySection>
                        <PathwayLabel>CAREER PATH</PathwayLabel>
                        <PathwayText>{pathway.path}</PathwayText>
                      </PathwaySection>
                      <PathwaySection>
                        <PathwayLabel>SALARY PROGRESSION</PathwayLabel>
                        <PathwayText $color="#10b981" $bold>{pathway.salary}</PathwayText>
                      </PathwaySection>
                      <PathwaySection>
                        <PathwayLabel>TIMELINE</PathwayLabel>
                        <PathwayText $color="#60a5fa">{pathway.timeline}</PathwayText>
                      </PathwaySection>
                    </PathwayCard>
                  ))}
                </JobGrid>

                <SectionTitle style={{ marginTop: '3rem' }}>Startup vs Corporate</SectionTitle>
                <ComparisonGrid>
                  <ComparisonCard
                    $gradient="linear-gradient(135deg, rgba(139, 92, 246, 0.1), rgba(236, 72, 153, 0.1))"
                    $borderColor="rgba(139, 92, 246, 0.3)"
                  >
                    <ComparisonTitle $iconColor="#a78bfa">
                      <FiZapOff />
                      Startup Path
                    </ComparisonTitle>
                    <ComparisonList>
                      <ComparisonItem $positive>
                        <span>✓</span>
                        <span>Faster growth & learning</span>
                      </ComparisonItem>
                      <ComparisonItem $positive>
                        <span>✓</span>
                        <span>Equity opportunities</span>
                      </ComparisonItem>
                      <ComparisonItem $positive>
                        <span>✓</span>
                        <span>Diverse responsibilities</span>
                      </ComparisonItem>
                      <ComparisonItem $positive>
                        <span>✓</span>
                        <span>Entrepreneurial experience</span>
                      </ComparisonItem>
                      <ComparisonItem>
                        <span>✗</span>
                        <span>Higher risk, less stability</span>
                      </ComparisonItem>
                      <ComparisonItem>
                        <span>✗</span>
                        <span>Lower initial salaries</span>
                      </ComparisonItem>
                    </ComparisonList>
                  </ComparisonCard>

                  <ComparisonCard
                    $gradient="linear-gradient(135deg, rgba(59, 130, 246, 0.1), rgba(6, 182, 212, 0.1))"
                    $borderColor="rgba(59, 130, 246, 0.3)"
                  >
                    <ComparisonTitle $iconColor="#60a5fa">
                      <FiAward />
                      Corporate Path
                    </ComparisonTitle>
                    <ComparisonList>
                      <ComparisonItem $positive>
                        <span>✓</span>
                        <span>Job security & stability</span>
                      </ComparisonItem>
                      <ComparisonItem $positive>
                        <span>✓</span>
                        <span>Higher initial salaries</span>
                      </ComparisonItem>
                      <ComparisonItem $positive>
                        <span>✓</span>
                        <span>Structured growth path</span>
                      </ComparisonItem>
                      <ComparisonItem $positive>
                        <span>✓</span>
                        <span>Better benefits & perks</span>
                      </ComparisonItem>
                      <ComparisonItem>
                        <span>✗</span>
                        <span>Slower career progression</span>
                      </ComparisonItem>
                      <ComparisonItem>
                        <span>✗</span>
                        <span>Less ownership & autonomy</span>
                      </ComparisonItem>
                    </ComparisonList>
                  </ComparisonCard>
                </ComparisonGrid>
              </>
            )}
          </ContentSection>

          <InfoBox style={{ marginTop: '3rem' }}>
            <InfoTitle>
              <FiBarChart2 />
              Top Skills to Learn in 2025
            </InfoTitle>
            <ComparisonGrid>
              <div>
                <SkillsLabel style={{ marginBottom: '1rem', fontSize: '0.85rem' }}>🔧 TECHNICAL SKILLS</SkillsLabel>
                <SkillsList>
                  {['Python', 'AI/ML', 'Cloud Computing', 'Data Analytics', 'Cybersecurity', 'Blockchain', 'DevOps', 'React/Node.js', 'Mobile Dev', 'UI/UX Design'].map((skill, idx) => (
                    <SkillTag key={idx}>{skill}</SkillTag>
                  ))}
                </SkillsList>
              </div>
              <div>
                <SkillsLabel style={{ marginBottom: '1rem', fontSize: '0.85rem' }}>🧠 SOFT SKILLS</SkillsLabel>
                <SkillsList>
                  {['Communication', 'Leadership', 'Problem Solving', 'Critical Thinking', 'Adaptability', 'Teamwork', 'Time Management', 'Emotional Intelligence', 'Negotiation', 'Creativity'].map((skill, idx) => (
                    <SkillTag key={idx}>{skill}</SkillTag>
                  ))}
                </SkillsList>
              </div>
            </ComparisonGrid>
          </InfoBox>

          <FAQSection>
            <SectionTitle>Frequently Asked Questions</SectionTitle>
            {[
              {
                q: 'How accurate are these salary predictions?',
                a: 'Salary ranges are based on 2025 market data across Indian metros. Actual salaries vary by company size, location, skills, and negotiation. Use these as guidelines for planning.'
              },
              {
                q: 'Should I choose a career based solely on salary?',
                a: "No. Consider job satisfaction, work-life balance, growth opportunities, and alignment with your interests. The highest-paying job isn't always the best fit for you."
              },
              {
                q: 'What if my +2 stream limits my options?',
                a: 'Many careers are now stream-flexible. Digital marketing, content creation, and management roles accept all streams. Focus on building relevant skills through courses and certifications.'
              },
              {
                q: 'Are remote jobs here to stay?',
                a: 'Yes. 40%+ companies now offer hybrid/remote work, especially in tech and creative fields. This trend is permanent and growing, giving you location flexibility.'
              },
              {
                q: 'How important are certifications vs degrees?',
                a: 'Both matter. Degrees provide foundation and credibility. Certifications prove current practical skills. For tech roles, certifications (AWS, Google Cloud) are highly valued alongside degrees.'
              },
              {
                q: 'Should I consider startup or corporate first?',
                a: 'Depends on your goals. Startups offer faster growth and learning but higher risk. Corporates provide stability and structure. Many start corporate, then move to startups with experience.'
              }
            ].map((faq, idx) => (
              <FAQItem key={idx}>
                <FAQQuestion>
                  {faq.q}
                  <FiChevronRight />
                </FAQQuestion>
                <FAQAnswer>{faq.a}</FAQAnswer>
              </FAQItem>
            ))}
          </FAQSection>

          <CTASection style={{ marginTop: '3rem' }}>
            <CTATitle>Ready to Design Your Career?</CTATitle>
            <CTADescription>
              Get personalized UG course recommendations, college guidance, and your complete 10-year career roadmap
            </CTADescription>
            <CTAButtons>
              <CTAButton $primary>
                <FiBook />
                Get Course Recommendations
              </CTAButton>
              <CTAButton>
                <FiZapOff />
                Explore Startup Path
              </CTAButton>
            </CTAButtons>
          </CTASection>

          <Footer>
            <p>Data sources: NASSCOM, LinkedIn Workforce Report, NITI Aayog, Industry Analytics (2025)</p>
            <p>Last updated: November 2025 | Market conditions may vary</p>
          </Footer>
        </Content>
      </Container>
    </>
  );
}