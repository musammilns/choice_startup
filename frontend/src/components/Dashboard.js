import React, { useState, useEffect } from "react";
import styled, { keyframes, createGlobalStyle } from "styled-components";
import {
  FiUser,
  FiTarget,
  FiBookOpen,
  FiTrendingUp,
  FiAward,
  FiCalendar,
  FiBell,
  FiCheckCircle,
  FiArrowRight,
  FiZap,
  FiMap,
  FiBarChart2,
  FiX,
  FiLogOut,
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

const fadeIn = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;

const slideIn = keyframes`
  from { transform: translateX(100%); }
  to { transform: translateX(0); }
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
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 3rem;
  animation: ${fadeInUp} 0.8s ease-out;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 1rem;
    align-items: flex-start;
  }
`;

const WelcomeSection = styled.div`
  flex: 1;
`;

const WelcomeTitle = styled.h1`
  font-size: 2.5rem;
  font-weight: 900;
  margin-bottom: 0.5rem;
  background: linear-gradient(135deg, #8b5cf6, #3b82f6);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
`;

const WelcomeSubtitle = styled.p`
  font-size: 1.1rem;
  color: rgba(255, 255, 255, 0.7);
`;

const HeaderActions = styled.div`
  display: flex;
  gap: 1rem;
  align-items: center;

  @media (max-width: 768px) {
    flex-wrap: wrap;
    width: 100%;
  }
`;

const IconButton = styled.button`
  width: 45px;
  height: 45px;
  border-radius: 12px;
  background: rgba(139, 92, 246, 0.1);
  border: 1px solid rgba(139, 92, 246, 0.3);
  color: #a78bfa;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s;
  position: relative;

  &:hover {
    background: rgba(139, 92, 246, 0.2);
    transform: translateY(-2px);
  }
`;

const NotificationBadge = styled.span`
  position: absolute;
  top: -5px;
  right: -5px;
  width: 18px;
  height: 18px;
  background: #ef4444;
  border-radius: 50%;
  font-size: 0.7rem;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const ProfileButton = styled.button`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  background: rgba(139, 92, 246, 0.1);
  border: 1px solid rgba(139, 92, 246, 0.3);
  color: white;
  padding: 0.75rem 1.25rem;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.3s;

  &:hover {
    background: rgba(139, 92, 246, 0.2);
  }
`;

const LogoutButton = styled.button`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: linear-gradient(135deg, #ef4444, #dc2626);
  border: none;
  color: white;
  padding: 0.75rem 1.25rem;
  border-radius: 12px;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.3s;
  box-shadow: 0 4px 15px rgba(239, 68, 68, 0.3);

  &:hover {
    background: linear-gradient(135deg, #dc2626, #b91c1c);
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(239, 68, 68, 0.4);
  }

  &:active {
    transform: translateY(0);
  }

  @media (max-width: 768px) {
    width: 100%;
    justify-content: center;
  }
`;

const Avatar = styled.div`
  width: 35px;
  height: 35px;
  border-radius: 50%;
  background: linear-gradient(135deg, #8b5cf6, #3b82f6);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 1.1rem;
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  margin-bottom: 3rem;
  animation: ${fadeInUp} 0.8s ease-out 0.2s both;
`;

const StatCard = styled.div`
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 16px;
  padding: 1.5rem;
  transition: all 0.3s;

  &:hover {
    transform: translateY(-5px);
    background: rgba(255, 255, 255, 0.08);
    box-shadow: 0 10px 40px rgba(139, 92, 246, 0.2);
  }
`;

const StatHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
`;

const StatIcon = styled.div`
  width: 50px;
  height: 50px;
  border-radius: 12px;
  background: ${props => props.$color || 'linear-gradient(135deg, #8b5cf6, #3b82f6)'};
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
`;

const StatValue = styled.div`
  font-size: 2rem;
  font-weight: 900;
  color: white;
  margin-bottom: 0.5rem;
`;

const StatLabel = styled.div`
  font-size: 0.9rem;
  color: rgba(255, 255, 255, 0.7);
`;

const MainGrid = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 2rem;
  animation: ${fadeInUp} 0.8s ease-out 0.3s both;

  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
  }
`;

const Section = styled.div`
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  padding: 2rem;
`;

const SectionHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
`;

const SectionTitle = styled.h2`
  font-size: 1.5rem;
  font-weight: 700;
  color: white;
  display: flex;
  align-items: center;
  gap: 0.75rem;
`;

const ViewAllButton = styled.button`
  background: transparent;
  border: none;
  color: #8b5cf6;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transition: all 0.3s;

  &:hover {
    color: #a78bfa;
    transform: translateX(3px);
  }
`;

const ProgressCard = styled.div`
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  padding: 1.25rem;
  margin-bottom: 1rem;
  transition: all 0.3s;

  &:hover {
    background: rgba(255, 255, 255, 0.05);
    transform: translateX(5px);
  }
`;

const ProgressHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
`;

const ProgressTitle = styled.h4`
  font-size: 1rem;
  font-weight: 600;
  color: white;
`;

const ProgressPercentage = styled.span`
  font-size: 0.9rem;
  font-weight: 700;
  color: #8b5cf6;
`;

const ProgressBar = styled.div`
  width: 100%;
  height: 8px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 50px;
  overflow: hidden;
`;

const ProgressFill = styled.div`
  height: 100%;
  width: ${props => props.$percentage || 0}%;
  background: linear-gradient(90deg, #8b5cf6, #3b82f6);
  border-radius: 50px;
  transition: width 0.5s ease;
`;

const ActionCard = styled.div`
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-left: 4px solid ${props => props.$color || '#8b5cf6'};
  border-radius: 12px;
  padding: 1.25rem;
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  gap: 1rem;
  cursor: pointer;
  transition: all 0.3s;

  &:hover {
    background: rgba(255, 255, 255, 0.05);
    transform: translateX(5px);
  }
`;

const ActionIcon = styled.div`
  width: 45px;
  height: 45px;
  border-radius: 12px;
  background: ${props => props.$color || 'rgba(139, 92, 246, 0.2)'};
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${props => props.$iconColor || '#8b5cf6'};
  flex-shrink: 0;
`;

const ActionContent = styled.div`
  flex: 1;
`;

const ActionTitle = styled.h4`
  font-size: 1rem;
  font-weight: 600;
  color: white;
  margin-bottom: 0.25rem;
`;

const ActionDescription = styled.p`
  font-size: 0.85rem;
  color: rgba(255, 255, 255, 0.6);
`;

const NotificationCard = styled.div`
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  padding: 1rem;
  margin-bottom: 1rem;
  display: flex;
  gap: 1rem;
  transition: all 0.3s;

  &:hover {
    background: rgba(255, 255, 255, 0.05);
  }
`;

const NotificationIcon = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: ${props => props.$color || 'rgba(139, 92, 246, 0.2)'};
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${props => props.$iconColor || '#8b5cf6'};
  flex-shrink: 0;
`;

const NotificationContent = styled.div`
  flex: 1;
`;

const NotificationTitle = styled.h5`
  font-size: 0.95rem;
  font-weight: 600;
  color: white;
  margin-bottom: 0.25rem;
`;

const NotificationTime = styled.span`
  font-size: 0.75rem;
  color: rgba(255, 255, 255, 0.5);
`;

const QuickActionsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
  margin-top: 1.5rem;
`;

const QuickActionButton = styled.button`
  background: rgba(139, 92, 246, 0.1);
  border: 1px solid rgba(139, 92, 246, 0.3);
  border-radius: 12px;
  padding: 1.25rem;
  color: white;
  cursor: pointer;
  transition: all 0.3s;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
  text-align: center;

  &:hover {
    background: rgba(139, 92, 246, 0.2);
    transform: translateY(-3px);
    box-shadow: 0 10px 30px rgba(139, 92, 246, 0.3);
  }

  svg {
    font-size: 1.5rem;
    color: #8b5cf6;
  }
`;

const QuickActionLabel = styled.span`
  font-size: 0.9rem;
  font-weight: 600;
`;

const ModalOverlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.7);
  backdrop-filter: blur(5px);
  z-index: 1000;
  animation: ${fadeIn} 0.3s ease-out;
  display: ${props => props.$isOpen ? 'block' : 'none'};
`;

const Sidebar = styled.div`
  position: fixed;
  right: 0;
  top: 0;
  height: 100vh;
  width: min(500px, 90vw);
  background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%);
  box-shadow: -10px 0 50px rgba(0, 0, 0, 0.5);
  z-index: 1001;
  overflow-y: auto;
  animation: ${slideIn} 0.3s ease-out;
  display: ${props => props.$isOpen ? 'block' : 'none'};
`;

const SidebarHeader = styled.div`
  padding: 2rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  display: flex;
  justify-content: space-between;
  align-items: center;
  position: sticky;
  top: 0;
  background: rgba(30, 41, 59, 0.95);
  backdrop-filter: blur(10px);
  z-index: 10;
`;

const SidebarTitle = styled.h2`
  font-size: 1.75rem;
  font-weight: 800;
  color: white;
  display: flex;
  align-items: center;
  gap: 0.75rem;
`;

const CloseButton = styled.button`
  width: 40px;
  height: 40px;
  border-radius: 10px;
  background: rgba(139, 92, 246, 0.1);
  border: 1px solid rgba(139, 92, 246, 0.3);
  color: #a78bfa;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s;

  &:hover {
    background: rgba(139, 92, 246, 0.2);
    transform: rotate(90deg);
  }
`;

const SidebarContent = styled.div`
  padding: 2rem;
`;

export default function StudentDashboard() {
  const [notifications] = useState(3);
  const [showProgressModal, setShowProgressModal] = useState(false);
  const [showNotificationsModal, setShowNotificationsModal] = useState(false);
  const [studentData, setStudentData] = useState({
    name: "Guest User",
    email: "guest@email.com",
    phone: "",
    stream: "",
    percentage: "",
    courseProgress: 0,
    assessmentScore: 0,
    roadmapProgress: 0,
    appliedColleges: 0,
    isProfileComplete: false
  });

  useEffect(() => {
    const loadProfile = () => {
      try {
        const savedProfile = localStorage.getItem('studentProfile');
        
        if (savedProfile) {
          const profile = JSON.parse(savedProfile);
          
          setStudentData({
            name: profile.fullName || profile.name || "Guest User",
            email: profile.email || "guest@email.com",
            phone: profile.phone || "",
            stream: profile.stream || "",
            percentage: profile.percentage || "",
            courseProgress: profile.courseProgress || 25,
            assessmentScore: profile.assessmentScore || 0,
            roadmapProgress: profile.roadmapProgress || 10,
            appliedColleges: profile.appliedColleges || 0,
            isProfileComplete: profile.isProfileComplete || false
          });
        }
      } catch (error) {
        console.error("Error loading profile:", error);
      }
    };

    loadProfile();

    const handleStorageChange = (e) => {
      if (e.key === 'studentProfile') {
        loadProfile();
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const handleLogout = () => {
    // Clear user data from localStorage
    localStorage.removeItem('studentProfile');
    localStorage.removeItem('isLoggedIn');
    
    // Navigate to signup page
    window.location.href = '/signup';
  };

  const allProgressItems = [
    { title: "Career Assessment", percentage: studentData.assessmentScore, icon: FiCheckCircle, description: "Complete your personality and aptitude test" },
    { title: "UG Course Selection", percentage: 75, icon: FiBookOpen, description: "Choose your ideal undergraduate program" },
    { title: "College Research", percentage: 60, icon: FiTarget, description: "Explore and shortlist colleges" },
    { title: "Roadmap Planning", percentage: studentData.roadmapProgress, icon: FiMap, description: "Build your 10-year career plan" },
    { title: "Application Prep", percentage: 40, icon: FiAward, description: "Prepare application documents" },
    { title: "Interview Skills", percentage: 30, icon: FiUser, description: "Practice mock interviews" },
    { title: "Skill Development", percentage: 55, icon: FiTrendingUp, description: "Complete required certifications" },
    { title: "Networking", percentage: 20, icon: FiZap, description: "Connect with mentors and peers" }
  ];

  const allNotifications = [
    {
      title: "New college match found!",
      time: "2 hours ago",
      description: "IIT Madras matches your profile and preferences",
      icon: FiAward,
      color: "rgba(16, 185, 129, 0.2)",
      iconColor: "#10b981"
    },
    {
      title: "Upcoming deadline: Application",
      time: "5 hours ago",
      description: "NIT Trichy application closes in 3 days",
      icon: FiCalendar,
      color: "rgba(239, 68, 68, 0.2)",
      iconColor: "#ef4444"
    },
    {
      title: "New job market report available",
      time: "1 day ago",
      description: "AI/ML sector showing 45% growth",
      icon: FiTrendingUp,
      color: "rgba(59, 130, 246, 0.2)",
      iconColor: "#3b82f6"
    },
    {
      title: "Assessment results ready",
      time: "2 days ago",
      description: "Your career assessment has been evaluated",
      icon: FiCheckCircle,
      color: "rgba(139, 92, 246, 0.2)",
      iconColor: "#8b5cf6"
    },
    {
      title: "Scholarship opportunity",
      time: "3 days ago",
      description: "You're eligible for merit scholarship",
      icon: FiAward,
      color: "rgba(245, 158, 11, 0.2)",
      iconColor: "#f59e0b"
    },
    {
      title: "New mentor assigned",
      time: "4 days ago",
      description: "Connect with your career mentor",
      icon: FiUser,
      color: "rgba(16, 185, 129, 0.2)",
      iconColor: "#10b981"
    },
    {
      title: "Course recommendation updated",
      time: "5 days ago",
      description: "Based on your latest assessment",
      icon: FiBookOpen,
      color: "rgba(59, 130, 246, 0.2)",
      iconColor: "#3b82f6"
    },
    {
      title: "Webinar invitation",
      time: "6 days ago",
      description: "Career planning for Engineering students",
      icon: FiCalendar,
      color: "rgba(139, 92, 246, 0.2)",
      iconColor: "#8b5cf6"
    }
  ];

  const progressItems = allProgressItems.slice(0, 4);
  const recentNotifications = allNotifications.slice(0, 3);

  const handleCompleteProfile = () => {
    window.location.href = '/profile-setup';
  };

  const handleTakeAssessment = () => {
    window.location.href = '/assessment';
  };

  const handleExploreColleges = () => {
    window.location.href = '/college-guidance';
  };

  const handleBuildRoadmap = () => {
    window.location.href = '/roadmap-designer';
  };

  const handleBrowseCourses = () => {
    window.location.href = '/ug-course';
  };

  const handleViewRoadmap = () => {
    window.location.href = '/roadmap-designer';
  };

  const handleJobMarket = () => {
    window.location.href = '/job-market';
  };

  const recommendedActions = [
    {
      title: studentData.isProfileComplete ? "Update Your Profile" : "Complete Your Profile",
      description: "Add your academic details and preferences",
      icon: FiUser,
      color: "rgba(59, 130, 246, 0.2)",
      iconColor: "#3b82f6",
      borderColor: "#3b82f6",
      onClick: handleCompleteProfile
    },
    {
      title: "Take Career Assessment",
      description: "Discover your ideal career path",
      icon: FiTarget,
      color: "rgba(139, 92, 246, 0.2)",
      iconColor: "#8b5cf6",
      borderColor: "#8b5cf6",
      onClick: handleTakeAssessment
    },
    {
      title: "Explore Colleges",
      description: "Find colleges that match your goals",
      icon: FiBookOpen,
      color: "rgba(16, 185, 129, 0.2)",
      iconColor: "#10b981",
      borderColor: "#10b981",
      onClick: handleExploreColleges
    },
    {
      title: "Build Your Roadmap",
      description: "Create your 10-year career plan",
      icon: FiMap,
      color: "rgba(245, 158, 11, 0.2)",
      iconColor: "#f59e0b",
      borderColor: "#f59e0b",
      onClick: handleBuildRoadmap
    }
  ];

  const firstName = studentData.name.split(' ')[0];
  
  const getInitials = (name) => {
    const names = name.trim().split(' ');
    if (names.length === 1) {
      return names[0].charAt(0).toUpperCase();
    }
    return (names[0].charAt(0) + names[names.length - 1].charAt(0)).toUpperCase();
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
            <WelcomeSection>
              <WelcomeTitle>Welcome back, {firstName}! 👋</WelcomeTitle>
              <WelcomeSubtitle>Ready to continue your career journey?</WelcomeSubtitle>
            </WelcomeSection>
            <HeaderActions>
              <IconButton onClick={() => setShowNotificationsModal(true)}>
                <FiBell size={20} />
                {notifications > 0 && <NotificationBadge>{notifications}</NotificationBadge>}
              </IconButton>
              <ProfileButton onClick={() => window.location.href = '/profile-setup'}>
                <Avatar>{getInitials(studentData.name)}</Avatar>
                <span>{studentData.name}</span>
              </ProfileButton>
              <LogoutButton onClick={handleLogout}>
                <FiLogOut size={18} />
                Logout
              </LogoutButton>
            </HeaderActions>
          </Header>

          <StatsGrid>
            <StatCard>
              <StatHeader>
                <StatIcon $color="linear-gradient(135deg, #8b5cf6, #3b82f6)">
                  <FiTarget size={24} />
                </StatIcon>
              </StatHeader>
              <StatValue>{studentData.courseProgress}%</StatValue>
              <StatLabel>Course Progress</StatLabel>
            </StatCard>

            <StatCard>
              <StatHeader>
                <StatIcon $color="linear-gradient(135deg, #10b981, #059669)">
                  <FiAward size={24} />
                </StatIcon>
              </StatHeader>
              <StatValue>{studentData.assessmentScore}%</StatValue>
              <StatLabel>Assessment Score</StatLabel>
            </StatCard>

            <StatCard>
              <StatHeader>
                <StatIcon $color="linear-gradient(135deg, #f59e0b, #d97706)">
                  <FiMap size={24} />
                </StatIcon>
              </StatHeader>
              <StatValue>{studentData.roadmapProgress}%</StatValue>
              <StatLabel>Roadmap Completion</StatLabel>
            </StatCard>

            <StatCard>
              <StatHeader>
                <StatIcon $color="linear-gradient(135deg, #ec4899, #be185d)">
                  <FiBookOpen size={24} />
                </StatIcon>
              </StatHeader>
              <StatValue>{studentData.appliedColleges}</StatValue>
              <StatLabel>Colleges Applied</StatLabel>
            </StatCard>
          </StatsGrid>

          <MainGrid>
            <div>
              <Section>
                <SectionHeader>
                  <SectionTitle>
                    <FiBarChart2 /> Your Progress
                  </SectionTitle>
                  <ViewAllButton onClick={() => setShowProgressModal(true)}>
                    View All <FiArrowRight />
                  </ViewAllButton>
                </SectionHeader>

                {progressItems.map((item, index) => (
                  <ProgressCard key={index}>
                    <ProgressHeader>
                      <ProgressTitle>
                        <item.icon size={18} style={{ display: 'inline', marginRight: '0.5rem', color: '#8b5cf6' }} />
                        {item.title}
                      </ProgressTitle>
                      <ProgressPercentage>{item.percentage}%</ProgressPercentage>
                    </ProgressHeader>
                    <ProgressBar>
                      <ProgressFill $percentage={item.percentage} />
                    </ProgressBar>
                  </ProgressCard>
                ))}
              </Section>

              <Section style={{ marginTop: '2rem' }}>
                <SectionHeader>
                  <SectionTitle>
                    <FiZap /> Recommended Actions
                  </SectionTitle>
                </SectionHeader>

                {recommendedActions.map((action, index) => (
                  <ActionCard 
                    key={index} 
                    $color={action.borderColor}
                    onClick={action.onClick}
                  >
                    <ActionIcon $color={action.color} $iconColor={action.iconColor}>
                      <action.icon size={20} />
                    </ActionIcon>
                    <ActionContent>
                      <ActionTitle>{action.title}</ActionTitle>
                      <ActionDescription>{action.description}</ActionDescription>
                    </ActionContent>
                    <FiArrowRight size={20} color="#8b5cf6" />
                  </ActionCard>
                ))}
              </Section>
            </div>

            <div>
              <Section>
                <SectionHeader>
                  <SectionTitle>
                    <FiBell /> Recent Updates
                  </SectionTitle>
                  <ViewAllButton onClick={() => setShowNotificationsModal(true)}>
                    View All <FiArrowRight />
                  </ViewAllButton>
                </SectionHeader>

                {recentNotifications.map((notification, index) => (
                  <NotificationCard key={index}>
                    <NotificationIcon $color={notification.color} $iconColor={notification.iconColor}>
                      <notification.icon size={18} />
                    </NotificationIcon>
                    <NotificationContent>
                      <NotificationTitle>{notification.title}</NotificationTitle>
                      <NotificationTime>{notification.time}</NotificationTime>
                    </NotificationContent>
                  </NotificationCard>
                ))}
              </Section>

              <Section style={{ marginTop: '2rem' }}>
                <SectionTitle style={{ marginBottom: '1.5rem' }}>
                  <FiZap /> Quick Actions
                </SectionTitle>

                <QuickActionsGrid>
                  <QuickActionButton onClick={handleBrowseCourses}>
                    <FiBookOpen />
                    <QuickActionLabel>Browse Courses</QuickActionLabel>
                  </QuickActionButton>
                  <QuickActionButton onClick={handleViewRoadmap}>
                    <FiTarget />
                    <QuickActionLabel>View Roadmap</QuickActionLabel>
                  </QuickActionButton>
                  <QuickActionButton onClick={handleJobMarket}>
                    <FiTrendingUp />
                    <QuickActionLabel>Job Market</QuickActionLabel>
                  </QuickActionButton>
                  <QuickActionButton>
                    <FiCalendar />
                    <QuickActionLabel>My Calendar</QuickActionLabel>
                  </QuickActionButton>
                </QuickActionsGrid>
              </Section>
            </div>
          </MainGrid>
        </Content>

        <ModalOverlay $isOpen={showProgressModal} onClick={() => setShowProgressModal(false)} />
        <Sidebar $isOpen={showProgressModal}>
          <SidebarHeader>
            <SidebarTitle>
              <FiBarChart2 /> All Progress Items
            </SidebarTitle>
            <CloseButton onClick={() => setShowProgressModal(false)}>
              <FiX size={20} />
            </CloseButton>
          </SidebarHeader>
          <SidebarContent>
            {allProgressItems.map((item, index) => (
              <ProgressCard key={index}>
                <ProgressHeader>
                  <ProgressTitle>
                    <item.icon size={18} style={{ display: 'inline', marginRight: '0.5rem', color: '#8b5cf6' }} />
                    {item.title}
                  </ProgressTitle>
                  <ProgressPercentage>{item.percentage}%</ProgressPercentage>
                </ProgressHeader>
                <ActionDescription style={{ marginBottom: '1rem', color: 'rgba(255, 255, 255, 0.6)' }}>
                  {item.description}
                </ActionDescription>
                <ProgressBar>
                  <ProgressFill $percentage={item.percentage} />
                </ProgressBar>
              </ProgressCard>
            ))}
          </SidebarContent>
        </Sidebar>

        <ModalOverlay $isOpen={showNotificationsModal} onClick={() => setShowNotificationsModal(false)} />
        <Sidebar $isOpen={showNotificationsModal}>
          <SidebarHeader>
            <SidebarTitle>
              <FiBell /> All Notifications
            </SidebarTitle>
            <CloseButton onClick={() => setShowNotificationsModal(false)}>
              <FiX size={20} />
            </CloseButton>
          </SidebarHeader>
          <SidebarContent>
            {allNotifications.map((notification, index) => (
              <NotificationCard key={index} style={{ marginBottom: '1.5rem' }}>
                <NotificationIcon $color={notification.color} $iconColor={notification.iconColor}>
                  <notification.icon size={18} />
                </NotificationIcon>
                <NotificationContent>
                  <NotificationTitle>{notification.title}</NotificationTitle>
                  <ActionDescription style={{ margin: '0.5rem 0', color: 'rgba(255, 255, 255, 0.7)' }}>
                    {notification.description}
                  </ActionDescription>
                  <NotificationTime>{notification.time}</NotificationTime>
                </NotificationContent>
              </NotificationCard>
            ))}
          </SidebarContent>
        </Sidebar>
      </Container>
    </>
  );
}