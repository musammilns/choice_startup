import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import styled, { createGlobalStyle, keyframes } from 'styled-components';
import {FiArrowLeft,FiShield,FiFileText,FiMail,FiPhone,FiMapPin,FiCheck,FiAlertCircle,FiLock,FiEye,FiUsers,FiSettings,} from 'react-icons/fi';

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
  }
`;

const fadeIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const float = keyframes`
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
`;

const Container = styled.div`
  min-height: 100vh;
  background: ${props => props.$darkMode 
    ? 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #0f172a 100%)'
    : 'linear-gradient(135deg, #eff6ff 0%, #e0e7ff 50%, #faf5ff 100%)'
  };
  transition: background 0.5s ease;
`;

const Header = styled.header`
  position: sticky;
  top: 0;
  z-index: 100;
  background: ${props => props.$darkMode 
    ? 'rgba(15, 23, 42, 0.95)'
    : 'rgba(255, 255, 255, 0.95)'
  };
  backdrop-filter: blur(20px);
  border-bottom: 1px solid ${props => props.$darkMode 
    ? 'rgba(139, 92, 246, 0.2)'
    : 'rgba(139, 92, 246, 0.1)'
  };
  padding: 1.5rem 2rem;
`;

const HeaderContent = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const BackButton = styled.button`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.5rem;
  background: ${props => props.$darkMode 
    ? 'rgba(139, 92, 246, 0.2)'
    : 'rgba(139, 92, 246, 0.1)'
  };
  border: 1px solid ${props => props.$darkMode 
    ? 'rgba(139, 92, 246, 0.3)'
    : 'rgba(139, 92, 246, 0.2)'
  };
  border-radius: 50px;
  color: ${props => props.$darkMode ? '#a78bfa' : '#7c3aed'};
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    transform: translateX(-5px);
    background: ${props => props.$darkMode 
      ? 'rgba(139, 92, 246, 0.3)'
      : 'rgba(139, 92, 246, 0.2)'
    };
  }
`;

const Logo = styled.div`
  font-size: 1.5rem;
  font-weight: 800;
  background: linear-gradient(135deg, #8b5cf6, #3b82f6);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  cursor: pointer;
  transition: transform 0.3s ease;

  &:hover {
    transform: scale(1.05);
  }
`;

const Content = styled.div`
  max-width: 900px;
  margin: 0 auto;
  padding: 4rem 2rem;
  animation: ${fadeIn} 0.6s ease-out;
`;

const Hero = styled.div`
  text-align: center;
  margin-bottom: 4rem;
`;

const IconWrapper = styled.div`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 80px;
  height: 80px;
  background: linear-gradient(135deg, #8b5cf6, #3b82f6);
  border-radius: 20px;
  margin-bottom: 2rem;
  animation: ${float} 3s ease-in-out infinite;
  box-shadow: 0 10px 40px rgba(139, 92, 246, 0.3);

  svg {
    color: white;
  }
`;

const Title = styled.h1`
  font-size: clamp(2.5rem, 5vw, 4rem);
  font-weight: 900;
  color: ${props => props.$darkMode ? '#ffffff' : '#0f172a'};
  margin-bottom: 1rem;
  letter-spacing: -2px;
`;

const Subtitle = styled.p`
  font-size: 1.25rem;
  color: ${props => props.$darkMode ? '#d1d5db' : '#64748b'};
  max-width: 600px;
  margin: 0 auto;
  line-height: 1.6;
`;

const UpdateDate = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.5rem;
  background: ${props => props.$darkMode 
    ? 'rgba(139, 92, 246, 0.2)'
    : 'rgba(139, 92, 246, 0.1)'
  };
  border-radius: 50px;
  color: ${props => props.$darkMode ? '#a78bfa' : '#7c3aed'};
  font-weight: 600;
  margin-top: 1.5rem;
`;

const Section = styled.section`
  background: ${props => props.$darkMode 
    ? 'rgba(30, 27, 75, 0.5)'
    : 'rgba(255, 255, 255, 0.9)'
  };
  backdrop-filter: blur(20px);
  border-radius: 2rem;
  padding: 3rem;
  margin-bottom: 2rem;
  border: 2px solid ${props => props.$darkMode 
    ? 'rgba(139, 92, 246, 0.2)'
    : 'rgba(139, 92, 246, 0.1)'
  };
  transition: all 0.3s ease;

  &:hover {
    border-color: ${props => props.$darkMode 
      ? 'rgba(139, 92, 246, 0.4)'
      : 'rgba(139, 92, 246, 0.2)'
    };
    transform: translateY(-5px);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
  }

  @media (max-width: 768px) {
    padding: 2rem 1.5rem;
  }
`;

const SectionTitle = styled.h2`
  font-size: 1.75rem;
  font-weight: 800;
  color: ${props => props.$darkMode ? '#ffffff' : '#0f172a'};
  margin-bottom: 1.5rem;
  display: flex;
  align-items: center;
  gap: 0.75rem;

  svg {
    color: #8b5cf6;
  }
`;

const SectionContent = styled.div`
  color: ${props => props.$darkMode ? '#d1d5db' : '#475569'};
  font-size: 1.05rem;
  line-height: 1.8;

  p {
    margin-bottom: 1.25rem;
  }

  strong {
    color: ${props => props.$darkMode ? '#ffffff' : '#0f172a'};
    font-weight: 700;
  }

  ul, ol {
    margin: 1.5rem 0;
    padding-left: 2rem;
  }

  li {
    margin-bottom: 1rem;
    padding-left: 0.5rem;
  }

  a {
    color: #8b5cf6;
    text-decoration: underline;
    font-weight: 600;
    transition: color 0.3s ease;

    &:hover {
      color: #7c3aed;
    }
  }
`;

const HighlightBox = styled.div`
  background: ${props => props.$darkMode 
    ? 'rgba(59, 130, 246, 0.1)'
    : 'rgba(59, 130, 246, 0.05)'
  };
  border-left: 4px solid #3b82f6;
  padding: 1.5rem;
  margin: 2rem 0;
  border-radius: 0.5rem;

  p {
    margin: 0;
    color: ${props => props.$darkMode ? '#93c5fd' : '#1e40af'};
    font-weight: 600;
  }
`;

const ContactCard = styled.div`
  background: linear-gradient(135deg, #8b5cf6, #3b82f6);
  border-radius: 1.5rem;
  padding: 2.5rem;
  margin-top: 3rem;
  color: white;
  text-align: center;
`;

const ContactTitle = styled.h3`
  font-size: 1.75rem;
  font-weight: 800;
  margin-bottom: 1rem;
`;

const ContactInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-top: 2rem;

  @media (min-width: 768px) {
    flex-direction: row;
    justify-content: center;
    gap: 2rem;
  }
`;

const ContactItem = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  font-weight: 600;

  svg {
    flex-shrink: 0;
  }

  a {
    color: white;
    text-decoration: none;
    transition: opacity 0.3s ease;

    &:hover {
      opacity: 0.8;
    }
  }
`;

const TableOfContents = styled.div`
  background: ${props => props.$darkMode 
    ? 'rgba(30, 27, 75, 0.5)'
    : 'rgba(255, 255, 255, 0.9)'
  };
  backdrop-filter: blur(20px);
  border-radius: 1.5rem;
  padding: 2rem;
  margin-bottom: 3rem;
  border: 2px solid ${props => props.$darkMode 
    ? 'rgba(139, 92, 246, 0.2)'
    : 'rgba(139, 92, 246, 0.1)'
  };
`;

const TOCTitle = styled.h3`
  font-size: 1.25rem;
  font-weight: 800;
  color: ${props => props.$darkMode ? '#ffffff' : '#0f172a'};
  margin-bottom: 1rem;
`;

const TOCList = styled.ul`
  list-style: none;
  padding: 0;
`;

const TOCItem = styled.li`
  padding: 0.75rem 0;
  cursor: pointer;
  color: ${props => props.$darkMode ? '#d1d5db' : '#64748b'};
  font-weight: 600;
  transition: all 0.3s ease;
  border-bottom: 1px solid ${props => props.$darkMode 
    ? 'rgba(139, 92, 246, 0.1)'
    : 'rgba(139, 92, 246, 0.05)'
  };

  &:hover {
    color: #8b5cf6;
    transform: translateX(10px);
  }

  &:last-child {
    border-bottom: none;
  }
`;

// Terms of Service Page Component
export function TermsOfService() {
  const navigate = useNavigate();
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const savedSettings = localStorage.getItem('decoContactSettings');
    if (savedSettings) {
      try {
        const settings = JSON.parse(savedSettings);
        setDarkMode(settings.darkMode || false);
      } catch (e) {
        console.error('Failed to parse settings');
      }
    }
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <GlobalStyle />
      <Container $darkMode={darkMode}>
        <Header $darkMode={darkMode}>
          <HeaderContent>
            <BackButton onClick={() => navigate(-1)} $darkMode={darkMode}>
              <FiArrowLeft size={20} />
              Back
            </BackButton>
            <Logo onClick={() => navigate('/')}>CHOICE</Logo>
            <div style={{ width: '100px' }} />
          </HeaderContent>
        </Header>

        <Content>
          <Hero>
            <IconWrapper>
              <FiFileText size={40} />
            </IconWrapper>
            <Title $darkMode={darkMode}>Terms of Service</Title>
            <Subtitle $darkMode={darkMode}>
              Please read these terms carefully before using CHOICE's services
            </Subtitle>
            <UpdateDate $darkMode={darkMode}>
              <FiCheck size={18} />
              Last Updated: November 16, 2025
            </UpdateDate>
          </Hero>

          <TableOfContents $darkMode={darkMode}>
            <TOCTitle $darkMode={darkMode}>Table of Contents</TOCTitle>
            <TOCList>
              <TOCItem onClick={() => scrollToSection('acceptance')} $darkMode={darkMode}>
                1. Acceptance of Terms
              </TOCItem>
              <TOCItem onClick={() => scrollToSection('services')} $darkMode={darkMode}>
                2. Description of Services
              </TOCItem>
              <TOCItem onClick={() => scrollToSection('eligibility')} $darkMode={darkMode}>
                3. User Eligibility
              </TOCItem>
              <TOCItem onClick={() => scrollToSection('accounts')} $darkMode={darkMode}>
                4. User Accounts
              </TOCItem>
              <TOCItem onClick={() => scrollToSection('conduct')} $darkMode={darkMode}>
                5. User Conduct
              </TOCItem>
              <TOCItem onClick={() => scrollToSection('payment')} $darkMode={darkMode}>
                6. Payment & Subscriptions
              </TOCItem>
              <TOCItem onClick={() => scrollToSection('intellectual')} $darkMode={darkMode}>
                7. Intellectual Property
              </TOCItem>
              <TOCItem onClick={() => scrollToSection('limitation')} $darkMode={darkMode}>
                8. Limitation of Liability
              </TOCItem>
              <TOCItem onClick={() => scrollToSection('termination')} $darkMode={darkMode}>
                9. Termination
              </TOCItem>
              <TOCItem onClick={() => scrollToSection('contact')} $darkMode={darkMode}>
                10. Contact Information
              </TOCItem>
            </TOCList>
          </TableOfContents>

          <Section id="acceptance" $darkMode={darkMode}>
            <SectionTitle $darkMode={darkMode}>
              <FiCheck />
              1. Acceptance of Terms
            </SectionTitle>
            <SectionContent $darkMode={darkMode}>
              <p>
                By accessing and using Deco's platform (the "Service"), you accept and agree to be bound by these Terms of Service ("Terms"). If you do not agree to these Terms, please do not use our Service.
              </p>
              <p>
                These Terms constitute a legally binding agreement between you and <strong>Choice Startup</strong> ("Deco", "we", "us", or "our"), the operator of the Deco career guidance platform.
              </p>
              <HighlightBox $darkMode={darkMode}>
                <p>
                  <strong>Important:</strong> By clicking "I Accept" or by using our Service, you acknowledge that you have read, understood, and agree to be bound by these Terms.
                </p>
              </HighlightBox>
            </SectionContent>
          </Section>

          <Section id="services" $darkMode={darkMode}>
            <SectionTitle $darkMode={darkMode}>
              <FiSettings />
              2. Description of Services
            </SectionTitle>
            <SectionContent $darkMode={darkMode}>
              <p>
                CHOICE is an AI-powered career guidance platform designed to help students completing +2 (high school) design a personalized 10-year career roadmap. Our services include:
              </p>
              <ul>
                <li><strong>UG Course Recommendations:</strong> AI-driven suggestions based on your interests, skills, and aptitude</li>
                <li><strong>College Guidance:</strong> Curated institution options aligned with your career goals</li>
                <li><strong>Career Path Visualization:</strong> Interactive mapping of job opportunities from UG to future roles</li>
                <li><strong>Job Market Forecasting:</strong> 10-year job market trend predictions using data analytics</li>
                <li><strong>Startup Pathway:</strong> Entrepreneurial roadmap for aspiring founders</li>
                <li><strong>Personalized Roadmap Designer:</strong> Step-by-step 10-year journey tailored to each student</li>
              </ul>
              <p>
                We offer both <strong>free basic features</strong> and <strong>premium subscription plans</strong> with advanced AI-driven guidance.
              </p>
            </SectionContent>
          </Section>

          <Section id="eligibility" $darkMode={darkMode}>
            <SectionTitle $darkMode={darkMode}>
              <FiUsers />
              3. User Eligibility
            </SectionTitle>
            <SectionContent $darkMode={darkMode}>
              <p>
                To use CHOICE's Service, you must meet the following criteria:
              </p>
              <ul>
                <li>You must be at least <strong>13 years old</strong> or have parental/guardian consent</li>
                <li>You must provide accurate and complete registration information</li>
                <li>You must not be prohibited from using the Service under applicable laws</li>
                <li>Students under 18 require parental consent for premium subscriptions</li>
              </ul>
              <HighlightBox $darkMode={darkMode}>
                <p>
                  <strong>For Students Under 18:</strong> By using our Service, you confirm that your parent or legal guardian has reviewed and agreed to these Terms on your behalf.
                </p>
              </HighlightBox>
            </SectionContent>
          </Section>

          <Section id="accounts" $darkMode={darkMode}>
            <SectionTitle $darkMode={darkMode}>
              <FiLock />
              4. User Accounts
            </SectionTitle>
            <SectionContent $darkMode={darkMode}>
              <p>
                <strong>Account Creation:</strong> To access certain features, you must create an account by providing accurate information including your name, email address, and other requested details.
              </p>
              <p>
                <strong>Account Security:</strong> You are responsible for:
              </p>
              <ul>
                <li>Maintaining the confidentiality of your password</li>
                <li>All activities that occur under your account</li>
                <li>Notifying us immediately of any unauthorized access</li>
              </ul>
              <p>
                <strong>Account Information:</strong> You agree to provide accurate, current, and complete information and to update it as necessary to maintain its accuracy.
              </p>
            </SectionContent>
          </Section>

          <Section id="conduct" $darkMode={darkMode}>
            <SectionTitle $darkMode={darkMode}>
              <FiAlertCircle />
              5. User Conduct
            </SectionTitle>
            <SectionContent $darkMode={darkMode}>
              <p>
                You agree <strong>NOT</strong> to:
              </p>
              <ul>
                <li>Use the Service for any illegal or unauthorized purpose</li>
                <li>Violate any laws in your jurisdiction</li>
                <li>Transmit viruses, malware, or any malicious code</li>
                <li>Attempt to gain unauthorized access to our systems</li>
                <li>Impersonate any person or entity</li>
                <li>Harass, abuse, or harm other users</li>
                <li>Scrape, copy, or reproduce our content without permission</li>
                <li>Use bots or automated systems to access the Service</li>
                <li>Share your account credentials with others</li>
              </ul>
              <HighlightBox $darkMode={darkMode}>
                <p>
                  <strong>Violation Warning:</strong> Any violation of these conduct rules may result in immediate termination of your account without refund.
                </p>
              </HighlightBox>
            </SectionContent>
          </Section>

          <Section id="payment" $darkMode={darkMode}>
            <SectionTitle $darkMode={darkMode}>
              <FiCheck />
              6. Payment & Subscriptions
            </SectionTitle>
            <SectionContent $darkMode={darkMode}>
              <p>
                <strong>Free Services:</strong> Basic career roadmap features are available at no cost.
              </p>
              <p>
                <strong>Premium Subscriptions:</strong>
              </p>
              <ul>
                <li>Monthly Plan: ₹499/month</li>
                <li>Annual Plan: Discounted pricing available</li>
                <li>Institutional Plans: Custom pricing for schools/colleges</li>
              </ul>
              <p>
                <strong>Billing:</strong>
              </p>
              <ul>
                <li>Subscriptions auto-renew unless cancelled</li>
                <li>You will be charged at the beginning of each billing cycle</li>
                <li>All fees are in Indian Rupees (INR) and non-refundable except as required by law</li>
              </ul>
              <p>
                <strong>Cancellation:</strong> You may cancel your subscription at any time. Cancellation takes effect at the end of the current billing period.
              </p>
              <p>
                <strong>Refund Policy:</strong>
              </p>
              <ul>
                <li>7-day money-back guarantee for first-time subscribers</li>
                <li>No refunds for partially used billing periods</li>
                <li>Refunds processed within 10-15 business days</li>
              </ul>
            </SectionContent>
          </Section>

          <Section id="intellectual" $darkMode={darkMode}>
            <SectionTitle $darkMode={darkMode}>
              <FiShield />
              7. Intellectual Property
            </SectionTitle>
            <SectionContent $darkMode={darkMode}>
              <p>
                <strong>Ownership:</strong> All content, features, and functionality of the Service, including but not limited to text, graphics, logos, icons, images, audio clips, video clips, data compilations, software, and the AI algorithms, are the exclusive property of Deco and are protected by copyright, trademark, and other intellectual property laws.
              </p>
              <p>
                <strong>Limited License:</strong> We grant you a limited, non-exclusive, non-transferable license to access and use the Service for personal, non-commercial purposes.
              </p>
              <p>
                <strong>User Content:</strong> By submitting content to Deco (e.g., profile information, questions, feedback), you grant us a worldwide, royalty-free license to use, reproduce, and display such content solely for providing and improving our Service.
              </p>
            </SectionContent>
          </Section>

          <Section id="limitation" $darkMode={darkMode}>
            <SectionTitle $darkMode={darkMode}>
              <FiAlertCircle />
              8. Limitation of Liability
            </SectionTitle>
            <SectionContent $darkMode={darkMode}>
              <p>
                <strong>Disclaimer:</strong> Deco provides career guidance and educational information. We do not guarantee:
              </p>
              <ul>
                <li>Job placement or admission to specific colleges</li>
                <li>Specific career outcomes or salary levels</li>
                <li>100% accuracy of market predictions or AI recommendations</li>
              </ul>
              <HighlightBox $darkMode={darkMode}>
                <p>
                  <strong>Important Notice:</strong> Career decisions are ultimately your responsibility. Deco's recommendations are advisory in nature and should be considered alongside other factors and professional advice.
                </p>
              </HighlightBox>
              <p>
                <strong>Limitation:</strong> To the maximum extent permitted by law, Deco shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including loss of profits, data, or other intangibles, arising from your use of the Service.
              </p>
              <p>
                <strong>Maximum Liability:</strong> Our total liability to you for any claim arising from your use of the Service is limited to the amount you paid us in the 12 months preceding the claim.
              </p>
            </SectionContent>
          </Section>

          <Section id="termination" $darkMode={darkMode}>
            <SectionTitle $darkMode={darkMode}>
              <FiAlertCircle />
              9. Termination
            </SectionTitle>
            <SectionContent $darkMode={darkMode}>
              <p>
                <strong>By You:</strong> You may terminate your account at any time through your account settings or by contacting us.
              </p>
              <p>
                <strong>By Us:</strong> We reserve the right to suspend or terminate your account immediately, without prior notice, if you:
              </p>
              <ul>
                <li>Violate these Terms</li>
                <li>Engage in fraudulent or illegal activities</li>
                <li>Abuse our Service or other users</li>
                <li>Fail to pay applicable fees</li>
              </ul>
              <p>
                <strong>Effect of Termination:</strong> Upon termination, your right to use the Service ceases immediately. All provisions that should reasonably survive termination shall survive, including ownership provisions, warranty disclaimers, and limitations of liability.
              </p>
            </SectionContent>
          </Section>

          <Section id="contact" $darkMode={darkMode}>
            <SectionTitle $darkMode={darkMode}>
              <FiMail />
              10. Modifications to Terms
            </SectionTitle>
            <SectionContent $darkMode={darkMode}>
              <p>
                <strong>Updates:</strong> We reserve the right to modify these Terms at any time. We will notify you of material changes via:
              </p>
              <ul>
                <li>Email notification to your registered address</li>
                <li>Prominent notice on our website</li>
                <li>In-app notification</li>
              </ul>
              <p>
                <strong>Acceptance:</strong> Your continued use of the Service after changes constitutes acceptance of the modified Terms.
              </p>
              <p>
                <strong>Governing Law:</strong> These Terms are governed by the laws of India. Any disputes shall be subject to the exclusive jurisdiction of the courts in Thiruvananthapuram, Kerala.
              </p>
            </SectionContent>
          </Section>

          <ContactCard>
            <ContactTitle>Questions About Our Terms?</ContactTitle>
            <p>If you have any questions or concerns about these Terms of Service, please don't hesitate to contact us.</p>
            <ContactInfo>
              <ContactItem>
                <FiMail />
                <a href="mailto:choicestartup.official@gmail.com">choicestartup.official@gmail.com</a>
              </ContactItem>
              <ContactItem>
                <FiPhone />
                <a href="tel:+919656443092">+91 9656443092</a>
              </ContactItem>
              <ContactItem>
                <FiMapPin />
                Kallara, Trivandrum, Kerala
              </ContactItem>
            </ContactInfo>
          </ContactCard>
        </Content>
      </Container>
    </>
  );
}

// Privacy Policy Page Component
export function PrivacyPolicy() {
  const navigate = useNavigate();
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const savedSettings = localStorage.getItem('decoContactSettings');
    if (savedSettings) {
      try {
        const settings = JSON.parse(savedSettings);
        setDarkMode(settings.darkMode || false);
      } catch (e) {
        console.error('Failed to parse settings');
      }
    }
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <GlobalStyle />
      <Container $darkMode={darkMode}>
        <Header $darkMode={darkMode}>
          <HeaderContent>
            <BackButton onClick={() => navigate(-1)} $darkMode={darkMode}>
              <FiArrowLeft size={20} />
              Back
            </BackButton>
            <Logo onClick={() => navigate('/')}>CHOICE</Logo>
            <div style={{ width: '100px' }} /> 
          </HeaderContent>
        </Header>

        <Content>
          <Hero>
            <IconWrapper>
              <FiShield size={40} />
            </IconWrapper>
            <Title $darkMode={darkMode}>Privacy Policy</Title>
            <Subtitle $darkMode={darkMode}>
              Your privacy is important to us. Learn how we collect, use, and protect your data.
            </Subtitle>
            <UpdateDate $darkMode={darkMode}>
              <FiCheck size={18} />
              Last Updated: November 16, 2025
            </UpdateDate>
          </Hero>

          <TableOfContents $darkMode={darkMode}>
            <TOCTitle $darkMode={darkMode}>Table of Contents</TOCTitle>
            <TOCList>
              <TOCItem onClick={() => scrollToSection('introduction')} $darkMode={darkMode}>
                1. Introduction
              </TOCItem>
              <TOCItem onClick={() => scrollToSection('collection')} $darkMode={darkMode}>
                2. Information We Collect
              </TOCItem>
              <TOCItem onClick={() => scrollToSection('usage')} $darkMode={darkMode}>
                3. How We Use Your Information
              </TOCItem>
              <TOCItem onClick={() => scrollToSection('sharing')} $darkMode={darkMode}>
                4. Information Sharing
              </TOCItem>
              <TOCItem onClick={() => scrollToSection('security')} $darkMode={darkMode}>
                5. Data Security
              </TOCItem>
              <TOCItem onClick={() => scrollToSection('rights')} $darkMode={darkMode}>
                6. Your Rights
              </TOCItem>
              <TOCItem onClick={() => scrollToSection('cookies')} $darkMode={darkMode}>
                7. Cookies & Tracking
              </TOCItem>
              <TOCItem onClick={() => scrollToSection('children')} $darkMode={darkMode}>
                8. Children's Privacy
              </TOCItem>
              <TOCItem onClick={() => scrollToSection('changes')} $darkMode={darkMode}>
                9. Changes to Policy
              </TOCItem>
              <TOCItem onClick={() => scrollToSection('contact-privacy')} $darkMode={darkMode}>
                10. Contact Us
              </TOCItem>
            </TOCList>
          </TableOfContents>

          <Section id="introduction" $darkMode={darkMode}>
            <SectionTitle $darkMode={darkMode}>
              <FiShield />
              1. Introduction
            </SectionTitle>
            <SectionContent $darkMode={darkMode}>
              <p>
                Welcome to CHOICE's Privacy Policy. This policy describes how <strong>Choice Startup</strong> ( "we", "us", or "our") collects, uses, discloses, and protects your personal information when you use our career guidance platform.
              </p>
              <p>
                We are committed to protecting your privacy and ensuring the security of your personal data. By using CHOICE's Service, you agree to the collection and use of information in accordance with this Privacy Policy.
              </p>
              <HighlightBox $darkMode={darkMode}>
                <p>
                  <strong>Key Commitment:</strong> We will never sell your personal information to third parties. Your data is used solely to provide and improve our career guidance services.
                </p>
              </HighlightBox>
            </SectionContent>
          </Section>

          <Section id="collection" $darkMode={darkMode}>
            <SectionTitle $darkMode={darkMode}>
              <FiEye />
              2. Information We Collect
            </SectionTitle>
            <SectionContent $darkMode={darkMode}>
              <p>
                We collect several types of information to provide and improve our Service:
              </p>
              
              <p><strong>A. Personal Information You Provide:</strong></p>
              <ul>
                <li><strong>Account Information:</strong> Name, email address, phone number, date of birth</li>
                <li><strong>Educational Information:</strong> Academic records, stream (+2 subjects), marks, interests, skills</li>
                <li><strong>Career Preferences:</strong> Career goals, preferred industries, location preferences</li>
                <li><strong>Assessment Data:</strong> Responses to aptitude tests, personality assessments, career quizzes</li>
                <li><strong>Payment Information:</strong> Billing details (processed securely through third-party payment gateways)</li>
                <li><strong>Communication Data:</strong> Messages you send us, feedback, support requests</li>
              </ul>

              <p><strong>B. Automatically Collected Information:</strong></p>
              <ul>
                <li><strong>Usage Data:</strong> Pages visited, features used, time spent, click patterns</li>
                <li><strong>Device Information:</strong> IP address, browser type, operating system, device identifiers</li>
                <li><strong>Location Data:</strong> General location (city/state) based on IP address</li>
                <li><strong>Cookies & Tracking:</strong> Session information, preferences, authentication tokens</li>
              </ul>

              <p><strong>C. Information from Third Parties:</strong></p>
              <ul>
                <li><strong>Social Login:</strong> If you sign up via Google, we receive basic profile information</li>
                <li><strong>Educational Institutions:</strong> If your school/college partners with us, they may provide enrollment data</li>
                <li><strong>Analytics Providers:</strong> Aggregated usage statistics to improve our Service</li>
              </ul>

              <HighlightBox $darkMode={darkMode}>
                <p>
                  <strong>Student Privacy:</strong> For users under 18, we collect minimal information and require parental consent for premium features.
                </p>
              </HighlightBox>
            </SectionContent>
          </Section>

          <Section id="usage" $darkMode={darkMode}>
            <SectionTitle $darkMode={darkMode}>
              <FiSettings />
              3. How We Use Your Information
            </SectionTitle>
            <SectionContent $darkMode={darkMode}>
              <p>
                We use your information for the following purposes:
              </p>

              <p><strong>A. Service Delivery:</strong></p>
              <ul>
                <li>Create and manage your account</li>
                <li>Generate personalized career roadmaps using AI</li>
                <li>Recommend UG courses, colleges, and career paths</li>
                <li>Provide job market forecasts and trend analysis</li>
                <li>Deliver startup guidance and entrepreneurship resources</li>
                <li>Process your subscription payments</li>
              </ul>

              <p><strong>B. Communication:</strong></p>
              <ul>
                <li>Send you important updates about your account</li>
                <li>Respond to your inquiries and support requests</li>
                <li>Provide customer service and technical assistance</li>
                <li>Send educational content and career tips (with your consent)</li>
                <li>Notify you of new features and improvements</li>
              </ul>

              <p><strong>C. Improvement & Analytics:</strong></p>
              <ul>
                <li>Analyze usage patterns to improve our AI algorithms</li>
                <li>Monitor and analyze platform performance</li>
                <li>Conduct research to develop new features</li>
                <li>Test and optimize user experience</li>
                <li>Generate anonymized statistics and insights</li>
              </ul>

              <p><strong>D. Safety & Legal:</strong></p>
              <ul>
                <li>Prevent fraud and abuse</li>
                <li>Enforce our Terms of Service</li>
                <li>Comply with legal obligations</li>
                <li>Protect our rights and property</li>
                <li>Respond to law enforcement requests</li>
              </ul>
            </SectionContent>
          </Section>

          <Section id="sharing" $darkMode={darkMode}>
            <SectionTitle $darkMode={darkMode}>
              <FiUsers />
              4. Information Sharing
            </SectionTitle>
            <SectionContent $darkMode={darkMode}>
              <p>
                We do <strong>NOT</strong> sell your personal information. We may share your information only in the following limited circumstances:
              </p>

              <p><strong>A. Service Providers:</strong></p>
              <ul>
                <li><strong>Payment Processors:</strong> Razorpay, Stripe for secure payment processing</li>
                <li><strong>Cloud Hosting:</strong> AWS, Google Cloud for data storage and infrastructure</li>
                <li><strong>Email Services:</strong> SendGrid, AWS SES for transactional emails</li>
                <li><strong>Analytics:</strong> Google Analytics, Mixpanel for usage insights (anonymized data)</li>
                <li><strong>Customer Support:</strong> Zendesk, Intercom for support ticket management</li>
              </ul>

              <p><strong>B. Educational Institutions:</strong></p>
              <ul>
                <li>If your school/college partners with us, we may share aggregated, anonymized data</li>
                <li>Individual student data shared only with explicit consent</li>
              </ul>

              <p><strong>C. Legal Requirements:</strong></p>
              <ul>
                <li>When required by law, court order, or government request</li>
                <li>To protect our rights, property, or safety</li>
                <li>To prevent fraud or security threats</li>
              </ul>

              <p><strong>D. Business Transfers:</strong></p>
              <ul>
                <li>In the event of a merger, acquisition, or sale of assets, your data may be transferred</li>
                <li>You will be notified before your data is transferred and subject to a different Privacy Policy</li>
              </ul>

              <HighlightBox $darkMode={darkMode}>
                <p>
                  <strong>Your Control:</strong> All third-party service providers are contractually obligated to protect your data and use it only for the specified purposes.
                </p>
              </HighlightBox>
            </SectionContent>
          </Section>

          <Section id="security" $darkMode={darkMode}>
            <SectionTitle $darkMode={darkMode}>
              <FiLock />
              5. Data Security
            </SectionTitle>
            <SectionContent $darkMode={darkMode}>
              <p>
                We implement industry-standard security measures to protect your personal information:
              </p>

              <p><strong>Technical Safeguards:</strong></p>
              <ul>
                <li><strong>Encryption:</strong> All data transmitted using SSL/TLS encryption (HTTPS)</li>
                <li><strong>Secure Storage:</strong> Data at rest encrypted using AES-256</li>
                <li><strong>Access Controls:</strong> Role-based access with multi-factor authentication</li>
                <li><strong>Firewalls:</strong> Network-level protection against unauthorized access</li>
                <li><strong>Regular Audits:</strong> Security assessments and vulnerability testing</li>
              </ul>

              <p><strong>Organizational Measures:</strong></p>
              <ul>
                <li>Employee training on data protection and privacy</li>
                <li>Strict access policies limiting who can view your data</li>
                <li>Confidentiality agreements with all team members</li>
                <li>Incident response plan for data breaches</li>
              </ul>

              <p><strong>Data Retention:</strong></p>
              <ul>
                <li>We retain your data only as long as necessary to provide our Service</li>
                <li>Account data deleted within 90 days of account closure</li>
                <li>Anonymized data may be retained indefinitely for analytics</li>
                <li>Legal obligations may require longer retention periods</li>
              </ul>

              <HighlightBox $darkMode={darkMode}>
                <p>
                  <strong>Data Breach Notification:</strong> In the unlikely event of a data breach affecting your information, we will notify you within 72 hours via email and in-app notification.
                </p>
              </HighlightBox>
            </SectionContent>
          </Section>

          <Section id="rights" $darkMode={darkMode}>
            <SectionTitle $darkMode={darkMode}>
              <FiCheck />
              6. Your Rights
            </SectionTitle>
            <SectionContent $darkMode={darkMode}>
              <p>
                You have the following rights regarding your personal data:
              </p>

              <p><strong>A. Access & Portability:</strong></p>
              <ul>
                <li><strong>Access:</strong> Request a copy of all personal data we hold about you</li>
                <li><strong>Download:</strong> Export your data in a machine-readable format (JSON, CSV)</li>
                <li><strong>Review:</strong> View your profile, assessment results, and roadmap data anytime</li>
              </ul>

              <p><strong>B. Correction & Updates:</strong></p>
              <ul>
                <li><strong>Edit Profile:</strong> Update your personal information through account settings</li>
                <li><strong>Correct Errors:</strong> Request correction of inaccurate or incomplete data</li>
                <li><strong>Update Preferences:</strong> Change your career goals, interests, and preferences</li>
              </ul>

              <p><strong>C. Deletion & Restriction:</strong></p>
              <ul>
                <li><strong>Delete Account:</strong> Request complete deletion of your account and data</li>
                <li><strong>Right to Be Forgotten:</strong> Request erasure of specific information</li>
                <li><strong>Restrict Processing:</strong> Limit how we use your data</li>
              </ul>

              <p><strong>D. Marketing & Communication:</strong></p>
              <ul>
                <li><strong>Opt-Out:</strong> Unsubscribe from marketing emails anytime</li>
                <li><strong>Manage Notifications:</strong> Control push notifications and alerts</li>
                <li><strong>Communication Preferences:</strong> Choose which types of emails you receive</li>
              </ul>

              <p><strong>E. Objection & Complaint:</strong></p>
              <ul>
                <li><strong>Object to Processing:</strong> Contest how we use your data</li>
                <li><strong>Withdraw Consent:</strong> Revoke previously given permissions</li>
                <li><strong>File Complaint:</strong> Contact data protection authorities if concerns not addressed</li>
              </ul>

              <p><strong>How to Exercise Your Rights:</strong></p>
              <ul>
                <li>Email us at: <a href="mailto:choicestartup.official@gmail.com">choicestartup.official@gmail.com</a></li>
                <li>Use the "Privacy Settings" in your account dashboard</li>
                <li>Contact our support team via phone or WhatsApp</li>
              </ul>

              <HighlightBox $darkMode={darkMode}>
                <p>
                  <strong>Response Time:</strong> We will respond to your data rights requests within 30 days. Complex requests may take up to 60 days with notification of the delay.
                </p>
              </HighlightBox>
            </SectionContent>
          </Section>

          <Section id="cookies" $darkMode={darkMode}>
            <SectionTitle $darkMode={darkMode}>
              <FiSettings />
              7. Cookies & Tracking Technologies
            </SectionTitle>
            <SectionContent $darkMode={darkMode}>
              <p>
                We use cookies and similar tracking technologies to enhance your experience:
              </p>

              <p><strong>Types of Cookies We Use:</strong></p>
              <ul>
                <li><strong>Essential Cookies:</strong> Required for basic functionality (login, security)</li>
                <li><strong>Performance Cookies:</strong> Help us understand how you use our platform</li>
                <li><strong>Functional Cookies:</strong> Remember your preferences and settings</li>
                <li><strong>Analytics Cookies:</strong> Track usage patterns for improvement</li>
              </ul>

              <p><strong>Third-Party Cookies:</strong></p>
              <ul>
                <li>Google Analytics (usage statistics)</li>
                <li>Social media plugins (if you interact with share buttons)</li>
                <li>Payment gateway cookies (for secure transactions)</li>
              </ul>

              <p><strong>Managing Cookies:</strong></p>
              <ul>
                <li>Control cookies through your browser settings</li>
                <li>Use our Cookie Preference Center</li>
                <li>Opt-out of analytics cookies anytime</li>
                <li>Note: Disabling essential cookies may affect functionality</li>
              </ul>
            </SectionContent>
          </Section>

          <Section id="children" $darkMode={darkMode}>
            <SectionTitle $darkMode={darkMode}>
              <FiUsers />
              8. Children's Privacy (Under 18)
            </SectionTitle>
            <SectionContent $darkMode={darkMode}>
              <p>
                Deco is designed for students, many of whom are under 18. We take special care to protect young users:
              </p>

              <p><strong>Parental Consent:</strong></p>
              <ul>
                <li>Users under 13 require explicit parental consent</li>
                <li>Premium subscriptions for users under 18 require parental approval</li>
                <li>Parents can review and manage their child's account</li>
              </ul>

              <p><strong>Data Minimization:</strong></p>
              <ul>
                <li>We collect only essential information for career guidance</li>
                <li>No behavioral advertising targeted at minors</li>
                <li>No sharing of minor's data for marketing purposes</li>
              </ul>

              <p><strong>Parental Rights:</strong></p>
              <ul>
                <li>Review all data collected about their child</li>
                <li>Request deletion of their child's account</li>
                <li>Revoke consent for data processing</li>
                <li>Receive notifications about policy changes</li>
              </ul>

              <HighlightBox $darkMode={darkMode}>
                <p>
                  <strong>For Parents:</strong> If you have questions about your child's data, contact us at <a href="mailto:parentschoiceofficial@gmail.com">parentschoiceofficial@gmail.com</a>
                </p>
              </HighlightBox>
            </SectionContent>
          </Section>

          <Section id="changes" $darkMode={darkMode}>
            <SectionTitle $darkMode={darkMode}>
              <FiAlertCircle />
              9. Changes to This Privacy Policy
            </SectionTitle>
            <SectionContent $darkMode={darkMode}>
              <p>
                We may update this Privacy Policy from time to time to reflect changes in our practices or for legal reasons.
              </p>

              <p><strong>Notification of Changes:</strong></p>
              <ul>
                <li>Email notification for material changes</li>
                <li>Prominent notice on our website and app</li>
                <li>Updated "Last Modified" date at the top of this policy</li>
                <li>30-day notice period before changes take effect</li>
              </ul>

              <p><strong>Your Choices:</strong></p>
              <ul>
                <li>Review changes and decide whether to continue using our Service</li>
                <li>Object to new practices by contacting us</li>
                <li>Delete your account if you disagree with changes</li>
              </ul>

              <p>
                <strong>Continued Use:</strong> Your continued use of Deco after changes take effect constitutes acceptance of the updated Privacy Policy.
              </p>
            </SectionContent>
          </Section>

          <Section id="contact-privacy" $darkMode={darkMode}>
            <SectionTitle $darkMode={darkMode}>
              <FiMail />
              10. Contact Us About Privacy
            </SectionTitle>
            <SectionContent $darkMode={darkMode}>
              <p>
                If you have questions, concerns, or requests regarding this Privacy Policy or how we handle your data:
              </p>

              <p><strong>Data Protection Officer:</strong></p>
              <ul>
                <li><strong>Email:</strong> <a href="mailto:musammiilofficial@gmail.com">musammiilofficial@gmail.com</a></li>
                <li><strong>General Inquiries:</strong> <a href="mailto:choicestartup.official@gmail.com">choicestartup.official@gmail.com</a></li>
                <li><strong>Phone:</strong> +91 9656443092</li>
              </ul>

              <p><strong>Mailing Address:</strong></p>
              <p>
                Choice Startup<br />
                Kallara, Trivandrum<br />
                Kerala, India - 695043
              </p>

              <p><strong>Response Commitment:</strong></p>
              <ul>
                <li>Initial response within 48 hours</li>
                <li>Full resolution within 30 days</li>
                <li>Complex matters may require additional time (we'll keep you informed)</li>
              </ul>
            </SectionContent>
          </Section>

          <ContactCard>
            <ContactTitle>Protecting Your Privacy is Our Priority</ContactTitle>
            <p>We're committed to transparency and protecting your personal information. If you have any questions about our privacy practices, we're here to help.</p>
            <ContactInfo>
              <ContactItem>
                <FiMail />
                <a href="mailto:choicestartup.official@gmail.com">choicestartup.official@gmail.com</a>
              </ContactItem>
              <ContactItem>
                <FiPhone />
                <a href="tel:+919656443092">+91 9656443092</a>
              </ContactItem>
              <ContactItem>
                <FiMapPin />
                Kallara, Trivandrum, Kerala
              </ContactItem>
            </ContactInfo>
          </ContactCard>
        </Content>
      </Container>
    </>
  );
}
