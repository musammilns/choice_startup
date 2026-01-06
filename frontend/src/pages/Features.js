import React, { useState } from 'react';
import styled, { keyframes, createGlobalStyle } from 'styled-components';
import {FiArrowRight,FiZap,FiTarget,FiTrendingUp,FiMapPin,FiBookOpen,FiBarChart2,FiMenu,FiX,FiCheck} from 'react-icons/fi';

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
  from { opacity: 0; transform: translateY(40px); }
  to { opacity: 1; transform: translateY(0); }
`;

const float = keyframes`
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-20px); }
`;

const pulse = keyframes`
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.8; transform: scale(1.05); }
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
    top: 20%;
    right: 10%;
    width: 400px;
    height: 400px;
    background: #3b82f6;
    animation-delay: 2s;
  }
`;

const Navbar = styled.nav`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  background: rgba(15, 23, 42, 0.95);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(139, 92, 246, 0.1);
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
    animation: ${pulse} 3s ease-in-out infinite;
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
`;

const MenuButton = styled.button`
  display: none;
  background: none;
  border: none;
  color: white;
  font-size: 1.5rem;
  cursor: pointer;

  @media (max-width: 768px) {
    display: block;
  }
`;

const HeroSection = styled.section`
  position: relative;
  z-index: 10;
  padding: 8rem 2rem 4rem;
  text-align: center;
`;

const HeroTitle = styled.h1`
  font-size: clamp(2.5rem, 6vw, 4rem);
  font-weight: 900;
  line-height: 1.1;
  margin-bottom: 1.5rem;
  letter-spacing: -2px;
  animation: ${fadeInUp} 0.8s ease-out;
  
  .gradient {
    background: linear-gradient(135deg, #8b5cf6, #3b82f6, #ec4899);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }
`;

const HeroSubtitle = styled.p`
  font-size: 1.25rem;
  color: rgba(255, 255, 255, 0.7);
  margin-bottom: 2.5rem;
  line-height: 1.8;
  max-width: 800px;
  margin: 0 auto 3rem;
  animation: ${fadeInUp} 0.8s ease-out 0.2s both;
`;

const FeaturesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 2.5rem;
  max-width: 1400px;
  margin: 0 auto;
  padding: 4rem 2rem;
`;

const FeatureCard = styled.div`
  background: rgba(255, 255, 255, 0.03);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.05);
  border-radius: 24px;
  padding: 3rem;
  transition: all 0.4s;
  animation: ${fadeInUp} 0.6s ease-out both;
  animation-delay: ${props => props.$delay}s;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  
  &:before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 4px;
    background: linear-gradient(90deg, #8b5cf6, #3b82f6);
    transform: scaleX(0);
    transition: transform 0.4s;
  }
  
  &:hover {
    transform: translateY(-10px);
    background: rgba(255, 255, 255, 0.08);
    border-color: rgba(139, 92, 246, 0.3);
    box-shadow: 0 20px 60px rgba(139, 92, 246, 0.2);
    
    &:before {
      transform: scaleX(1);
    }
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
  font-size: 1.75rem;
  font-weight: 700;
  margin-bottom: 1rem;
  color: white;
`;

const FeatureDesc = styled.p`
  color: rgba(255, 255, 255, 0.6);
  line-height: 1.8;
  font-size: 1.05rem;
  margin-bottom: 1.5rem;
`;

const FeatureList = styled.ul`
  list-style: none;
  margin-top: 1.5rem;
  
  li {
    display: flex;
    align-items: flex-start;
    gap: 0.75rem;
    color: rgba(255, 255, 255, 0.7);
    margin-bottom: 0.75rem;
    font-size: 0.95rem;
    
    svg {
      color: #8b5cf6;
      flex-shrink: 0;
      margin-top: 2px;
    }
  }
`;

const CTASection = styled.section`
  position: relative;
  z-index: 10;
  padding: 6rem 2rem;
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
  animation: ${fadeInUp} 0.8s ease-out;
`;

const CTATitle = styled.h2`
  font-size: 2.5rem;
  font-weight: 800;
  margin-bottom: 1.5rem;
  letter-spacing: -1px;
`;

const CTAText = styled.p`
  font-size: 1.25rem;
  color: rgba(255, 255, 255, 0.7);
  margin-bottom: 3rem;
  line-height: 1.7;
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
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  transition: all 0.3s;
  box-shadow: 0 10px 30px rgba(139, 92, 246, 0.3);
  
  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 15px 40px rgba(139, 92, 246, 0.5);
  }
`;

export default function FeaturesPage() {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleFeatureClick = (featureTitle) => {
    const routes = {
      'UG Course Recommendations': '/ug-course',
      'College Guidance': '/college-guidance',
      '10-Year Career Roadmap': '/roadmap-designer',
      'Job Market Forecasting': '/job-market',
      'Startup Pathway': '/startup-pathway',
      'Career Path Visualizer': '/career-path'
    };
    window.location.href = routes[featureTitle] || '/';
  };

  const features = [
    { 
      icon: FiBookOpen, 
      title: 'UG Course Recommendations', 
      desc: 'Get AI-powered suggestions for undergraduate courses that align perfectly with your interests, skills, and career aspirations.',
      benefits: [
        'Personalized course matching based on aptitude',
        'Analysis of 500+ UG programs',
        'Career outcome predictions for each course',
        'Interest-skill alignment reports'
      ],
      delay: 0 
    },
    { 
      icon: FiMapPin, 
      title: 'College Guidance', 
      desc: 'Discover the best colleges and universities that match your academic goals, budget constraints, and location preferences.',
      benefits: [
        'Curated list of 500+ institutions',
        'Budget-friendly options with scholarships',
        'Campus culture and placement insights',
        'Admission probability calculator'
      ],
      delay: 0.1 
    },
    { 
      icon: FiTarget, 
      title: '10-Year Career Roadmap', 
      desc: 'Visualize your complete journey from +2 to your dream career with milestone-based planning and clear action steps.',
      benefits: [
        'Year-by-year career progression map',
        'Skill development timeline',
        'Certification and training milestones',
        'Salary growth projections'
      ],
      delay: 0.2 
    },
    { 
      icon: FiBarChart2, 
      title: 'Job Market Forecasting', 
      desc: 'Make informed decisions with data-driven predictions of job market trends, demand, and salary ranges for the next decade.',
      benefits: [
        '10-year industry growth analysis',
        'Emerging job role predictions',
        'Skill demand forecasting',
        'Regional job market insights'
      ],
      delay: 0.3 
    },
    { 
      icon: FiZap, 
      title: 'Startup Pathway', 
      desc: 'For aspiring entrepreneurs, get a tailored roadmap to build, launch, and scale your startup from ideation to success.',
      benefits: [
        'Entrepreneurship skill development path',
        'Funding and incubation guidance',
        'Market research and validation tools',
        'Mentor and network connections'
      ],
      delay: 0.4 
    },
    { 
      icon: FiTrendingUp, 
      title: 'Career Path Visualizer', 
      desc: 'Explore multiple career trajectories from your chosen UG course, understand role transitions, and plan strategic moves.',
      benefits: [
        'Interactive career progression trees',
        'Alternative path exploration',
        'Skills required for each transition',
        'Success stories and case studies'
      ],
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
        
        <Navbar>
          <NavContainer>
            <Logo onClick={() => window.location.href = '/'}>
              <FiZap size={28} />
              <span>CHOICE</span>
            </Logo>
            <NavLinks $isOpen={menuOpen}>
              <NavLink onClick={() => window.location.href = '/'}>Home</NavLink>
              <NavLink onClick={() => window.location.href = '/features'}>Features</NavLink>
              <NavLink onClick={() => window.location.href = '/premium'}>Pricing</NavLink>
              <NavLink onClick={() => window.location.href = '/contact'}>Contact</NavLink>
            </NavLinks>
            <CTAButton onClick={() => window.location.href = '/ug-course'}>
              Get Started <FiArrowRight size={18} />
            </CTAButton>
            <MenuButton onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <FiX /> : <FiMenu />}
            </MenuButton>
          </NavContainer>
        </Navbar>

        <HeroSection>
          <HeroTitle>
            Powerful Features to <span className="gradient">Shape Your Future</span>
          </HeroTitle>
          <HeroSubtitle>
            Everything you need to make informed decisions about your career journey, 
            powered by AI and backed by real-world data
          </HeroSubtitle>
        </HeroSection>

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
              <FeatureList>
                {feature.benefits.map((benefit, idx) => (
                  <li key={idx}>
                    <FiCheck size={18} />
                    <span>{benefit}</span>
                  </li>
                ))}
              </FeatureList>
            </FeatureCard>
          ))}
        </FeaturesGrid>

        <CTASection>
          <CTACard>
            <CTATitle>Ready to Explore Your Options?</CTATitle>
            <CTAText>
              Start with our UG Course Recommendations and discover the perfect path for your future. 
              It's free to begin and takes less than 5 minutes!
            </CTAText>
            <PrimaryButton onClick={() => window.location.href = '/ug-course'}>
              Start Your Journey <FiArrowRight size={20} />
            </PrimaryButton>
          </CTACard>
        </CTASection>
      </Container>
    </>
  );
}