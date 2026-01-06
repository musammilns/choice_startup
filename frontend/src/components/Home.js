import React, { useState, useEffect } from 'react';
import styled, { createGlobalStyle } from 'styled-components';
import { FiArrowRight, FiZap, FiTarget, FiTrendingUp, FiMapPin, FiBookOpen, FiBarChart2, FiMenu, FiX, FiLayout } from 'react-icons/fi';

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
  min-height: 100vh;
  background: linear-gradient(180deg, #0f172a 0%, #1e293b 50%, #0f172a 100%);
  color: white;
  position: relative;
  overflow: hidden;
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
  pointer-events: none;

  &:nth-child(2) {
    top: -10%;
    left: 10%;
    width: 500px;
    height: 500px;
    background: #8b5cf6;
  }

  &:nth-child(3) {
    top: 20%;
    right: 10%;
    width: 400px;
    height: 400px;
    background: #3b82f6;
    animation-delay: 2s;
  }

  &:nth-child(4) {
    bottom: 10%;
    left: 50%;
    width: 450px;
    height: 450px;
    background: #ec4899;
    animation-delay: 4s;
  }
`;

const Navbar = styled.nav`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  background: ${props => props.$scrolled ? 'rgba(15, 23, 42, 0.95)' : 'transparent'};
  backdrop-filter: blur(10px);
  border-bottom: ${props => props.$scrolled ? '1px solid rgba(139, 92, 246, 0.1)' : 'none'};
  transition: all 0.3s;
`;

const NavContainer = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  padding: 1.5rem 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Logo = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-size: 1.75rem;
  font-weight: 800;
  cursor: pointer;

  svg {
    color: #8b5cf6;
  }

  span {
    background: linear-gradient(135deg, #8b5cf6, #3b82f6);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }
`;

const NavLinks = styled.div`
  display: flex;
  gap: 2.5rem;
  align-items: center;

  @media (max-width: 768px) {
    display: ${props => props.$isOpen ? 'flex' : 'none'};
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    flex-direction: column;
    background: rgba(15, 23, 42, 0.98);
    padding: 2rem;
    border-bottom: 1px solid rgba(139, 92, 246, 0.2);
    gap: 1.5rem;
  }
`;

const NavLink = styled.a`
  color: rgba(255, 255, 255, 0.8);
  text-decoration: none;
  font-weight: 600;
  font-size: 0.95rem;
  cursor: pointer;
  transition: all 0.3s;
  position: relative;

  &:after {
    content: '';
    position: absolute;
    bottom: -5px;
    left: 0;
    width: 0;
    height: 2px;
    background: #8b5cf6;
    transition: width 0.3s;
  }

  &:hover {
    color: #8b5cf6;

    &:after {
      width: 100%;
    }
  }
`;

const NavRight = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const DashboardButton = styled.button`
  background: rgba(139, 92, 246, 0.1);
  color: #a78bfa;
  padding: 0.875rem 1.25rem;
  border-radius: 50px;
  border: 1px solid rgba(139, 92, 246, 0.3);
  font-weight: 700;
  font-size: 0.95rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transition: all 0.3s;

  &:hover {
    background: rgba(139, 92, 246, 0.2);
    transform: translateY(-2px);
    box-shadow: 0 4px 15px rgba(139, 92, 246, 0.3);
  }

  svg {
    transition: transform 0.3s;
  }

  &:hover svg {
    transform: scale(1.1);
  }

  @media (max-width: 768px) {
    padding: 0.75rem;
    
    span {
      display: none;
    }
  }
`;

const CTAButton = styled.button`
  background: linear-gradient(135deg, #8b5cf6, #3b82f6);
  color: white;
  padding: 0.875rem 2rem;
  border-radius: 50px;
  border: none;
  font-weight: 700;
  font-size: 0.95rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transition: all 0.3s;
  box-shadow: 0 4px 20px rgba(139, 92, 246, 0.4);

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 30px rgba(139, 92, 246, 0.6);
  }

  svg {
    transition: transform 0.3s;
  }

  &:hover svg {
    transform: translateX(3px);
  }

  @media (max-width: 768px) {
    display: none;
  }
`;

const MenuButton = styled.button`
  display: none;
  background: none;
  border: none;
  color: white;
  font-size: 1.5rem;
  cursor: pointer;
  padding: 0.5rem;

  @media (max-width: 768px) {
    display: block;
  }
`;

const HeroSection = styled.section`
  position: relative;
  z-index: 10;
  min-height: 100vh;
  display: flex;
  align-items: center;
  padding: 0 2rem;
  padding-top: 80px;
`;

const HeroContent = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  width: 100%;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;

  @media (max-width: 968px) {
    grid-template-columns: 1fr;
    text-align: center;
    gap: 3rem;
  }
`;

const HeroLeft = styled.div`
`;

const Badge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background: rgba(139, 92, 246, 0.15);
  border: 1px solid rgba(139, 92, 246, 0.3);
  padding: 0.5rem 1.25rem;
  border-radius: 50px;
  color: #a78bfa;
  font-size: 0.875rem;
  font-weight: 600;
  margin-bottom: 2rem;
`;

const HeroTitle = styled.h1`
  font-size: clamp(2.5rem, 6vw, 4.5rem);
  font-weight: 900;
  line-height: 1.1;
  margin-bottom: 1.5rem;
  letter-spacing: -2px;

  .gradient {
    background: linear-gradient(135deg, #8b5cf6, #3b82f6, #ec4899);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-size: 200% auto;
  }
`;

const HeroSubtitle = styled.p`
  font-size: 1.25rem;
  color: rgba(255, 255, 255, 0.7);
  margin-bottom: 2.5rem;
  line-height: 1.8;
  max-width: 600px;

  @media (max-width: 968px) {
    margin: 0 auto 2.5rem;
  }
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 1rem;

  @media (max-width: 968px) {
    justify-content: center;
    flex-wrap: wrap;
  }
`;

const PrimaryButton = styled.button`
  background: linear-gradient(135deg, #8b5cf6, #3b82f6);
  color: white;
  padding: 1.25rem 3rem;
  border-radius: 50px;
  border: none;
  font-weight: 700;
  font-size: 1.1rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  transition: all 0.3s;
  box-shadow: 0 10px 30px rgba(139, 92, 246, 0.3);

  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 15px 40px rgba(139, 92, 246, 0.5);
  }

  svg {
    transition: transform 0.3s;
  }

  &:hover svg {
    transform: translateX(5px);
  }

  @media (max-width: 768px) {
    padding: 1rem 2rem;
    font-size: 1rem;
  }
`;

const SecondaryButton = styled.button`
  background: transparent;
  color: white;
  padding: 1.25rem 3rem;
  border-radius: 50px;
  border: 2px solid rgba(139, 92, 246, 0.5);
  font-weight: 700;
  font-size: 1.1rem;
  cursor: pointer;
  transition: all 0.3s;

  &:hover {
    background: rgba(139, 92, 246, 0.1);
    border-color: #8b5cf6;
    transform: translateY(-3px);
  }

  @media (max-width: 768px) {
    padding: 1rem 2rem;
    font-size: 1rem;
  }
`;

const FeaturesSection = styled.section`
  position: relative;
  z-index: 10;
  padding: 8rem 2rem;
`;

const SectionHeader = styled.div`
  text-align: center;
  margin-bottom: 5rem;
`;

const SectionTitle = styled.h2`
  font-size: 3rem;
  font-weight: 800;
  margin-bottom: 1rem;
  letter-spacing: -1px;

  .highlight {
    background: linear-gradient(135deg, #8b5cf6, #3b82f6);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }

  @media (max-width: 768px) {
    font-size: 2rem;
  }
`;

const SectionSubtitle = styled.p`
  font-size: 1.25rem;
  color: rgba(255, 255, 255, 0.6);
  max-width: 700px;
  margin: 0 auto;

  @media (max-width: 768px) {
    font-size: 1rem;
  }
`;

const FeaturesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 2rem;
  max-width: 1200px;
  margin: 0 auto;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const FeatureCard = styled.div`
  background: rgba(255, 255, 255, 0.03);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.05);
  border-radius: 24px;
  padding: 2.5rem;
  transition: all 0.4s;
  animation-delay: ${props => props.$delay}s;
  cursor: pointer;

  &:hover {
    transform: translateY(-10px);
    background: rgba(255, 255, 255, 0.08);
    border-color: rgba(139, 92, 246, 0.3);
    box-shadow: 0 20px 60px rgba(139, 92, 246, 0.2);
  }
`;

const FeatureIcon = styled.div`
  width: 70px;
  height: 70px;
  background: linear-gradient(135deg, rgba(139, 92, 246, 0.2), rgba(59, 130, 246, 0.2));
  border-radius: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1.5rem;
  color: #8b5cf6;
  border: 1px solid rgba(139, 92, 246, 0.3);

  svg {
    width: 32px;
    height: 32px;
  }
`;

const FeatureTitle = styled.h3`
  font-size: 1.5rem;
  font-weight: 700;
  margin-bottom: 1rem;
`;

const FeatureDesc = styled.p`
  color: rgba(255, 255, 255, 0.6);
  line-height: 1.7;
  font-size: 1rem;
`;

const CTASection = styled.section`
  position: relative;
  z-index: 10;
  padding: 8rem 2rem;
  text-align: center;
`;

const CTACard = styled.div`
  max-width: 900px;
  margin: 0 auto;
  background: linear-gradient(135deg, rgba(139, 92, 246, 0.15), rgba(59, 130, 246, 0.15));
  border: 1px solid rgba(139, 92, 246, 0.3);
  border-radius: 30px;
  padding: 5rem 3rem;
  backdrop-filter: blur(20px);

  @media (max-width: 768px) {
    padding: 3rem 2rem;
  }
`;

const CTATitle = styled.h2`
  font-size: 2.5rem;
  font-weight: 800;
  margin-bottom: 1.5rem;
  letter-spacing: -1px;

  @media (max-width: 768px) {
    font-size: 2rem;
  }
`;

const CTAText = styled.p`
  font-size: 1.25rem;
  color: rgba(255, 255, 255, 0.7);
  margin-bottom: 3rem;
  line-height: 1.7;

  @media (max-width: 768px) {
    font-size: 1rem;
  }
`;

export default function DecoHomepage() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  const handleDashboard = () => {
    window.location.href = '/dashboard';
  };

  const handleBuildRoadmap = () => {
    window.location.href = '/roadmap-designer';
  };

  const handleLearnMore = () => {
    const featuresSection = document.querySelector('#features');
    if (featuresSection) {
      featuresSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleGetStarted = () => {
    window.location.href = '/ug-course';
  };

  const handleStartJourney = () => {
    window.location.href = '/roadmap-designer';
  };

  const handleFeatureClick = (featureTitle) => {
    switch(featureTitle) {
      case 'UG Course Recommendations':
        window.location.href = '/ug-course';
        break;
      case 'College Guidance':
        window.location.href = '/college-guidance';
        break;
      case '10-Year Career Roadmap':
        window.location.href = '/roadmap-designer';
        break;
      case 'Job Market Forecasting':
        window.location.href = '/job-market';
        break;
      case 'Startup Pathway':
        window.location.href = '/startup-pathway';
        break;
      case 'Career Path Visualizer':
        window.location.href = '/career-path';
        break;
      default:
        window.location.href = '/';
    }
  };

  const features = [
    {
      icon: FiBookOpen,
      title: 'UG Course Recommendations',
      desc: 'AI analyzes your interests and aptitude to suggest the perfect undergraduate course aligned with your passion.',
      delay: 0
    },
    {
      icon: FiMapPin,
      title: 'College Guidance',
      desc: 'Get curated college options that match your academic goals, budget, and career aspirations.',
      delay: 0.1
    },
    {
      icon: FiTarget,
      title: '10-Year Career Roadmap',
      desc: 'Visualize your complete journey from +2 to your dream career with milestone-based planning.',
      delay: 0.2
    },
    {
      icon: FiBarChart2,
      title: 'Job Market Forecasting',
      desc: 'Predict 10-year job market trends using data and analytics to make informed decisions.',
      delay: 0.3
    },
    {
      icon: FiZap,
      title: 'Startup Pathway',
      desc: 'For entrepreneurial students, design a roadmap to become a successful startup founder.',
      delay: 0.4
    },
    {
      icon: FiTrendingUp,
      title: 'Career Path Visualizer',
      desc: 'Map possible job opportunities from UG to future roles with clear progression paths.',
      delay: 0.5
    }
  ];

  return (
    <>
      <GlobalStyle />
      <Container>
        <GridPattern />
        <BackgroundBlob />
        <BackgroundBlob />
        <BackgroundBlob />

        <Navbar $scrolled={scrolled}>
          <NavContainer>
            <Logo onClick={() => window.location.href = '/'}>
              <span>CHOICE</span>
            </Logo>

            <NavLinks $isOpen={menuOpen}>
              <NavLink onClick={() => window.location.href = '/'}>Home</NavLink>
              <NavLink onClick={() => document.querySelector('#features')?.scrollIntoView({ behavior: 'smooth' })}>
                Features
              </NavLink>
              <NavLink onClick={() => window.location.href = '/pricing'}>Pricing</NavLink>
              <NavLink onClick={() => window.location.href = '/contact'}>Contact</NavLink>
            </NavLinks>

            <NavRight>
              <DashboardButton onClick={handleDashboard}>
                <FiLayout />
                <span>Dashboard</span>
              </DashboardButton>

              <CTAButton onClick={handleGetStarted}>
                Get Started
                <FiArrowRight />
              </CTAButton>

              <MenuButton onClick={() => setMenuOpen(!menuOpen)}>
                {menuOpen ? <FiX /> : <FiMenu />}
              </MenuButton>
            </NavRight>
          </NavContainer>
        </Navbar>

        <HeroSection>
          <HeroContent>
            <HeroLeft>
              <Badge>
                <FiZap />
                AI-Powered Career Planning
              </Badge>

              <HeroTitle>
                Your Future Starts <span className="gradient">Here</span>
              </HeroTitle>

              <HeroSubtitle>
                Navigate your post-+2 journey with confidence. Get personalized course recommendations, 
                college guidance, and a crystal-clear 10-year career roadmap powered by AI.
              </HeroSubtitle>

              <ButtonGroup>
                <PrimaryButton onClick={handleBuildRoadmap}>
                  Build My Roadmap
                  <FiArrowRight />
                </PrimaryButton>
                <SecondaryButton onClick={handleLearnMore}>
                  Learn More
                </SecondaryButton>
              </ButtonGroup>
            </HeroLeft>
          </HeroContent>
        </HeroSection>
        <FeaturesSection id="features">
          <SectionHeader>
            <SectionTitle>
              Everything You Need to <span className="highlight">Succeed</span>
            </SectionTitle>
            <SectionSubtitle>
              Comprehensive tools and insights to make informed decisions about your future
            </SectionSubtitle>
          </SectionHeader>

          <FeaturesGrid>
            {features.map((feature, index) => (
              <FeatureCard 
                key={index} 
                $delay={feature.delay}
                onClick={() => handleFeatureClick(feature.title)}
              >
                <FeatureIcon>
                  <feature.icon />
                </FeatureIcon>
                <FeatureTitle>{feature.title}</FeatureTitle>
                <FeatureDesc>{feature.desc}</FeatureDesc>
              </FeatureCard>
            ))}
          </FeaturesGrid>
        </FeaturesSection>

        <CTASection>
          <CTACard>
            <CTATitle>Ready to Design Your Future?</CTATitle>
            <CTAText>
              Join thousands of students who are taking control of their career journey. 
              Start building your personalized roadmap today - it's free to begin!
            </CTAText>
            <PrimaryButton onClick={handleStartJourney}>
              Start Your Journey
              <FiArrowRight />
            </PrimaryButton>
          </CTACard>
        </CTASection>
      </Container>
    </>
  );
}