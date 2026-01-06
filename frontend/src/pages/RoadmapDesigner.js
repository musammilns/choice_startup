import React, { useState } from "react";
import styled, { keyframes, createGlobalStyle, css } from "styled-components";
import {FiArrowLeft,FiArrowRight,FiTarget,FiZap,FiAward,FiTrendingUp,FiCheckCircle,FiBook,FiBell,FiUsers,FiStar } from "react-icons/fi";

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
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.8; transform: scale(1.05); }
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
  text-align: center;
  animation: ${fadeInUp} 0.8s ease-out;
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
  max-width: 700px;
  margin: 0 auto;
  line-height: 1.6;
`;

const DesignerCard = styled.div`
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  padding: 3rem;
  margin: 3rem 0;
  animation: ${fadeInUp} 0.8s ease-out 0.2s both;
`;

const CardTitle = styled.h2`
  font-size: 2rem;
  font-weight: 700;
  margin-bottom: 2rem;
  text-align: center;
  color: white;
`;

const StepIndicator = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  margin-bottom: 3rem;
  gap: 0.75rem;
`;

const Step = styled.div`
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: ${props => props.$active ? 'linear-gradient(135deg, #8b5cf6, #3b82f6)' : 'rgba(255, 255, 255, 0.1)'};
  color: ${props => props.$active ? 'white' : 'rgba(255, 255, 255, 0.4)'};
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 1.2rem;
  transition: all 0.3s;
  ${props => props.$active && css`
    box-shadow: 0 0 20px rgba(139, 92, 246, 0.5);
    animation: ${pulse} 2s ease-in-out infinite;
  `}
`;

const StepLine = styled.div`
  width: 80px;
  height: 3px;
  background: ${props => props.$active ? 'linear-gradient(90deg, #8b5cf6, #3b82f6)' : 'rgba(255, 255, 255, 0.1)'};
  transition: all 0.3s;
`;

const StepContent = styled.div`
  animation: ${fadeInUp} 0.5s ease-out;
`;

const StepTitle = styled.h3`
  font-size: 1.5rem;
  font-weight: 600;
  margin-bottom: 2rem;
  text-align: center;
  color: white;
`;

const OptionsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  margin-bottom: 2rem;
`;

const OptionButton = styled.button`
  padding: 1.5rem;
  border-radius: 12px;
  border: ${props => props.$selected ? '3px solid #8b5cf6' : '1px solid rgba(255, 255, 255, 0.1)'};
  background: ${props => props.$selected ? 'rgba(139, 92, 246, 0.2)' : 'rgba(255, 255, 255, 0.03)'};
  color: ${props => props.$selected ? '#a78bfa' : 'rgba(255, 255, 255, 0.8)'};
  cursor: pointer;
  transition: all 0.3s;
  font-size: 1rem;
  font-weight: 600;
  text-align: left;

  &:hover {
    background: rgba(139, 92, 246, 0.15);
    border-color: rgba(139, 92, 246, 0.5);
    transform: translateY(-3px);
  }
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 1rem;
  justify-content: center;
  margin-top: 2rem;
`;

const PrimaryButton = styled.button`
  background: linear-gradient(135deg, #8b5cf6, #3b82f6);
  color: white;
  padding: 1rem 2.5rem;
  border-radius: 50px;
  border: none;
  font-weight: 700;
  font-size: 1rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  transition: all 0.3s;
  box-shadow: 0 10px 30px rgba(139, 92, 246, 0.3);

  &:hover:not(:disabled) {
    transform: translateY(-3px);
    box-shadow: 0 15px 40px rgba(139, 92, 246, 0.5);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  svg {
    transition: transform 0.3s;
  }

  &:hover:not(:disabled) svg {
    transform: translateX(3px);
  }
`;

const SecondaryButton = styled.button`
  background: transparent;
  color: #8b5cf6;
  padding: 1rem 2.5rem;
  border-radius: 50px;
  border: 2px solid rgba(139, 92, 246, 0.5);
  font-weight: 700;
  font-size: 1rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  transition: all 0.3s;

  &:hover {
    background: rgba(139, 92, 246, 0.1);
    border-color: #8b5cf6;
  }

  svg {
    transition: transform 0.3s;
  }

  &:hover svg {
    transform: translateX(-3px);
  }
`;

const RoadmapSection = styled.div`
  margin-bottom: 2rem;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-left: 5px solid #8b5cf6;
  border-radius: 16px;
  padding: 2rem;
  transition: all 0.3s;
  animation: ${fadeInUp} 0.6s ease-out both;
  animation-delay: ${props => props.$delay}s;

  &:hover {
    background: rgba(255, 255, 255, 0.05);
    transform: translateX(10px);
  }
`;

const PhaseHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1.5rem;
`;

const PhaseNumber = styled.div`
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: linear-gradient(135deg, #8b5cf6, #3b82f6);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.75rem;
  font-weight: 900;
  flex-shrink: 0;
  box-shadow: 0 10px 30px rgba(139, 92, 246, 0.4);
`;

const PhaseTitle = styled.h4`
  font-size: 1.5rem;
  font-weight: 700;
  color: white;
`;

const SubSection = styled.div`
  margin-bottom: 1.5rem;
`;

const SubTitle = styled.h5`
  font-size: 1.1rem;
  font-weight: 600;
  margin-bottom: 0.75rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: ${props => props.$color || '#8b5cf6'};

  svg {
    flex-shrink: 0;
  }
`;

const List = styled.ul`
  list-style: none;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const ListItem = styled.li`
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  color: rgba(255, 255, 255, 0.8);
  font-size: 0.95rem;
  line-height: 1.6;

  svg {
    color: ${props => props.$color || '#8b5cf6'};
    flex-shrink: 0;
    margin-top: 0.25rem;
  }
`;

const SkillTags = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
`;

const SkillTag = styled.span`
  background: rgba(139, 92, 246, 0.15);
  border: 1px solid rgba(139, 92, 246, 0.3);
  color: #a78bfa;
  padding: 0.5rem 1rem;
  border-radius: 50px;
  font-size: 0.875rem;
  font-weight: 600;
  transition: all 0.3s;

  &:hover {
    background: rgba(139, 92, 246, 0.25);
    transform: translateY(-2px);
  }
`;

const FeatureGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;
  margin-top: 2rem;
`;

const FeatureCard = styled.div`
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 16px;
  padding: 2rem;
  transition: all 0.3s;
  animation: ${fadeInUp} 0.6s ease-out both;
  animation-delay: ${props => props.$delay}s;

  &:hover {
    transform: translateY(-5px);
    background: rgba(255, 255, 255, 0.08);
    box-shadow: 0 10px 40px rgba(139, 92, 246, 0.2);
  }
`;

const FeatureIcon = styled.div`
  width: 50px;
  height: 50px;
  background: linear-gradient(135deg, rgba(139, 92, 246, 0.2), rgba(59, 130, 246, 0.2));
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1rem;
  color: #8b5cf6;

  svg {
    font-size: 1.5rem;
  }
`;

const FeatureTitle = styled.h4`
  font-size: 1.2rem;
  font-weight: 600;
  margin-bottom: 0.75rem;
  color: white;
`;

const FeatureDesc = styled.p`
  color: rgba(255, 255, 255, 0.7);
  font-size: 0.95rem;
  line-height: 1.6;
`;

const TipsGrid = styled.div`
  display: grid;
  gap: 1rem;
`;

const TipCard = styled.div`
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-left: 4px solid #8b5cf6;
  border-radius: 12px;
  padding: 1.5rem;
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  transition: all 0.3s;
  animation: ${fadeInUp} 0.6s ease-out both;
  animation-delay: ${props => props.$delay}s;

  &:hover {
    background: rgba(255, 255, 255, 0.05);
    transform: translateX(10px);
  }
`;

const TipIcon = styled.span`
  font-size: 2rem;
  flex-shrink: 0;
`;

const TipText = styled.p`
  color: rgba(255, 255, 255, 0.8);
  font-size: 1rem;
  line-height: 1.6;
  margin: 0;
`;

export default function RoadmapDesigner() {
  const [selectedTimeline, setSelectedTimeline] = useState("5-year");
  const [selectedCareer, setSelectedCareer] = useState("");
  const [currentStep, setCurrentStep] = useState(1);

  const careerOptions = [
    "Software Engineering",
    "Data Science",
    "Product Management",
    "UX/UI Design",
    "Marketing",
    "Business Analytics",
    "Entrepreneurship",
    "Finance",
    "Healthcare",
    "Education"
  ];

  const timelineOptions = ["3-year", "5-year", "10-year"];

  const roadmapPhases = {
    "Software Engineering": [
      {
        phase: "Foundation (Year 1-2)",
        goals: ["Master programming fundamentals", "Build 5-10 projects", "Learn data structures & algorithms"],
        skills: ["Python/JavaScript", "Git & GitHub", "Problem-solving", "HTML/CSS"],
        certifications: ["CS50", "FreeCodeCamp certifications", "AWS Cloud Practitioner"],
        milestones: ["First GitHub contribution", "Complete coding bootcamp", "Build portfolio website"]
      },
      {
        phase: "Intermediate (Year 3-4)",
        goals: ["Land first tech job", "Specialize in frontend/backend", "Contribute to open source"],
        skills: ["React/Angular or Node.js", "Database management", "API development", "Testing"],
        certifications: ["AWS Solutions Architect", "Professional Scrum Developer"],
        milestones: ["First full-time role", "Mentor junior developers", "Speak at local meetup"]
      },
      {
        phase: "Advanced (Year 5-7)",
        goals: ["Senior engineer position", "Lead technical projects", "System design expertise"],
        skills: ["Microservices", "Cloud architecture", "DevOps", "Team leadership"],
        certifications: ["Kubernetes certification", "Google Cloud Professional"],
        milestones: ["Promoted to senior", "Lead team of 3-5", "Publish technical blog"]
      },
      {
        phase: "Expert (Year 8-10)",
        goals: ["Staff/Principal engineer or CTO track", "Industry recognition", "Mentor others"],
        skills: ["Strategic planning", "Architecture decisions", "Cross-team collaboration"],
        certifications: ["Industry speaker", "Open source maintainer"],
        milestones: ["Conference speaking", "Published articles", "Technical leadership"]
      }
    ],
    "Data Science": [
      {
        phase: "Foundation (Year 1-2)",
        goals: ["Master statistics & Python", "Learn ML fundamentals", "Build analytics portfolio"],
        skills: ["Python (NumPy, Pandas)", "Statistics", "SQL", "Data visualization"],
        certifications: ["Google Data Analytics", "IBM Data Science", "Kaggle competitions"],
        milestones: ["First data project", "Kaggle notebook", "Personal data blog"]
      },
      {
        phase: "Intermediate (Year 3-4)",
        goals: ["Data Scientist role", "ML model deployment", "Business impact"],
        skills: ["Machine Learning", "Deep Learning basics", "A/B testing", "Feature engineering"],
        certifications: ["TensorFlow Developer", "AWS ML Specialty"],
        milestones: ["First DS job", "Deploy ML model", "Impact business metrics"]
      },
      {
        phase: "Advanced (Year 5-7)",
        goals: ["Senior Data Scientist", "Lead projects", "Research contributions"],
        skills: ["Advanced ML", "MLOps", "Experiment design", "Stakeholder management"],
        certifications: ["Professional ML Engineer (Google)", "Research publications"],
        milestones: ["Lead DS team", "Published research", "Conference talk"]
      },
      {
        phase: "Expert (Year 8-10)",
        goals: ["Principal DS or Head of Data", "Strategic data initiatives", "Thought leadership"],
        skills: ["Data strategy", "Team building", "Cross-functional leadership"],
        certifications: ["Industry recognition", "Advisory roles"],
        milestones: ["VP/Director level", "Build data org", "Industry influence"]
      }
    ],
    "Entrepreneurship": [
      {
        phase: "Ideation (Year 1-2)",
        goals: ["Validate business ideas", "Build MVP", "Find product-market fit"],
        skills: ["Market research", "Customer interviews", "Prototyping", "Lean startup"],
        certifications: ["Y Combinator Startup School", "Lean Startup certification"],
        milestones: ["Launch MVP", "First 100 users", "Initial revenue"]
      },
      {
        phase: "Growth (Year 3-4)",
        goals: ["Scale to $1M ARR", "Build team", "Secure funding"],
        skills: ["Sales & marketing", "Fundraising", "Team building", "Product development"],
        certifications: ["Accelerator program", "Series A pitch"],
        milestones: ["Hire first employees", "Raise seed round", "Product-market fit"]
      },
      {
        phase: "Scaling (Year 5-7)",
        goals: ["$10M ARR", "Expand markets", "Operational excellence"],
        skills: ["Strategic planning", "Operations", "Leadership", "Market expansion"],
        certifications: ["Executive education", "Board experience"],
        milestones: ["Series B funding", "50+ employees", "Multiple revenue streams"]
      },
      {
        phase: "Maturity (Year 8-10)",
        goals: ["Exit strategy or IPO", "Industry leadership", "New ventures"],
        skills: ["M&A", "Corporate governance", "Legacy building"],
        certifications: ["Public company board", "Angel investing"],
        milestones: ["Successful exit or IPO", "Start new venture", "Mentor others"]
      }
    ]
  };

  const tips = [
    { icon: '📝', tip: 'Review and update your roadmap quarterly - goals and industries evolve' },
    { icon: '🎯', tip: 'Focus on one phase at a time - avoid overwhelming yourself with the entire journey' },
    { icon: '🤝', tip: 'Build your network early - relationships compound over time' },
    { icon: '📚', tip: 'Dedicate 30 minutes daily to learning - consistency beats intensity' },
    { icon: '🔄', tip: 'Embrace pivots - your roadmap is a guide, not a rigid contract' },
    { icon: '🎉', tip: 'Celebrate small wins - they build momentum for bigger achievements' }
  ];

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
              Back
            </BackButton>
            <Title>🗺️ Roadmap Designer</Title>
            <Subtitle>
              Create a personalized career journey map with milestones, skills, and actionable steps tailored to your goals.
            </Subtitle>
          </Header>

          <DesignerCard>
            <CardTitle>Design Your Career Roadmap</CardTitle>

            <StepIndicator>
              {[1, 2, 3].map((step) => (
                <React.Fragment key={step}>
                  <Step $active={currentStep >= step}>{step}</Step>
                  {step < 3 && <StepLine $active={currentStep > step} />}
                </React.Fragment>
              ))}
            </StepIndicator>

            {currentStep === 1 && (
              <StepContent>
                <StepTitle>Step 1: Choose Your Timeline</StepTitle>
                <OptionsGrid>
                  {timelineOptions.map((timeline) => (
                    <OptionButton
                      key={timeline}
                      $selected={selectedTimeline === timeline}
                      onClick={() => setSelectedTimeline(timeline)}
                    >
                      {timeline.charAt(0).toUpperCase() + timeline.slice(1)} Plan
                    </OptionButton>
                  ))}
                </OptionsGrid>
                <ButtonGroup>
                  <PrimaryButton onClick={() => setCurrentStep(2)}>
                    Next Step <FiArrowRight />
                  </PrimaryButton>
                </ButtonGroup>
              </StepContent>
            )}

            {currentStep === 2 && (
              <StepContent>
                <StepTitle>Step 2: Select Your Career Path</StepTitle>
                <OptionsGrid>
                  {careerOptions.map((career) => (
                    <OptionButton
                      key={career}
                      $selected={selectedCareer === career}
                      onClick={() => setSelectedCareer(career)}
                    >
                      {career}
                    </OptionButton>
                  ))}
                </OptionsGrid>
                <ButtonGroup>
                  <SecondaryButton onClick={() => setCurrentStep(1)}>
                    <FiArrowLeft /> Back
                  </SecondaryButton>
                  <PrimaryButton
                    onClick={() => selectedCareer && setCurrentStep(3)}
                    disabled={!selectedCareer}
                  >
                    Generate Roadmap <FiArrowRight />
                  </PrimaryButton>
                </ButtonGroup>
              </StepContent>
            )}

            {currentStep === 3 && selectedCareer && roadmapPhases[selectedCareer] && (
              <StepContent>
                <CardTitle>Your {selectedCareer} Roadmap</CardTitle>
                <Subtitle style={{ marginBottom: '2rem' }}>
                  {selectedTimeline} journey to success
                </Subtitle>

                {roadmapPhases[selectedCareer].map((phase, index) => (
                  <RoadmapSection key={index} $delay={index * 0.1}>
                    <PhaseHeader>
                      <PhaseNumber>{index + 1}</PhaseNumber>
                      <PhaseTitle>{phase.phase}</PhaseTitle>
                    </PhaseHeader>

                    <SubSection>
                      <SubTitle $color="#8b5cf6">
                        <FiTarget /> Key Goals
                      </SubTitle>
                      <List>
                        {phase.goals.map((goal, i) => (
                          <ListItem key={i} $color="#8b5cf6">
                            <FiCheckCircle />
                            {goal}
                          </ListItem>
                        ))}
                      </List>
                    </SubSection>

                    <SubSection>
                      <SubTitle $color="#3b82f6">
                        <FiZap /> Skills to Develop
                      </SubTitle>
                      <SkillTags>
                        {phase.skills.map((skill, i) => (
                          <SkillTag key={i}>{skill}</SkillTag>
                        ))}
                      </SkillTags>
                    </SubSection>

                    <SubSection>
                      <SubTitle $color="#10b981">
                        <FiBook /> Certifications & Learning
                      </SubTitle>
                      <List>
                        {phase.certifications.map((cert, i) => (
                          <ListItem key={i} $color="#10b981">
                            <FiCheckCircle />
                            {cert}
                          </ListItem>
                        ))}
                      </List>
                    </SubSection>

                    <SubSection>
                      <SubTitle $color="#f59e0b">
                        <FiStar /> Major Milestones
                      </SubTitle>
                      <List>
                        {phase.milestones.map((milestone, i) => (
                          <ListItem key={i} $color="#f59e0b">
                            <FiAward />
                            {milestone}
                          </ListItem>
                        ))}
                      </List>
                    </SubSection>
                  </RoadmapSection>
                ))}

                <ButtonGroup>
                  <PrimaryButton onClick={() => { setCurrentStep(1); setSelectedCareer(""); }}>
                    Create New Roadmap
                  </PrimaryButton>
                </ButtonGroup>
              </StepContent>
            )}
          </DesignerCard>

          <DesignerCard>
            <CardTitle>🚀 Premium Features</CardTitle>
            <FeatureGrid>
              <FeatureCard $delay={0}>
                <FeatureIcon><FiTrendingUp /></FeatureIcon>
                <FeatureTitle>Progress Tracking</FeatureTitle>
                <FeatureDesc>
                  Track your milestones, skills acquired, and certifications completed with visual progress indicators.
                </FeatureDesc>
              </FeatureCard>
              <FeatureCard $delay={0.1}>
                <FeatureIcon><FiUsers /></FeatureIcon>
                <FeatureTitle>Expert Mentorship</FeatureTitle>
                <FeatureDesc>
                  Connect with industry professionals who have walked your path for personalized guidance.
                </FeatureDesc>
              </FeatureCard>
              <FeatureCard $delay={0.2}>
                <FeatureIcon><FiBook /></FeatureIcon>
                <FeatureTitle>Learning Resources</FeatureTitle>
                <FeatureDesc>
                  Curated courses, articles, and resources tailored to each phase of your journey.
                </FeatureDesc>
              </FeatureCard>
              <FeatureCard $delay={0.3}>
                <FeatureIcon><FiBell /></FeatureIcon>
                <FeatureTitle>Smart Reminders</FeatureTitle>
                <FeatureDesc>
                  Get notifications for upcoming deadlines, recommended actions, and motivational check-ins.
                </FeatureDesc>
              </FeatureCard>
            </FeatureGrid>
          </DesignerCard>

          <DesignerCard>
            <CardTitle>💡 Pro Tips for Success</CardTitle>
            <TipsGrid>
              {tips.map((item, index) => (
                <TipCard key={index} $delay={index * 0.05}>
                  <TipIcon>{item.icon}</TipIcon>
                  <TipText>{item.tip}</TipText>
                </TipCard>
              ))}
            </TipsGrid>
          </DesignerCard>
        </Content>
      </Container>
    </>
  );
}