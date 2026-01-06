import React, { useState } from "react";
import styled, { keyframes, createGlobalStyle } from "styled-components";
import {
  FiUser,
  FiMail,
  FiPhone,
  FiMapPin,
  FiCalendar,
  FiBookOpen,
  FiAward,
  FiTarget,
  FiArrowRight,
  FiArrowLeft,
  FiCheckCircle,
  FiUpload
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
`;

const Header = styled.div`
  text-align: center;
  padding: 2rem 0 3rem;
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
`;

const Title = styled.h1`
  font-size: clamp(2rem, 5vw, 3rem);
  font-weight: 900;
  margin-bottom: 1rem;
  background: linear-gradient(135deg, #8b5cf6, #3b82f6);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
`;

const Subtitle = styled.p`
  font-size: 1.1rem;
  color: rgba(255, 255, 255, 0.7);
  max-width: 600px;
  margin: 0 auto;
  line-height: 1.6;
`;

const ProgressSection = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 1rem;
  margin: 3rem 0;
  animation: ${fadeInUp} 0.8s ease-out 0.2s both;
`;

const ProgressStep = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  position: relative;
  flex: 1;
  max-width: 150px;
`;

const StepCircle = styled.div`
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: ${props => props.$active ? 'linear-gradient(135deg, #8b5cf6, #3b82f6)' : 'rgba(255, 255, 255, 0.1)'};
  border: 2px solid ${props => props.$active ? '#8b5cf6' : 'rgba(255, 255, 255, 0.2)'};
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 1.2rem;
  transition: all 0.3s;
  color: ${props => props.$active ? 'white' : 'rgba(255, 255, 255, 0.5)'};
`;

const StepLabel = styled.span`
  font-size: 0.85rem;
  color: ${props => props.$active ? '#8b5cf6' : 'rgba(255, 255, 255, 0.5)'};
  font-weight: 600;
  text-align: center;
`;

const StepLine = styled.div`
  position: absolute;
  top: 25px;
  left: 50%;
  width: 100%;
  height: 2px;
  background: ${props => props.$active ? '#8b5cf6' : 'rgba(255, 255, 255, 0.1)'};
  z-index: -1;
`;

const FormCard = styled.div`
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  padding: 2.5rem;
  animation: ${fadeInUp} 0.8s ease-out 0.3s both;
`;

const FormSection = styled.div`
  margin-bottom: 2rem;
`;

const SectionTitle = styled.h3`
  font-size: 1.3rem;
  font-weight: 700;
  color: white;
  margin-bottom: 1.5rem;
  display: flex;
  align-items: center;
  gap: 0.75rem;

  svg {
    color: #8b5cf6;
  }
`;

const FormGrid = styled.div`
  display: grid;
  grid-template-columns: ${props => props.$columns || 'repeat(2, 1fr)'};
  gap: 1.5rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const Label = styled.label`
  font-size: 0.9rem;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.8);
  display: flex;
  align-items: center;
  gap: 0.5rem;

  svg {
    color: #8b5cf6;
    font-size: 1rem;
  }

  span {
    color: #ef4444;
    margin-left: 0.25rem;
  }
`;

const Input = styled.input`
  padding: 1rem;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  color: white;
  font-size: 1rem;
  transition: all 0.3s;

  &::placeholder {
    color: rgba(255, 255, 255, 0.4);
  }

  &:focus {
    outline: none;
    border-color: #8b5cf6;
    background: rgba(255, 255, 255, 0.08);
    box-shadow: 0 0 0 3px rgba(139, 92, 246, 0.1);
  }
`;

const Select = styled.select`
  padding: 1rem;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  color: white;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.3s;

  &:focus {
    outline: none;
    border-color: #8b5cf6;
    background: rgba(255, 255, 255, 0.08);
  }

  option {
    background: #1e293b;
    color: white;
  }
`;

const Textarea = styled.textarea`
  padding: 1rem;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  color: white;
  font-size: 1rem;
  min-height: 100px;
  resize: vertical;
  font-family: 'Inter', sans-serif;
  transition: all 0.3s;

  &::placeholder {
    color: rgba(255, 255, 255, 0.4);
  }

  &:focus {
    outline: none;
    border-color: #8b5cf6;
    background: rgba(255, 255, 255, 0.08);
    box-shadow: 0 0 0 3px rgba(139, 92, 246, 0.1);
  }
`;

const FileUploadArea = styled.div`
  padding: 2rem;
  background: rgba(255, 255, 255, 0.03);
  border: 2px dashed rgba(139, 92, 246, 0.3);
  border-radius: 12px;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s;

  &:hover {
    background: rgba(255, 255, 255, 0.05);
    border-color: #8b5cf6;
  }

  svg {
    font-size: 2rem;
    color: #8b5cf6;
    margin-bottom: 0.75rem;
  }
`;

const UploadText = styled.p`
  font-size: 0.9rem;
  color: rgba(255, 255, 255, 0.7);
  margin-bottom: 0.5rem;
`;

const UploadHint = styled.span`
  font-size: 0.8rem;
  color: rgba(255, 255, 255, 0.5);
`;

const InterestsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  gap: 1rem;
`;

const InterestTag = styled.button`
  padding: 0.75rem 1rem;
  background: ${props => props.$selected ? 'linear-gradient(135deg, #8b5cf6, #3b82f6)' : 'rgba(255, 255, 255, 0.05)'};
  border: 1px solid ${props => props.$selected ? '#8b5cf6' : 'rgba(255, 255, 255, 0.1)'};
  border-radius: 50px;
  color: white;
  font-weight: 600;
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.3s;

  &:hover {
    background: ${props => props.$selected ? 'linear-gradient(135deg, #8b5cf6, #3b82f6)' : 'rgba(139, 92, 246, 0.2)'};
    transform: translateY(-2px);
  }
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 1rem;
  justify-content: space-between;
  margin-top: 2rem;

  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

const PrimaryButton = styled.button`
  flex: 1;
  background: linear-gradient(135deg, #8b5cf6, #3b82f6);
  color: white;
  padding: 1.25rem 2rem;
  border-radius: 12px;
  border: none;
  font-weight: 700;
  font-size: 1rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  transition: all 0.3s;
  box-shadow: 0 10px 30px rgba(139, 92, 246, 0.3);

  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 15px 40px rgba(139, 92, 246, 0.5);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const SecondaryButton = styled.button`
  flex: 1;
  background: transparent;
  color: #8b5cf6;
  padding: 1.25rem 2rem;
  border-radius: 12px;
  border: 2px solid rgba(139, 92, 246, 0.5);
  font-weight: 700;
  font-size: 1rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  transition: all 0.3s;

  &:hover {
    background: rgba(139, 92, 246, 0.1);
    border-color: #8b5cf6;
  }
`;

const SuccessMessage = styled.div`
  background: rgba(16, 185, 129, 0.1);
  border: 1px solid rgba(16, 185, 129, 0.3);
  border-radius: 12px;
  padding: 1.5rem;
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 2rem;

  svg {
    color: #10b981;
    font-size: 1.5rem;
    flex-shrink: 0;
  }
`;

const SuccessText = styled.div`
  flex: 1;

  h4 {
    font-size: 1rem;
    font-weight: 700;
    color: #10b981;
    margin-bottom: 0.25rem;
  }

  p {
    font-size: 0.9rem;
    color: rgba(255, 255, 255, 0.7);
  }
`;

export default function ProfileSetup() {
  const [currentStep, setCurrentStep] = useState(1);
  const [showSuccess, setShowSuccess] = useState(false);
  const [formData, setFormData] = useState({
    // Personal Information
    fullName: "",
    email: "",
    phone: "",
    dateOfBirth: "",
    gender: "",
    city: "",
    state: "",
    
    // Academic Information
    currentClass: "",
    schoolName: "",
    board: "",
    stream: "",
    percentage: "",
    subjects: "",
    
    // Career Preferences
    careerGoals: "",
    preferredCourses: [],
    interests: [],
    strengths: "",
    
    // Additional
    about: ""
  });

  const [selectedInterests, setSelectedInterests] = useState([]);

  const interests = [
    "Technology", "Science", "Mathematics", "Business", "Arts", "Design",
    "Healthcare", "Engineering", "Finance", "Marketing", "Education", "Sports"
  ];

  const handleInputChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleInterestToggle = (interest) => {
    setSelectedInterests(prev => 
      prev.includes(interest) 
        ? prev.filter(i => i !== interest)
        : [...prev, interest]
    );
  };

  const handleNext = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Save profile data
    const profileData = {
      ...formData,
      interests: selectedInterests,
      isProfileComplete: true,
      courseProgress: 25,
      assessmentScore: 0,
      roadmapProgress: 10,
      appliedColleges: 0
    };
    
    // Save to localStorage
    localStorage.setItem('studentProfile', JSON.stringify(profileData));
    
    console.log("Profile Data:", profileData);
    
    // Show success message
    setShowSuccess(true);
    
    // Redirect to dashboard after 2 seconds
    setTimeout(() => {
      window.location.href = '/dashboard';
    }, 2000);
  };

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
            <Title>Complete Your Profile</Title>
            <Subtitle>
              Help us understand you better to provide personalized career recommendations
            </Subtitle>
          </Header>

          <ProgressSection>
            <ProgressStep>
              <StepCircle $active={currentStep >= 1}>1</StepCircle>
              <StepLabel $active={currentStep >= 1}>Personal Info</StepLabel>
              {currentStep > 1 && <StepLine $active />}
            </ProgressStep>
            <ProgressStep>
              <StepCircle $active={currentStep >= 2}>2</StepCircle>
              <StepLabel $active={currentStep >= 2}>Academic Details</StepLabel>
              {currentStep > 2 && <StepLine $active />}
            </ProgressStep>
            <ProgressStep>
              <StepCircle $active={currentStep >= 3}>3</StepCircle>
              <StepLabel $active={currentStep >= 3}>Career Interests</StepLabel>
            </ProgressStep>
          </ProgressSection>

          {showSuccess && (
            <SuccessMessage>
              <FiCheckCircle />
              <SuccessText>
                <h4>Profile Completed Successfully!</h4>
                <p>Redirecting you to dashboard...</p>
              </SuccessText>
            </SuccessMessage>
          )}

          <FormCard as="form" onSubmit={handleSubmit}>
            {currentStep === 1 && (
              <>
                <FormSection>
                  <SectionTitle>
                    <FiUser />
                    Personal Information
                  </SectionTitle>
                  <FormGrid>
                    <FormGroup>
                      <Label>
                        <FiUser />
                        Full Name <span>*</span>
                      </Label>
                      <Input
                        type="text"
                        placeholder="Enter your full name"
                        value={formData.fullName}
                        onChange={(e) => handleInputChange('fullName', e.target.value)}
                        required
                      />
                    </FormGroup>

                    <FormGroup>
                      <Label>
                        <FiMail />
                        Email Address <span>*</span>
                      </Label>
                      <Input
                        type="email"
                        placeholder="your.email@example.com"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        required
                      />
                    </FormGroup>

                    <FormGroup>
                      <Label>
                        <FiPhone />
                        Phone Number <span>*</span>
                      </Label>
                      <Input
                        type="tel"
                        placeholder="9876543210"
                        value={formData.phone}
                        onChange={(e) => handleInputChange('phone', e.target.value)}
                        required
                        pattern="[0-9]{10}"
                      />
                    </FormGroup>

                    <FormGroup>
                      <Label>
                        <FiCalendar />
                        Date of Birth <span>*</span>
                      </Label>
                      <Input
                        type="date"
                        value={formData.dateOfBirth}
                        onChange={(e) => handleInputChange('dateOfBirth', e.target.value)}
                        required
                      />
                    </FormGroup>

                    <FormGroup>
                      <Label>
                        <FiUser />
                        Gender
                      </Label>
                      <Select
                        value={formData.gender}
                        onChange={(e) => handleInputChange('gender', e.target.value)}
                      >
                        <option value="">Select Gender</option>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                        <option value="other">Other</option>
                      </Select>
                    </FormGroup>

                    <FormGroup>
                      <Label>
                        <FiMapPin />
                        City <span>*</span>
                      </Label>
                      <Input
                        type="text"
                        placeholder="Enter your city"
                        value={formData.city}
                        onChange={(e) => handleInputChange('city', e.target.value)}
                        required
                      />
                    </FormGroup>

                    <FormGroup style={{ gridColumn: 'span 2' }}>
                      <Label>
                        <FiMapPin />
                        State <span>*</span>
                      </Label>
                      <Select
                        value={formData.state}
                        onChange={(e) => handleInputChange('state', e.target.value)}
                        required
                      >
                        <option value="">Select State</option>
                        <option value="kerala">Kerala</option>
                        <option value="karnataka">Karnataka</option>
                        <option value="tamil-nadu">Tamil Nadu</option>
                        <option value="maharashtra">Maharashtra</option>
                        <option value="delhi">Delhi</option>
                        <option value="other">Other</option>
                      </Select>
                    </FormGroup>
                  </FormGrid>
                </FormSection>
              </>
            )}

            {currentStep === 2 && (
              <>
                <FormSection>
                  <SectionTitle>
                    <FiBookOpen />
                    Academic Information
                  </SectionTitle>
                  <FormGrid>
                    <FormGroup>
                      <Label>
                        <FiBookOpen />
                        Current Class <span>*</span>
                      </Label>
                      <Select
                        value={formData.currentClass}
                        onChange={(e) => handleInputChange('currentClass', e.target.value)}
                        required
                      >
                        <option value="">Select Class</option>
                        <option value="10th">10th Standard</option>
                        <option value="11th">11th Standard</option>
                        <option value="12th">12th Standard</option>
                        <option value="completed">Completed +2</option>
                      </Select>
                    </FormGroup>

                    <FormGroup>
                      <Label>
                        <FiAward />
                        Board <span>*</span>
                      </Label>
                      <Select
                        value={formData.board}
                        onChange={(e) => handleInputChange('board', e.target.value)}
                        required
                      >
                        <option value="">Select Board</option>
                        <option value="cbse">CBSE</option>
                        <option value="icse">ICSE</option>
                        <option value="state">State Board</option>
                        <option value="igcse">IGCSE</option>
                      </Select>
                    </FormGroup>

                    <FormGroup style={{ gridColumn: 'span 2' }}>
                      <Label>
                        <FiBookOpen />
                        School Name <span>*</span>
                      </Label>
                      <Input
                        type="text"
                        placeholder="Enter your school name"
                        value={formData.schoolName}
                        onChange={(e) => handleInputChange('schoolName', e.target.value)}
                        required
                      />
                    </FormGroup>

                    <FormGroup>
                      <Label>
                        <FiTarget />
                        Stream <span>*</span>
                      </Label>
                      <Select
                        value={formData.stream}
                        onChange={(e) => handleInputChange('stream', e.target.value)}
                        required
                      >
                        <option value="">Select Stream</option>
                        <option value="science">Science</option>
                        <option value="commerce">Commerce</option>
                        <option value="arts">Arts</option>
                      </Select>
                    </FormGroup>

                    <FormGroup>
                      <Label>
                        <FiAward />
                        Percentage/CGPA <span>*</span>
                      </Label>
                      <Input
                        type="text"
                        placeholder="e.g., 92% or 9.2 CGPA"
                        value={formData.percentage}
                        onChange={(e) => handleInputChange('percentage', e.target.value)}
                        required
                      />
                    </FormGroup>

                    <FormGroup style={{ gridColumn: 'span 2' }}>
                      <Label>
                        <FiBookOpen />
                        Main Subjects
                      </Label>
                      <Input
                        type="text"
                        placeholder="e.g., Physics, Chemistry, Mathematics"
                        value={formData.subjects}
                        onChange={(e) => handleInputChange('subjects', e.target.value)}
                      />
                    </FormGroup>
                  </FormGrid>
                </FormSection>

                <FormSection>
                  <SectionTitle>
                    <FiUpload />
                    Upload Documents (Optional)
                  </SectionTitle>
                  <FileUploadArea>
                    <FiUpload />
                    <UploadText>Upload your marksheet or certificates</UploadText>
                    <UploadHint>PDF, JPG or PNG (Max 5MB)</UploadHint>
                  </FileUploadArea>
                </FormSection>
              </>
            )}

            {currentStep === 3 && (
              <>
                <FormSection>
                  <SectionTitle>
                    <FiTarget />
                    Career Goals
                  </SectionTitle>
                  <FormGrid $columns="1fr">
                    <FormGroup>
                      <Label>
                        <FiTarget />
                        What are your career aspirations? <span>*</span>
                      </Label>
                      <Textarea
                        placeholder="Tell us about your career goals and what you want to achieve..."
                        value={formData.careerGoals}
                        onChange={(e) => handleInputChange('careerGoals', e.target.value)}
                        required
                      />
                    </FormGroup>

                    <FormGroup>
                      <Label>
                        <FiAward />
                        Your Strengths
                      </Label>
                      <Textarea
                        placeholder="What are you good at? (e.g., problem-solving, creativity, leadership)"
                        value={formData.strengths}
                        onChange={(e) => handleInputChange('strengths', e.target.value)}
                      />
                    </FormGroup>
                  </FormGrid>
                </FormSection>

                <FormSection>
                  <SectionTitle>
                    <FiTarget />
                    Select Your Interests
                  </SectionTitle>
                  <InterestsGrid>
                    {interests.map((interest) => (
                      <InterestTag
                        key={interest}
                        type="button"
                        $selected={selectedInterests.includes(interest)}
                        onClick={() => handleInterestToggle(interest)}
                      >
                        {interest}
                      </InterestTag>
                    ))}
                  </InterestsGrid>
                </FormSection>

                <FormSection>
                  <FormGrid $columns="1fr">
                    <FormGroup>
                      <Label>
                        <FiUser />
                        About You
                      </Label>
                      <Textarea
                        placeholder="Tell us more about yourself, your hobbies, achievements..."
                        value={formData.about}
                        onChange={(e) => handleInputChange('about', e.target.value)}
                      />
                    </FormGroup>
                  </FormGrid>
                </FormSection>
              </>
            )}

            <ButtonGroup>
              {currentStep > 1 && (
                <SecondaryButton type="button" onClick={handleBack}>
                  <FiArrowLeft />
                  Previous
                </SecondaryButton>
              )}
              {currentStep < 3 ? (
                <PrimaryButton type="button" onClick={handleNext}>
                  Next
                  <FiArrowRight />
                </PrimaryButton>
              ) : (
                <PrimaryButton type="submit">
                  <FiCheckCircle />
                  Complete Profile
                </PrimaryButton>
              )}
            </ButtonGroup>
          </FormCard>
        </Content>
      </Container>
    </>
  );
}