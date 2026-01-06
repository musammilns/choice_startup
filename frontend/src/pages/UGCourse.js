import React, { useState } from "react";
import styled, { keyframes, createGlobalStyle } from "styled-components";
import { FiArrowLeft,FiBookOpen,FiChevronDown,FiChevronUp,FiZap } from "react-icons/fi";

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
  max-width: 1400px;
  margin: 0 auto;
  padding: 2rem;
`;

const Header = styled.div`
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
  max-width: 900px;
  line-height: 1.6;
`;

const CategoryGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 2rem;
  animation: ${fadeInUp} 0.8s ease-out 0.2s both;
`;

const CategoryCard = styled.div`
  background: rgba(255, 255, 255, 0.03);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  padding: 2rem;
  transition: all 0.4s;
  animation: ${fadeInUp} 0.6s ease-out both;
  animation-delay: ${props => props.$delay || '0s'};

  &:hover {
    transform: translateY(-5px);
    border-color: rgba(139, 92, 246, 0.4);
    box-shadow: 0 20px 60px rgba(139, 92, 246, 0.2);
  }
`;

const CategoryHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1.5rem;
`;

const CategoryIcon = styled.div`
  font-size: 3rem;
  animation: ${float} 3s ease-in-out infinite;
`;

const CategoryTitleBox = styled.div`
  flex: 1;
`;

const CategoryTitle = styled.h3`
  font-size: 1.5rem;
  font-weight: 700;
  color: white;
  margin-bottom: 0.5rem;
`;

const CategoryDescription = styled.p`
  font-size: 0.9rem;
  color: rgba(255, 255, 255, 0.6);
  line-height: 1.5;
`;

const CourseList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const CourseItem = styled.div`
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-left: 3px solid #8b5cf6;
  border-radius: 12px;
  padding: 1.25rem;
  transition: all 0.3s;

  &:hover {
    background: rgba(255, 255, 255, 0.08);
    border-left-color: #3b82f6;
  }
`;

const CourseName = styled.h4`
  font-size: 1.1rem;
  font-weight: 600;
  color: white;
  margin-bottom: 0.5rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;

  svg {
    color: #8b5cf6;
  }
`;

const CourseBrief = styled.p`
  font-size: 0.9rem;
  color: rgba(255, 255, 255, 0.7);
  line-height: 1.5;
  margin-bottom: 0.75rem;
`;

const ExpandButton = styled.button`
  background: transparent;
  border: none;
  color: #8b5cf6;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 0;
  transition: all 0.3s;

  &:hover {
    color: #a78bfa;
    transform: translateX(3px);
  }

  svg {
    transition: transform 0.3s;
  }
`;

const DetailSection = styled.div`
  max-height: ${props => props.$expanded ? '1000px' : '0'};
  overflow: hidden;
  transition: max-height 0.5s ease;
  margin-top: ${props => props.$expanded ? '1rem' : '0'};
`;

const DetailList = styled.ul`
  list-style: none;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const DetailItem = styled.li`
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  font-size: 0.875rem;
  color: rgba(255, 255, 255, 0.7);
  line-height: 1.6;
  padding: 0.5rem;
  background: rgba(139, 92, 246, 0.05);
  border-radius: 8px;

  svg {
    color: #8b5cf6;
    flex-shrink: 0;
    margin-top: 0.2rem;
  }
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

  &:hover {
    transform: translateY(-5px);
    background: rgba(139, 92, 246, 0.15);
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

export default function UGCoursePage() {
  const [expandedCourses, setExpandedCourses] = useState({});

  const toggleCourse = (courseId) => {
    setExpandedCourses(prev => ({
      ...prev,
      [courseId]: !prev[courseId]
    }));
  };

  const categories = [
    {
      icon: "💻",
      title: "Engineering & Technology",
      description: "Build innovative solutions and shape the future with cutting-edge technology courses.",
      courses: [
        {
          id: "cse",
          name: "B.Tech in Computer Science & Engineering",
          brief: "Master programming, AI, machine learning, and software development.",
          details: [
            "Duration: 4 years",
            "Top Skills: Python, Java, Data Structures, Algorithms, Web Development",
            "Career Options: Software Engineer, Data Scientist, AI Specialist, Full Stack Developer",
            "Average Starting Salary: ₹6-15 LPA",
            "Top Recruiters: Google, Microsoft, Amazon, TCS, Infosys"
          ]
        },
        {
          id: "ece",
          name: "B.Tech in Electronics & Communication",
          brief: "Explore the world of circuits, telecommunications, and embedded systems.",
          details: [
            "Duration: 4 years",
            "Top Skills: Circuit Design, Signal Processing, VLSI, Embedded Systems",
            "Career Options: Electronics Engineer, Network Engineer, Hardware Designer",
            "Average Starting Salary: ₹5-12 LPA",
            "Growing demand in IoT and 5G technology sectors"
          ]
        },
        {
          id: "mech",
          name: "B.Tech in Mechanical Engineering",
          brief: "Design, analyze, and manufacture mechanical systems and machinery.",
          details: [
            "Duration: 4 years",
            "Top Skills: CAD/CAM, Thermodynamics, Manufacturing, Robotics",
            "Career Options: Mechanical Engineer, Automotive Designer, Production Manager",
            "Average Starting Salary: ₹4-10 LPA",
            "Opportunities in automotive, aerospace, and manufacturing industries"
          ]
        }
      ]
    },
    {
      icon: "🔬",
      title: "Science & Research",
      description: "Discover the mysteries of nature through rigorous scientific study and experimentation.",
      courses: [
        {
          id: "biotech",
          name: "B.Sc in Biotechnology",
          brief: "Combine biology with technology to develop solutions in healthcare and agriculture.",
          details: [
            "Duration: 3 years",
            "Top Skills: Genetic Engineering, Microbiology, Biochemistry, Bioinformatics",
            "Career Options: Biotech Researcher, Quality Control Analyst, Clinical Research Associate",
            "Average Starting Salary: ₹3-8 LPA",
            "Growing field with opportunities in pharmaceuticals and research labs"
          ]
        },
        {
          id: "physics",
          name: "B.Sc in Physics",
          brief: "Understand the fundamental laws governing the universe and matter.",
          details: [
            "Duration: 3 years",
            "Top Skills: Quantum Mechanics, Thermodynamics, Research Methodology",
            "Career Options: Research Scientist, Data Analyst, Radiation Physicist",
            "Average Starting Salary: ₹3-7 LPA",
            "Pathway to higher research and academic careers"
          ]
        },
        {
          id: "chem",
          name: "B.Sc in Chemistry",
          brief: "Study the composition, properties, and reactions of substances.",
          details: [
            "Duration: 3 years",
            "Top Skills: Analytical Chemistry, Organic Chemistry, Laboratory Techniques",
            "Career Options: Chemist, Quality Assurance Analyst, Pharmaceutical Researcher",
            "Average Starting Salary: ₹3-7 LPA",
            "Essential for careers in pharmaceuticals, cosmetics, and materials science"
          ]
        }
      ]
    },
    {
      icon: "💼",
      title: "Commerce & Business",
      description: "Master the art of business management, finance, and entrepreneurship.",
      courses: [
        {
          id: "bcom",
          name: "B.Com (Honours)",
          brief: "Develop expertise in accounting, finance, taxation, and business management.",
          details: [
            "Duration: 3 years",
            "Top Skills: Accounting, Financial Management, Taxation, Business Law",
            "Career Options: Chartered Accountant, Financial Analyst, Tax Consultant, Investment Banker",
            "Average Starting Salary: ₹3-8 LPA",
            "Gateway to professional courses like CA, CMA, CS"
          ]
        },
        {
          id: "bba",
          name: "Bachelor of Business Administration (BBA)",
          brief: "Learn core business principles including marketing, HR, and operations management.",
          details: [
            "Duration: 3 years",
            "Top Skills: Marketing, Human Resources, Operations, Strategic Planning",
            "Career Options: Business Manager, Marketing Executive, HR Professional",
            "Average Starting Salary: ₹3-7 LPA",
            "Perfect foundation for MBA and management careers"
          ]
        },
        {
          id: "economics",
          name: "B.A. in Economics",
          brief: "Analyze economic systems, policies, and their impact on society.",
          details: [
            "Duration: 3 years",
            "Top Skills: Microeconomics, Macroeconomics, Econometrics, Data Analysis",
            "Career Options: Economist, Policy Analyst, Financial Consultant",
            "Average Starting Salary: ₹4-9 LPA",
            "Valuable in banking, consulting, and government sectors"
          ]
        }
      ]
    },
    {
      icon: "🎨",
      title: "Arts & Design",
      description: "Express creativity through visual arts, architecture, and design thinking.",
      courses: [
        {
          id: "barch",
          name: "Bachelor of Architecture (B.Arch)",
          brief: "Design sustainable buildings and create innovative architectural solutions.",
          details: [
            "Duration: 5 years",
            "Top Skills: Architectural Design, AutoCAD, 3D Modeling, Sustainable Design",
            "Career Options: Architect, Urban Planner, Interior Designer, Landscape Architect",
            "Average Starting Salary: ₹4-10 LPA",
            "Requires NATA exam qualification for admission"
          ]
        },
        {
          id: "bdes",
          name: "Bachelor of Design (B.Des)",
          brief: "Create compelling visual experiences across fashion, product, and communication design.",
          details: [
            "Duration: 4 years",
            "Top Skills: Graphic Design, UX/UI, Fashion Design, Product Design",
            "Career Options: Fashion Designer, UX Designer, Product Designer, Creative Director",
            "Average Starting Salary: ₹3-8 LPA",
            "Growing demand in e-commerce, startups, and design agencies"
          ]
        },
        {
          id: "finearts",
          name: "Bachelor of Fine Arts (BFA)",
          brief: "Develop artistic skills in painting, sculpture, and visual communication.",
          details: [
            "Duration: 3-4 years",
            "Top Skills: Drawing, Painting, Sculpture, Art History, Digital Art",
            "Career Options: Artist, Art Director, Illustrator, Gallery Curator",
            "Average Starting Salary: ₹2-6 LPA",
            "Portfolio-based career with freelance opportunities"
          ]
        }
      ]
    },
    {
      icon: "🧠",
      title: "Humanities & Social Sciences",
      description: "Understand human behavior, society, and culture through various lenses.",
      courses: [
        {
          id: "psych",
          name: "B.A. in Psychology",
          brief: "Study the human mind, behavior patterns, and mental processes.",
          details: [
            "Duration: 3 years",
            "Top Skills: Counseling, Research Methods, Cognitive Psychology, Clinical Assessment",
            "Career Options: Clinical Psychologist, Counselor, HR Professional, Researcher",
            "Average Starting Salary: ₹3-7 LPA",
            "Requires M.A. and licensing for clinical practice"
          ]
        },
        {
          id: "socio",
          name: "B.A. in Sociology",
          brief: "Analyze social structures, relationships, and cultural phenomena.",
          details: [
            "Duration: 3 years",
            "Top Skills: Social Research, Statistics, Cultural Analysis, Community Development",
            "Career Options: Social Worker, NGO Manager, Policy Researcher, HR Consultant",
            "Average Starting Salary: ₹2-6 LPA",
            "Important for social impact and development sectors"
          ]
        },
        {
          id: "polsci",
          name: "B.A. in Political Science",
          brief: "Understand governance, international relations, and political systems.",
          details: [
            "Duration: 3 years",
            "Top Skills: Political Analysis, Public Policy, International Relations, Governance",
            "Career Options: Civil Services, Diplomat, Policy Analyst, Political Consultant",
            "Average Starting Salary: ₹3-8 LPA",
            "Excellent preparation for UPSC and administrative services"
          ]
        }
      ]
    },
    {
      icon: "🏥",
      title: "Healthcare & Medicine",
      description: "Contribute to health and wellness through medical science and allied healthcare.",
      courses: [
        {
          id: "mbbs",
          name: "MBBS (Bachelor of Medicine, Bachelor of Surgery)",
          brief: "Become a medical doctor and diagnose, treat, and prevent diseases.",
          details: [
            "Duration: 5.5 years (including internship)",
            "Top Skills: Medical Diagnosis, Surgery, Patient Care, Research",
            "Career Options: Doctor, Surgeon, Medical Researcher, Public Health Officer",
            "Average Starting Salary: ₹6-12 LPA",
            "Requires NEET qualification with high scores"
          ]
        },
        {
          id: "bpharm",
          name: "Bachelor of Pharmacy (B.Pharm)",
          brief: "Learn about drug composition, effects, and pharmaceutical care.",
          details: [
            "Duration: 4 years",
            "Top Skills: Pharmacology, Drug Manufacturing, Quality Control, Clinical Pharmacy",
            "Career Options: Pharmacist, Drug Inspector, Research Scientist, Pharmaceutical Sales",
            "Average Starting Salary: ₹3-7 LPA",
            "Growing industry with diverse career paths"
          ]
        },
        {
          id: "nursing",
          name: "B.Sc in Nursing",
          brief: "Provide compassionate patient care and support in healthcare settings.",
          details: [
            "Duration: 4 years",
            "Top Skills: Patient Care, Medical Procedures, Emergency Response, Healthcare Management",
            "Career Options: Registered Nurse, Nursing Supervisor, Healthcare Administrator",
            "Average Starting Salary: ₹3-6 LPA",
            "High demand globally with excellent job security"
          ]
        }
      ]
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

        <Content>
          <Header>
            <BackButton onClick={() => window.history.back()}>
              <FiArrowLeft />
              Back
            </BackButton>
            <Title>UG Course Recommendations</Title>
            <Subtitle>
              Explore comprehensive undergraduate courses across diverse fields. Each course is designed to build your skills, 
              open career opportunities, and help you achieve your professional goals.
            </Subtitle>
          </Header>

          <StatsBar>
            <StatCard>
              <StatNumber>100+</StatNumber>
              <StatLabel>UG Courses</StatLabel>
            </StatCard>
            <StatCard>
              <StatNumber>6</StatNumber>
              <StatLabel>Major Categories</StatLabel>
            </StatCard>
            <StatCard>
              <StatNumber>500+</StatNumber>
              <StatLabel>Career Paths</StatLabel>
            </StatCard>
            <StatCard>
              <StatNumber>₹10L</StatNumber>
              <StatLabel>Avg. Package</StatLabel>
            </StatCard>
          </StatsBar>

          <CategoryGrid>
            {categories.map((category, idx) => (
              <CategoryCard key={idx} $delay={`${idx * 0.1}s`}>
                <CategoryHeader>
                  <CategoryIcon>{category.icon}</CategoryIcon>
                  <CategoryTitleBox>
                    <CategoryTitle>{category.title}</CategoryTitle>
                    <CategoryDescription>{category.description}</CategoryDescription>
                  </CategoryTitleBox>
                </CategoryHeader>
                
                <CourseList>
                  {category.courses.map(course => (
                    <CourseItem key={course.id}>
                      <CourseName>
                        <FiBookOpen size={18} />
                        {course.name}
                      </CourseName>
                      <CourseBrief>{course.brief}</CourseBrief>
                      
                      <DetailSection $expanded={expandedCourses[course.id]}>
                        <DetailList>
                          {course.details.map((detail, dIdx) => (
                            <DetailItem key={dIdx}>
                              <FiZap size={14} />
                              {detail}
                            </DetailItem>
                          ))}
                        </DetailList>
                      </DetailSection>
                      
                      <ExpandButton onClick={() => toggleCourse(course.id)}>
                        {expandedCourses[course.id] ? (
                          <>Show Less <FiChevronUp size={16} /></>
                        ) : (
                          <>Show More Details <FiChevronDown size={16} /></>
                        )}
                      </ExpandButton>
                    </CourseItem>
                  ))}
                </CourseList>
              </CategoryCard>
            ))}
          </CategoryGrid>
        </Content>
      </Container>
    </>
  );
}