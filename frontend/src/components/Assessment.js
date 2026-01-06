import React, { useState } from "react";
import styled, { keyframes, createGlobalStyle } from "styled-components";
import {
  FiArrowLeft,
  FiArrowRight,
  FiCheck,
  FiTarget,
  FiZap,
  FiTrendingUp,
  FiAward,
  FiBookOpen,
  FiHeart,
  FiBriefcase,
  FiStar
} from "react-icons/fi";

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
  50% { transform: scale(1.05); opacity: 0.9; }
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
  max-width: 900px;
  margin: 0 auto;
  padding: 2rem;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
`;

const Header = styled.div`
  padding: 2rem 0;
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

const ProgressContainer = styled.div`
  margin-bottom: 2rem;
`;

const ProgressBar = styled.div`
  width: 100%;
  height: 8px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 50px;
  overflow: hidden;
  margin-bottom: 1rem;
`;

const ProgressFill = styled.div`
  height: 100%;
  width: ${props => props.$percentage || 0}%;
  background: linear-gradient(90deg, #8b5cf6, #3b82f6);
  border-radius: 50px;
  transition: width 0.5s ease;
`;

const ProgressText = styled.div`
  text-align: center;
  color: rgba(255, 255, 255, 0.7);
  font-size: 0.9rem;
  font-weight: 600;
`;

const QuestionCard = styled.div`
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 24px;
  padding: 3rem;
  margin-bottom: 2rem;
  animation: ${fadeInUp} 0.8s ease-out;
  flex: 1;

  @media (max-width: 768px) {
    padding: 2rem;
  }
`;

const QuestionNumber = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background: rgba(139, 92, 246, 0.2);
  border: 1px solid rgba(139, 92, 246, 0.3);
  padding: 0.5rem 1rem;
  border-radius: 50px;
  font-size: 0.85rem;
  font-weight: 600;
  color: #a78bfa;
  margin-bottom: 2rem;
`;

const QuestionTitle = styled.h2`
  font-size: 1.75rem;
  font-weight: 700;
  color: white;
  margin-bottom: 2.5rem;
  line-height: 1.4;

  @media (max-width: 768px) {
    font-size: 1.5rem;
  }
`;

const OptionsGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
`;

const OptionCard = styled.button`
  background: ${props => props.$selected ? 'rgba(139, 92, 246, 0.2)' : 'rgba(255, 255, 255, 0.03)'};
  border: 2px solid ${props => props.$selected ? '#8b5cf6' : 'rgba(255, 255, 255, 0.1)'};
  border-radius: 16px;
  padding: 1.5rem;
  text-align: left;
  cursor: pointer;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  gap: 1rem;
  color: white;

  &:hover {
    background: rgba(139, 92, 246, 0.15);
    border-color: rgba(139, 92, 246, 0.5);
    transform: translateX(5px);
  }
`;

const OptionIcon = styled.div`
  width: 50px;
  height: 50px;
  border-radius: 12px;
  background: ${props => props.$selected ? 'linear-gradient(135deg, #8b5cf6, #3b82f6)' : 'rgba(139, 92, 246, 0.2)'};
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: all 0.3s;

  svg {
    color: white;
  }
`;

const OptionText = styled.div`
  flex: 1;
`;

const OptionLabel = styled.div`
  font-size: 1.1rem;
  font-weight: 600;
  margin-bottom: 0.25rem;
`;

const OptionDescription = styled.div`
  font-size: 0.85rem;
  color: rgba(255, 255, 255, 0.6);
`;

const CheckMark = styled.div`
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: ${props => props.$selected ? 'linear-gradient(135deg, #10b981, #059669)' : 'rgba(255, 255, 255, 0.1)'};
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid ${props => props.$selected ? '#10b981' : 'rgba(255, 255, 255, 0.2)'};
  transition: all 0.3s;

  svg {
    color: white;
    opacity: ${props => props.$selected ? 1 : 0};
  }
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 1rem;
  justify-content: space-between;
  margin-top: auto;
`;

const NavButton = styled.button`
  background: ${props => props.$primary ? 'linear-gradient(135deg, #8b5cf6, #3b82f6)' : 'rgba(255, 255, 255, 0.05)'};
  color: white;
  padding: 1rem 2rem;
  border-radius: 12px;
  border: ${props => props.$primary ? 'none' : '1px solid rgba(255, 255, 255, 0.2)'};
  font-weight: 700;
  font-size: 1rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  transition: all 0.3s;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 30px rgba(139, 92, 246, 0.3);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    transform: none;
  }

  svg {
    transition: transform 0.3s;
  }

  &:hover:not(:disabled) svg {
    transform: ${props => props.$primary ? 'translateX(3px)' : 'translateX(-3px)'};
  }
`;

const ResultsCard = styled.div`
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 24px;
  padding: 3rem;
  animation: ${fadeInUp} 0.8s ease-out;
  text-align: center;

  @media (max-width: 768px) {
    padding: 2rem;
  }
`;

const ResultIcon = styled.div`
  width: 100px;
  height: 100px;
  border-radius: 50%;
  background: linear-gradient(135deg, #8b5cf6, #3b82f6);
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 2rem;
  animation: ${pulse} 2s ease-in-out infinite;

  svg {
    width: 50px;
    height: 50px;
    color: white;
  }
`;

const ResultTitle = styled.h2`
  font-size: 2.5rem;
  font-weight: 900;
  margin-bottom: 1rem;
  background: linear-gradient(135deg, #8b5cf6, #3b82f6);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
`;

const ResultSubtitle = styled.p`
  font-size: 1.1rem;
  color: rgba(255, 255, 255, 0.7);
  margin-bottom: 3rem;
  line-height: 1.6;
`;

const RecommendationsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
  text-align: left;
`;

const RecommendationCard = styled.div`
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 16px;
  padding: 1.5rem;
  transition: all 0.3s;

  &:hover {
    background: rgba(255, 255, 255, 0.05);
    transform: translateY(-5px);
  }
`;

const RecIcon = styled.div`
  width: 50px;
  height: 50px;
  border-radius: 12px;
  background: ${props => props.$color || 'linear-gradient(135deg, #8b5cf6, #3b82f6)'};
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1rem;

  svg {
    color: white;
  }
`;

const RecTitle = styled.h4`
  font-size: 1.1rem;
  font-weight: 700;
  color: white;
  margin-bottom: 0.5rem;
`;

const RecDescription = styled.p`
  font-size: 0.9rem;
  color: rgba(255, 255, 255, 0.6);
  line-height: 1.5;
`;

export default function CareerAssessment() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);

  const questions = [
    {
      id: 1,
      question: "What subjects do you enjoy the most?",
      icon: FiBookOpen,
      options: [
        { id: "science", label: "Science & Mathematics", description: "Physics, Chemistry, Biology, Math", icon: FiZap },
        { id: "commerce", label: "Commerce & Business", description: "Accounting, Economics, Business Studies", icon: FiTrendingUp },
        { id: "arts", label: "Arts & Humanities", description: "Literature, History, Psychology, Languages", icon: FiHeart },
        { id: "creative", label: "Creative & Design", description: "Art, Music, Design, Media", icon: FiStar }
      ]
    },
    {
      id: 2,
      question: "What type of work environment appeals to you?",
      icon: FiBriefcase,
      options: [
        { id: "tech", label: "Tech & Innovation", description: "Startups, coding, cutting-edge technology", icon: FiZap },
        { id: "corporate", label: "Corporate & Professional", description: "Structured, office-based, team collaboration", icon: FiBriefcase },
        { id: "creative", label: "Creative & Flexible", description: "Artistic freedom, varied projects, remote work", icon: FiStar },
        { id: "fieldwork", label: "Fieldwork & Hands-on", description: "Active, outdoor, practical work", icon: FiTarget }
      ]
    },
    {
      id: 3,
      question: "What are your core strengths?",
      icon: FiAward,
      options: [
        { id: "analytical", label: "Analytical Thinking", description: "Problem-solving, logic, data analysis", icon: FiTarget },
        { id: "creative", label: "Creative Expression", description: "Design, innovation, artistic skills", icon: FiStar },
        { id: "leadership", label: "Leadership & Communication", description: "People management, public speaking, teamwork", icon: FiTrendingUp },
        { id: "technical", label: "Technical Skills", description: "Coding, engineering, systems thinking", icon: FiZap }
      ]
    },
    {
      id: 4,
      question: "What is your primary career goal?",
      icon: FiTarget,
      options: [
        { id: "income", label: "High Income", description: "Financial stability and wealth creation", icon: FiTrendingUp },
        { id: "passion", label: "Follow My Passion", description: "Work I love, regardless of income", icon: FiHeart },
        { id: "impact", label: "Make an Impact", description: "Create positive change in society", icon: FiAward },
        { id: "balance", label: "Work-Life Balance", description: "Flexible schedule, personal time, family", icon: FiStar }
      ]
    },
    {
      id: 5,
      question: "How do you prefer to learn?",
      icon: FiBookOpen,
      options: [
        { id: "practical", label: "Hands-on Practice", description: "Learning by doing, experiments, projects", icon: FiTarget },
        { id: "theoretical", label: "Theory & Concepts", description: "Reading, lectures, understanding principles", icon: FiBookOpen },
        { id: "visual", label: "Visual Learning", description: "Videos, diagrams, visual demonstrations", icon: FiStar },
        { id: "collaborative", label: "Group Learning", description: "Discussions, teamwork, peer learning", icon: FiTrendingUp }
      ]
    }
  ];

  const handleSelectOption = (optionId) => {
    setAnswers({
      ...answers,
      [currentStep]: optionId
    });
  };

  const handleNext = () => {
    if (currentStep < questions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      calculateResults();
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const calculateResults = () => {
    // Calculate assessment score
    const score = Math.floor((Object.keys(answers).length / questions.length) * 100);
    
    // Save to localStorage
    try {
      const savedProfile = localStorage.getItem('studentProfile');
      if (savedProfile) {
        const profile = JSON.parse(savedProfile);
        profile.assessmentScore = score;
        profile.assessmentCompleted = true;
        profile.assessmentAnswers = answers;
        localStorage.setItem('studentProfile', JSON.stringify(profile));
      } else {
        localStorage.setItem('studentProfile', JSON.stringify({
          assessmentScore: score,
          assessmentCompleted: true,
          assessmentAnswers: answers
        }));
      }
    } catch (error) {
      console.error("Error saving assessment:", error);
    }

    setShowResults(true);
  };

  const progress = ((currentStep + 1) / questions.length) * 100;
  const currentQuestion = questions[currentStep];
  const selectedAnswer = answers[currentStep];

  if (showResults) {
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
              <BackButton onClick={() => window.location.href = '/profile-setup'}>
                <FiArrowLeft />
                Back to Dashboard
              </BackButton>
            </Header>

            <ResultsCard>
              <ResultIcon>
                <FiAward />
              </ResultIcon>
              <ResultTitle>Assessment Complete! 🎉</ResultTitle>
              <ResultSubtitle>
                Based on your responses, we've identified the perfect career paths for you. 
                Your profile has been updated with personalized recommendations.
              </ResultSubtitle>

              <RecommendationsGrid>
                <RecommendationCard>
                  <RecIcon $color="linear-gradient(135deg, #8b5cf6, #3b82f6)">
                    <FiBookOpen />
                  </RecIcon>
                  <RecTitle>Recommended Courses</RecTitle>
                  <RecDescription>
                    Explore UG courses that match your interests and strengths
                  </RecDescription>
                </RecommendationCard>

                <RecommendationCard>
                  <RecIcon $color="linear-gradient(135deg, #10b981, #059669)">
                    <FiTarget />
                  </RecIcon>
                  <RecTitle>Career Paths</RecTitle>
                  <RecDescription>
                    Discover careers aligned with your goals and personality
                  </RecDescription>
                </RecommendationCard>

                <RecommendationCard>
                  <RecIcon $color="linear-gradient(135deg, #f59e0b, #d97706)">
                    <FiTrendingUp />
                  </RecIcon>
                  <RecTitle>Skill Development</RecTitle>
                  <RecDescription>
                    Build skills that will help you succeed in your chosen field
                  </RecDescription>
                </RecommendationCard>
              </RecommendationsGrid>

              <ButtonGroup>
                <NavButton onClick={() => window.location.href = '/ug-course'}>
                  <FiBookOpen />
                  Browse Courses
                </NavButton>
                <NavButton $primary onClick={() => window.location.href = '/roadmap-designer'}>
                  Build Roadmap
                  <FiArrowRight />
                </NavButton>
              </ButtonGroup>
            </ResultsCard>
          </Content>
        </Container>
      </>
    );
  }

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
            <BackButton onClick={() => window.location.href = '/dashboard'}>
              <FiArrowLeft />
              Back to Dashboard
            </BackButton>

            <ProgressContainer>
              <ProgressBar>
                <ProgressFill $percentage={progress} />
              </ProgressBar>
              <ProgressText>
                Question {currentStep + 1} of {questions.length}
              </ProgressText>
            </ProgressContainer>
          </Header>

          <QuestionCard>
            <QuestionNumber>
              <currentQuestion.icon size={16} />
              Question {currentStep + 1}
            </QuestionNumber>
            
            <QuestionTitle>{currentQuestion.question}</QuestionTitle>

            <OptionsGrid>
              {currentQuestion.options.map((option) => (
                <OptionCard
                  key={option.id}
                  $selected={selectedAnswer === option.id}
                  onClick={() => handleSelectOption(option.id)}
                >
                  <OptionIcon $selected={selectedAnswer === option.id}>
                    <option.icon size={24} />
                  </OptionIcon>
                  <OptionText>
                    <OptionLabel>{option.label}</OptionLabel>
                    <OptionDescription>{option.description}</OptionDescription>
                  </OptionText>
                  <CheckMark $selected={selectedAnswer === option.id}>
                    <FiCheck size={16} />
                  </CheckMark>
                </OptionCard>
              ))}
            </OptionsGrid>
          </QuestionCard>

          <ButtonGroup>
            <NavButton onClick={handleBack} disabled={currentStep === 0}>
              <FiArrowLeft />
              Previous
            </NavButton>
            <NavButton 
              $primary 
              onClick={handleNext}
              disabled={!selectedAnswer}
            >
              {currentStep === questions.length - 1 ? 'Finish' : 'Next'}
              <FiArrowRight />
            </NavButton>
          </ButtonGroup>
        </Content>
      </Container>
    </>
  );
}