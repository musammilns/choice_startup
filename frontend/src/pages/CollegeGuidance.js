import React, { useState } from "react";
import styled, { keyframes, createGlobalStyle } from "styled-components";
import {
  FiArrowLeft, FiSearch, FiMapPin, FiDollarSign, FiAward, FiTrendingUp,
  FiCheckCircle, FiStar, FiBook, FiZap, FiX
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
  max-width: 800px;
  line-height: 1.6;
`;

const SearchSection = styled.div`
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  padding: 2rem;
  margin-bottom: 3rem;
  animation: ${fadeInUp} 0.8s ease-out 0.2s both;
`;

const SearchGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  margin-bottom: 1.5rem;
`;

const InputGroup = styled.div`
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

const SearchButton = styled.button`
  background: linear-gradient(135deg, #8b5cf6, #3b82f6);
  color: white;
  padding: 1rem 2.5rem;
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
  width: 100%;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 15px 40px rgba(139, 92, 246, 0.5);
  }
`;

const StatsBar = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.5rem;
  margin-bottom: 3rem;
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

const CollegeGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 2rem;
  animation: ${fadeInUp} 0.8s ease-out 0.4s both;
`;

const CollegeCard = styled.div`
  background: rgba(255, 255, 255, 0.03);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  padding: 2rem;
  transition: all 0.4s;
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;

  &:hover {
    transform: translateY(-10px);
    border-color: rgba(139, 92, 246, 0.4);
    box-shadow: 0 20px 60px rgba(139, 92, 246, 0.2);
  }
`;

const CollegeHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: start;
  margin-bottom: 1.5rem;
`;

const CollegeName = styled.h3`
  font-size: 1.5rem;
  font-weight: 700;
  color: white;
  margin-bottom: 0.5rem;
`;

const RatingBadge = styled.div`
  display: flex;
  align-items: center;
  gap: 0.25rem;
  background: linear-gradient(135deg, #fbbf24, #f59e0b);
  padding: 0.5rem 1rem;
  border-radius: 50px;
  font-weight: 700;
  font-size: 0.9rem;
  color: #1f2937;

  svg {
    color: #1f2937;
  }
`;

const CollegeInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 1.5rem;
  flex: 1;
`;

const InfoRow = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  color: rgba(255, 255, 255, 0.7);
  font-size: 0.95rem;

  svg {
    color: #8b5cf6;
    flex-shrink: 0;
  }
`;

const TagsContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
`;

const Tag = styled.span`
  background: rgba(139, 92, 246, 0.1);
  border: 1px solid rgba(139, 92, 246, 0.3);
  color: #a78bfa;
  padding: 0.5rem 1rem;
  border-radius: 50px;
  font-size: 0.85rem;
  font-weight: 600;
`;

const ViewButton = styled.button`
  width: 100%;
  background: linear-gradient(135deg, #8b5cf6, #3b82f6);
  color: white;
  padding: 1rem;
  border-radius: 12px;
  border: none;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 30px rgba(139, 92, 246, 0.4);
  }
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 4rem 2rem;
  color: rgba(255, 255, 255, 0.6);

  svg {
    font-size: 4rem;
    margin-bottom: 1rem;
    color: #8b5cf6;
  }

  h3 {
    font-size: 1.5rem;
    margin-bottom: 0.5rem;
    color: white;
  }
`;

const Modal = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.85);
  backdrop-filter: blur(8px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 2rem;
  animation: ${fadeInUp} 0.3s ease-out;
`;

const ModalContent = styled.div`
  background: rgba(15, 23, 42, 0.98);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(139, 92, 246, 0.3);
  border-radius: 24px;
  max-width: 800px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  position: relative;

  &::-webkit-scrollbar {
    width: 8px;
  }

  &::-webkit-scrollbar-track {
    background: rgba(255, 255, 255, 0.05);
  }

  &::-webkit-scrollbar-thumb {
    background: rgba(139, 92, 246, 0.5);
    border-radius: 4px;
  }
`;

const ModalHeader = styled.div`
  padding: 2rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  position: sticky;
  top: 0;
  background: rgba(15, 23, 42, 0.98);
  backdrop-filter: blur(20px);
  z-index: 10;
`;

const CloseButton = styled.button`
  position: absolute;
  top: 1.5rem;
  right: 1.5rem;
  background: rgba(139, 92, 246, 0.1);
  border: 1px solid rgba(139, 92, 246, 0.3);
  color: #a78bfa;
  width: 40px;
  height: 40px;
  border-radius: 50%;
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

const ModalBody = styled.div`
  padding: 2rem;
`;

const DetailSection = styled.div`
  margin-bottom: 2rem;
`;

const DetailTitle = styled.h3`
  font-size: 1.3rem;
  font-weight: 700;
  color: #8b5cf6;
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const DetailGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  margin-bottom: 1rem;
`;

const DetailItem = styled.div`
  background: rgba(255, 255, 255, 0.03);
  padding: 1rem;
  border-radius: 12px;
  border-left: 3px solid #8b5cf6;
`;

const DetailLabel = styled.div`
  font-size: 0.85rem;
  color: rgba(255, 255, 255, 0.6);
  margin-bottom: 0.5rem;
  font-weight: 500;
`;

const DetailValue = styled.div`
  font-size: 1rem;
  color: white;
  font-weight: 600;
`;

const DetailList = styled.ul`
  list-style: none;
  padding: 0;
`;

const DetailListItem = styled.li`
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  padding: 0.75rem 0;
  color: rgba(255, 255, 255, 0.8);
  font-size: 0.95rem;
  line-height: 1.6;

  svg {
    color: #8b5cf6;
    flex-shrink: 0;
    margin-top: 0.25rem;
  }
`;

const ApplyButton = styled.button`
  width: 100%;
  background: linear-gradient(135deg, #8b5cf6, #3b82f6);
  color: white;
  padding: 1.25rem;
  border-radius: 12px;
  border: none;
  font-weight: 700;
  font-size: 1.1rem;
  cursor: pointer;
  transition: all 0.3s;
  margin-top: 2rem;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 30px rgba(139, 92, 246, 0.4);
  }
`;

export default function CollegeGuidance() {
  const [filters, setFilters] = useState({
    stream: '',
    location: '',
    budget: '',
    course: ''
  });

  const [showResults, setShowResults] = useState(false);
  const [searchedColleges, setSearchedColleges] = useState([]);
  const [selectedCollege, setSelectedCollege] = useState(null);

  const allColleges = [
    {
      name: "IIT Bombay", location: "Mumbai, Maharashtra", locationFilter: "mumbai",
      stream: "engineering", budgetRange: "medium", courseTypes: ["ug", "pg"],
      rating: 4.8, fees: "₹8-10 Lakhs", courses: "B.Tech, M.Tech, PhD",
      tags: ["Top Ranked", "Research Excellence", "Industry Connect"], placement: "95%+ Placement Rate",
      details: {
        established: "1958", type: "Public", affiliation: "Autonomous", approvals: "AICTE, UGC",
        departments: 16, students: "10,000+", faculty: "600+", campusSize: "550 acres",
        facilities: ["State-of-art laboratories", "24/7 library", "Modern hostels", "Sports complex", "Innovation cell", "International programs"],
        admissions: ["JEE Advanced for B.Tech", "GATE for M.Tech", "Merit-based for PhD", "Application deadline: June", "Entrance exam required"],
        placements: ["Average: ₹18-20 LPA", "Highest: ₹1+ Crore", "Top recruiters: Google, Microsoft, Amazon", "100+ companies", "95%+ placement"]
      }
    },
    {
      name: "IIT Delhi", location: "New Delhi", locationFilter: "delhi",
      stream: "engineering", budgetRange: "medium", courseTypes: ["ug", "pg"],
      rating: 4.7, fees: "₹8-10 Lakhs", courses: "B.Tech, M.Tech, MBA",
      tags: ["Premier Institute", "Innovation Hub", "Global Alumni"], placement: "98% Placement Rate",
      details: {
        established: "1961", type: "Public", affiliation: "Autonomous", approvals: "AICTE, UGC",
        departments: 18, students: "9,000+", faculty: "550+", campusSize: "320 acres",
        facilities: ["Advanced research facilities", "Central library", "On-campus hostels", "Medical center", "Activity center", "Industry collaboration"],
        admissions: ["JEE Advanced for B.Tech", "CAT for MBA", "GATE for M.Tech", "Online application", "Counseling rounds"],
        placements: ["Average: ₹16-18 LPA", "Highest: ₹1.2 Crore", "International placements", "90+ companies", "Strong alumni network"]
      }
    },
    {
      name: "IIT Madras", location: "Chennai, Tamil Nadu", locationFilter: "chennai",
      stream: "engineering", budgetRange: "medium", courseTypes: ["ug", "pg"],
      rating: 4.9, fees: "₹8-10 Lakhs", courses: "B.Tech, M.Tech, PhD",
      tags: ["#1 Ranked", "Research Hub", "Innovation Leader"], placement: "97% Placement Rate",
      details: {
        established: "1959", type: "Public", affiliation: "Autonomous", approvals: "AICTE, UGC",
        departments: 16, students: "9,500+", faculty: "580+", campusSize: "617 acres",
        facilities: ["World-class labs", "Innovation center", "24/7 library", "Modern hostels", "Sports complex", "CFI center"],
        admissions: ["JEE Advanced for B.Tech", "GATE for M.Tech", "Online application", "JoSAA counseling", "Merit-based selection"],
        placements: ["Average: ₹20-22 LPA", "Highest: ₹1.5+ Crore", "Top recruiters: Google, Microsoft", "International opportunities", "97% placement"]
      }
    },
    {
      name: "IIT Kanpur", location: "Kanpur, UP", locationFilter: "delhi",
      stream: "engineering", budgetRange: "medium", courseTypes: ["ug", "pg"],
      rating: 4.7, fees: "₹8-10 Lakhs", courses: "B.Tech, M.Tech, PhD",
      tags: ["Research Excellence", "Startup Culture", "Tech Leader"], placement: "94% Placement Rate",
      details: {
        established: "1959", type: "Public", affiliation: "Autonomous", approvals: "AICTE, UGC",
        departments: 19, students: "8,500+", faculty: "500+", campusSize: "1055 acres",
        facilities: ["Advanced computing", "Research parks", "Central library", "Modern hostels", "Sports facilities", "Startup incubator"],
        admissions: ["JEE Advanced for B.Tech", "GATE for postgraduate", "JoSAA counseling", "Merit-based", "Online application"],
        placements: ["Average: ₹17-19 LPA", "Highest: ₹1+ Crore", "Top companies: Microsoft, Amazon", "Strong alumni", "94% placement"]
      }
    },
    {
      name: "BITS Pilani", location: "Pilani, Rajasthan", locationFilter: "delhi",
      stream: "engineering", budgetRange: "high", courseTypes: ["ug", "integrated"],
      rating: 4.6, fees: "₹15-20 Lakhs", courses: "B.E, M.Sc, MBA",
      tags: ["Dual Degree", "Flexible Curriculum", "Startup Culture"], placement: "92% Placement Rate",
      details: {
        established: "1964", type: "Private", affiliation: "UGC", approvals: "AICTE, UGC",
        departments: 15, students: "4,000+", faculty: "400+", campusSize: "328 acres",
        facilities: ["Practice school programs", "Flexible structure", "Modern labs", "Excellent hostels", "Entrepreneurship cell", "International collaborations"],
        admissions: ["BITSAT entrance", "Direct for board toppers", "Online application", "Multiple test dates", "Rank-based counseling"],
        placements: ["Average: ₹14-16 LPA", "Highest: ₹50+ LPA", "Microsoft, Amazon, Goldman Sachs", "Startup ecosystem", "92% placement"]
      }
    },
    {
      name: "NIT Trichy", location: "Tiruchirappalli, TN", locationFilter: "chennai",
      stream: "engineering", budgetRange: "low", courseTypes: ["ug", "pg"],
      rating: 4.5, fees: "₹5-8 Lakhs", courses: "B.Tech, M.Tech",
      tags: ["Affordable", "Strong Faculty", "Tech Excellence"], placement: "90% Placement Rate",
      details: {
        established: "1964", type: "Public", affiliation: "NIT System", approvals: "AICTE, UGC",
        departments: 17, students: "8,000+", faculty: "500+", campusSize: "800 acres",
        facilities: ["Well-equipped labs", "Central library", "Separate hostels", "Sports facilities", "Medical facilities", "Technical clubs"],
        admissions: ["JEE Main for B.Tech", "GATE for M.Tech", "JoSAA counseling", "State and All India quota", "Online registration"],
        placements: ["Average: ₹10-12 LPA", "Highest: ₹40+ LPA", "TCS, Infosys, Wipro", "Strong core placements", "90% placement"]
      }
    },
    {
      name: "NIT Surathkal", location: "Mangalore, Karnataka", locationFilter: "bangalore",
      stream: "engineering", budgetRange: "low", courseTypes: ["ug", "pg"],
      rating: 4.6, fees: "₹5-8 Lakhs", courses: "B.Tech, M.Tech, PhD",
      tags: ["Beach Campus", "Quality Education", "Strong Alumni"], placement: "92% Placement Rate",
      details: {
        established: "1960", type: "Public", affiliation: "NIT System", approvals: "AICTE, UGC",
        departments: 15, students: "7,500+", faculty: "450+", campusSize: "295 acres",
        facilities: ["Beach-side campus", "Modern labs", "Central library", "Hostel facilities", "Sports complex", "Cultural clubs"],
        admissions: ["JEE Main for UG", "GATE for PG", "JoSAA counseling", "State quotas", "Online application"],
        placements: ["Average: ₹11-13 LPA", "Highest: ₹45+ LPA", "Microsoft, Amazon, Oracle", "Core and IT placements", "92% placement"]
      }
    },
    {
      name: "IIIT Hyderabad", location: "Hyderabad, Telangana", locationFilter: "hyderabad",
      stream: "engineering", budgetRange: "medium", courseTypes: ["ug", "pg"],
      rating: 4.6, fees: "₹10-12 Lakhs", courses: "B.Tech CSE, AI/ML",
      tags: ["CS Focused", "Research Oriented", "AI Excellence"], placement: "96% Placement Rate",
      details: {
        established: "1998", type: "PPP", affiliation: "Autonomous", approvals: "UGC",
        departments: 8, students: "2,500+", faculty: "200+", campusSize: "62 acres",
        facilities: ["Cutting-edge labs", "24x7 internet", "Modern hostels", "AI/ML centers", "Industry partnerships", "Startup incubator"],
        admissions: ["JEE Main for B.Tech", "UGEE entrance", "Direct admission", "Highly competitive", "Interview process"],
        placements: ["Average: ₹20-22 LPA", "Highest: ₹1+ Crore", "Google, Microsoft, Facebook", "Research opportunities", "96% placement"]
      }
    },
    {
      name: "VIT Vellore", location: "Vellore, Tamil Nadu", locationFilter: "chennai",
      stream: "engineering", budgetRange: "medium", courseTypes: ["ug", "pg"],
      rating: 4.3, fees: "₹7-12 Lakhs", courses: "B.Tech, M.Tech, MBA",
      tags: ["International Tie-ups", "Modern Campus", "Diverse Programs"], placement: "85% Placement Rate",
      details: {
        established: "1984", type: "Private", affiliation: "UGC", approvals: "AICTE, UGC",
        departments: 23, students: "20,000+", faculty: "1,500+", campusSize: "350 acres",
        facilities: ["300+ university collaborations", "AC classrooms", "Modern hostels", "Food courts", "Sports facilities", "Placement training"],
        admissions: ["VITEEE entrance", "Online application", "Multiple test cities", "Rank-based counseling", "Direct for board toppers"],
        placements: ["Average: ₹6-8 LPA", "Highest: ₹40+ LPA", "700+ companies visit", "International opportunities", "85% placement"]
      }
    },
    {
      name: "Manipal IT", location: "Manipal, Karnataka", locationFilter: "bangalore",
      stream: "engineering", budgetRange: "high", courseTypes: ["ug", "pg"],
      rating: 4.2, fees: "₹12-16 Lakhs", courses: "B.Tech, M.Tech",
      tags: ["Private University", "Good Infrastructure", "Industry Connect"], placement: "88% Placement Rate",
      details: {
        established: "1957", type: "Private", affiliation: "MAHE", approvals: "AICTE, UGC",
        departments: 18, students: "7,000+", faculty: "400+", campusSize: "313 acres",
        facilities: ["Modern labs", "Central library", "Hostel accommodation", "Sports complex", "Medical facilities", "Innovation center"],
        admissions: ["MET entrance test", "JEE Main accepted", "Online application", "Multiple test centers", "Rank-based counseling"],
        placements: ["Average: ₹7-9 LPA", "Highest: ₹35+ LPA", "Microsoft, Amazon, Accenture", "Good placement support", "88% placement"]
      }
    },
    {
      name: "COEP Pune", location: "Pune, Maharashtra", locationFilter: "pune",
      stream: "engineering", budgetRange: "low", courseTypes: ["ug", "pg"],
      rating: 4.4, fees: "₹3-6 Lakhs", courses: "B.Tech, M.Tech",
      tags: ["Government College", "Affordable", "Good Placement"], placement: "88% Placement Rate",
      details: {
        established: "1854", type: "Public", affiliation: "Savitribai Phule Pune University", approvals: "AICTE, UGC",
        departments: 12, students: "3,500+", faculty: "250+", campusSize: "50 acres",
        facilities: ["Well-maintained labs", "Central library", "Hostel facilities", "Sports complex", "Technical clubs", "Innovation cell"],
        admissions: ["JEE Main for B.Tech", "GATE for M.Tech", "MHT-CET for Maharashtra", "Counseling process", "Merit-based selection"],
        placements: ["Average: ₹7-9 LPA", "Highest: ₹35+ LPA", "TCS, Infosys, L&T", "Core engineering placements", "88% placement"]
      }
    },
    {
      name: "Anna University CEG", location: "Chennai, Tamil Nadu", locationFilter: "chennai",
      stream: "engineering", budgetRange: "low", courseTypes: ["ug", "pg"],
      rating: 4.3, fees: "₹2-5 Lakhs", courses: "B.E, B.Tech, M.E, M.Tech",
      tags: ["Government College", "Heritage Campus", "Research Focus"], placement: "85% Placement Rate",
      details: {
        established: "1794", type: "Public", affiliation: "Anna University", approvals: "AICTE, UGC",
        departments: 18, students: "8,000+", faculty: "400+", campusSize: "70 acres",
        facilities: ["Traditional campus", "Research centers", "Central library", "Hostels", "Sports facilities", "Technical societies"],
        admissions: ["TNEA counseling", "JEE Main accepted", "GATE for M.Tech", "Merit-based selection", "State and management quota"],
        placements: ["Average: ₹6-8 LPA", "Highest: ₹30+ LPA", "TCS, Wipro, Cognizant", "Government jobs", "85% placement"]
      }
    },
    {
      name: "Jadavpur University", location: "Kolkata, West Bengal", locationFilter: "delhi",
      stream: "engineering", budgetRange: "low", courseTypes: ["ug", "pg"],
      rating: 4.5, fees: "₹1-3 Lakhs", courses: "B.E, M.E, M.Tech",
      tags: ["Top State University", "Research", "Affordable"], placement: "90% Placement Rate",
      details: {
        established: "1955", type: "Public State University", affiliation: "Autonomous", approvals: "AICTE, UGC",
        departments: 15, students: "5,000+", faculty: "300+", campusSize: "65 acres",
        facilities: ["Modern laboratories", "Central library", "Hostel accommodation", "Research facilities", "Sports complex", "Cultural activities"],
        admissions: ["JEE Main for engineering", "WBJEE for WB students", "GATE for postgraduate", "Merit-based selection", "Counseling process"],
        placements: ["Average: ₹8-10 LPA", "Highest: ₹40+ LPA", "Microsoft, Google, Amazon", "Good placement record", "90% placement"]
      }
    },
    {
      name: "PSG College of Technology", location: "Coimbatore, TN", locationFilter: "chennai",
      stream: "engineering", budgetRange: "medium", courseTypes: ["ug", "pg"],
      rating: 4.4, fees: "₹3-6 Lakhs", courses: "B.E, B.Tech, M.E, M.Tech",
      tags: ["Autonomous", "Industry Connect", "Quality Education"], placement: "92% Placement Rate",
      details: {
        established: "1951", type: "Private Aided", affiliation: "Anna University", approvals: "AICTE, UGC",
        departments: 20, students: "6,500+", faculty: "450+", campusSize: "45 acres",
        facilities: ["State-of-art labs", "Innovation center", "Central library", "Hostel facilities", "Sports complex", "Industry partnerships"],
        admissions: ["TNEA counseling", "Management quota", "Merit-based selection", "Online application", "High demand college"],
        placements: ["Average: ₹7-9 LPA", "Highest: ₹35+ LPA", "TCS, Infosys, Wipro, L&T", "Strong alumni network", "92% placement"]
      }
    },
    {
      name: "AIIMS Delhi", location: "New Delhi", locationFilter: "delhi",
      stream: "medicine", budgetRange: "low", courseTypes: ["ug", "pg"],
      rating: 4.9, fees: "₹5-7 Lakhs", courses: "MBBS, MD, MS",
      tags: ["Premier Medical", "Research Center", "Top Hospital"], placement: "100% Medical Positions",
      details: {
        established: "1956", type: "Public", affiliation: "Autonomous", approvals: "MCI, UGC",
        departments: 42, students: "2,000+", faculty: "800+", campusSize: "200 acres",
        facilities: ["World-class hospital", "Advanced research labs", "24/7 emergency", "Modern surgical theaters", "Medical library", "Hostel accommodation"],
        admissions: ["NEET UG for MBBS", "NEET PG for postgraduate", "Highly competitive", "All India quota", "Counseling through MCC"],
        placements: ["100% placement in medical", "Average stipend: ₹80,000/month", "Top hospitals recruit", "Research opportunities abroad", "Government and private options"]
      }
    },
    {
      name: "CMC Vellore", location: "Vellore, Tamil Nadu", locationFilter: "chennai",
      stream: "medicine", budgetRange: "medium", courseTypes: ["ug", "pg"],
      rating: 4.8, fees: "₹8-12 Lakhs", courses: "MBBS, MD, MS, M.Sc",
      tags: ["Christian Medical", "Research Excellence", "Quality Healthcare"], placement: "100% Medical Positions",
      details: {
        established: "1900", type: "Private", affiliation: "Autonomous", approvals: "MCI, UGC",
        departments: 35, students: "1,500+", faculty: "600+", campusSize: "250 acres",
        facilities: ["Multi-specialty hospital", "Research facilities", "Modern equipment", "Hostel for students", "Chapel", "Community health programs"],
        admissions: ["NEET UG for MBBS", "CMC entrance for allied courses", "Highly competitive", "Merit and interview based", "Limited seats"],
        placements: ["100% medical placements", "Excellent residency programs", "Top hospitals across India", "International opportunities", "Strong alumni network"]
      }
    },
    {
      name: "JIPMER Puducherry", location: "Puducherry", locationFilter: "chennai",
      stream: "medicine", budgetRange: "low", courseTypes: ["ug", "pg"],
      rating: 4.7, fees: "₹3-5 Lakhs", courses: "MBBS, MD, MS",
      tags: ["Government Medical", "Affordable", "Quality Education"], placement: "100% Medical Positions",
      details: {
        established: "1823", type: "Public", affiliation: "Central Government", approvals: "MCI, UGC",
        departments: 30, students: "1,200+", faculty: "450+", campusSize: "192 acres",
        facilities: ["Tertiary care hospital", "Research facilities", "Modern equipment", "Hostel accommodation", "Sports facilities", "Medical library"],
        admissions: ["NEET UG for MBBS", "NEET PG for postgraduate", "All India quota", "Highly competitive", "Counseling through MCC"],
        placements: ["100% placements in medical", "Government and private hospitals", "Research positions available", "PG opportunities in JIPMER", "Excellent track record"]
      }
    },
    {
      name: "SRCC Delhi", location: "New Delhi", locationFilter: "delhi",
      stream: "commerce", budgetRange: "low", courseTypes: ["ug", "pg"],
      rating: 4.7, fees: "₹30,000-1 Lakh", courses: "B.Com (Hons), M.Com",
      tags: ["Top Commerce", "Industry Connect", "Finance Hub"], placement: "95% Placement Rate",
      details: {
        established: "1926", type: "Public", affiliation: "University of Delhi", approvals: "UGC",
        departments: 5, students: "1,000+", faculty: "80+", campusSize: "10 acres",
        facilities: ["Modern classrooms with AV", "Well-stocked library", "Computer labs", "Auditorium", "Sports facilities", "Active student societies"],
        admissions: ["CUET entrance exam", "Merit-based selection", "High cutoff percentages", "Limited seats available", "Online application through DU portal"],
        placements: ["Average: ₹8-10 LPA", "Highest: ₹30+ LPA", "Big 4, Banks, Consulting firms", "Strong alumni network", "95% placement"]
      }
    },
    {
      name: "St. Xavier's Mumbai", location: "Mumbai, Maharashtra", locationFilter: "mumbai",
      stream: "commerce", budgetRange: "low", courseTypes: ["ug", "pg"],
      rating: 4.5, fees: "₹50,000-2 Lakhs", courses: "B.Com, M.Com, BMS",
      tags: ["Autonomous", "Quality Education", "Mumbai University"], placement: "90% Placement Rate",
      details: {
        established: "1869", type: "Private Aided", affiliation: "Mumbai University", approvals: "UGC",
        departments: 8, students: "3,000+", faculty: "150+", campusSize: "3 acres",
        facilities: ["Well-equipped classrooms", "Extensive library", "Computer labs", "Auditorium", "Sports facilities", "Cultural activities"],
        admissions: ["Merit-based admission", "Online application", "Entrance test for some courses", "High cutoffs", "Mumbai University affiliated"],
        placements: ["Average: ₹6-8 LPA", "Highest: ₹25+ LPA", "Banks, Consulting, MNCs", "Good placement cell", "90% placement"]
      }
    },
    {
      name: "Christ University Bangalore", location: "Bangalore, Karnataka", locationFilter: "bangalore",
      stream: "commerce", budgetRange: "medium", courseTypes: ["ug", "pg"],
      rating: 4.4, fees: "₹3-6 Lakhs", courses: "B.Com, M.Com, BBA",
      tags: ["Deemed University", "Diverse Programs", "Good Infrastructure"], placement: "88% Placement Rate",
      details: {
        established: "1969", type: "Private Deemed University", affiliation: "Autonomous", approvals: "UGC",
        departments: 12, students: "4,000+", faculty: "200+", campusSize: "45 acres",
        facilities: ["Modern campus", "Central library", "Computer labs", "Auditorium", "Sports complex", "Hostel facilities"],
        admissions: ["Christ University entrance test", "Merit-based selection", "Interview process", "Online application", "Multiple programs available"],
        placements: ["Average: ₹5-7 LPA", "Highest: ₹20+ LPA", "Deloitte, EY, KPMG", "Active placement cell", "88% placement"]
      }
    },
    {
      name: "Loyola College Chennai", location: "Chennai, Tamil Nadu", locationFilter: "chennai",
      stream: "commerce", budgetRange: "low", courseTypes: ["ug", "pg"],
      rating: 4.6, fees: "₹1-3 Lakhs", courses: "B.Com, M.Com, BBA",
      tags: ["Jesuit Institution", "Academic Excellence", "Value Education"], placement: "92% Placement Rate",
      details: {
        established: "1925", type: "Private Aided", affiliation: "Madras University", approvals: "UGC",
        departments: 12, students: "6,000+", faculty: "300+", campusSize: "90 acres",
        facilities: ["Modern classrooms", "Central library", "Computer centers", "Auditorium", "Sports complex", "Chapel"],
        admissions: ["Merit-based admission", "Online application", "Entrance test for some courses", "High demand", "Cutoff-based selection"],
        placements: ["Average: ₹5-7 LPA", "Highest: ₹18+ LPA", "TCS, Infosys, Banks", "Strong placement cell", "92% placement"]
      }
    },
    {
      name: "Symbiosis College Pune", location: "Pune, Maharashtra", locationFilter: "pune",
      stream: "commerce", budgetRange: "medium", courseTypes: ["ug", "pg"],
      rating: 4.4, fees: "₹4-8 Lakhs", courses: "BBA, B.Com, MBA",
      tags: ["International Exposure", "Industry Connect", "Modern Campus"], placement: "90% Placement Rate",
      details: {
        established: "1971", type: "Private Deemed University", affiliation: "Autonomous", approvals: "UGC",
        departments: 15, students: "3,500+", faculty: "180+", campusSize: "25 acres",
        facilities: ["Modern infrastructure", "Digital library", "Computer labs", "Auditorium", "Hostel facilities", "International exchange programs"],
        admissions: ["SET (Symbiosis Entrance Test)", "Personal interview", "Group discussion", "Online application", "Merit-based selection"],
        placements: ["Average: ₹6-8 LPA", "Highest: ₹22+ LPA", "Deloitte, KPMG, Accenture", "International placements", "90% placement"]
      }
    },
    {
      name: "NID Ahmedabad", location: "Ahmedabad, Gujarat", locationFilter: "pune",
      stream: "arts", budgetRange: "medium", courseTypes: ["ug", "pg"],
      rating: 4.6, fees: "₹8-12 Lakhs", courses: "B.Des, M.Des",
      tags: ["Design Excellence", "Innovation", "Industry Projects"], placement: "90% Placement Rate",
      details: {
        established: "1961", type: "Public", affiliation: "Autonomous", approvals: "AICTE",
        departments: 12, students: "600+", faculty: "100+", campusSize: "30 acres",
        facilities: ["State-of-art design studios", "Fabrication labs", "Material library", "Photography studios", "Innovation center", "Design museum"],
        admissions: ["NID DAT entrance exam", "Portfolio submission required", "Studio test and interview", "Highly selective", "Online application"],
        placements: ["Average: ₹6-8 LPA", "Highest: ₹25+ LPA", "Design firms, Tech companies", "Freelance opportunities", "90% placement"]
      }
    },
    {
      name: "NIFT Delhi", location: "New Delhi", locationFilter: "delhi",
      stream: "arts", budgetRange: "medium", courseTypes: ["ug", "pg"],
      rating: 4.5, fees: "₹4-8 Lakhs", courses: "B.Des, B.F.Tech, M.Des",
      tags: ["Fashion Design", "Textile", "Industry Leader"], placement: "92% Placement Rate",
      details: {
        established: "1986", type: "Public", affiliation: "Autonomous", approvals: "Ministry of Textiles",
        departments: 10, students: "1,500+", faculty: "120+", campusSize: "10 acres",
        facilities: ["Design studios", "Fashion show facilities", "Textile labs", "CAD labs", "Fashion archives", "Hostel accommodation"],
        admissions: ["NIFT entrance examination", "Written test and situation test", "Portfolio for masters", "Rank-based counseling", "Limited seats"],
        placements: ["Average: ₹5-7 LPA", "Highest: ₹18+ LPA", "Fashion brands, Export houses", "Entrepreneurship opportunities", "92% placement"]
      }
    },
    {
      name: "Srishti Institute Bangalore", location: "Bangalore, Karnataka", locationFilter: "bangalore",
      stream: "arts", budgetRange: "high", courseTypes: ["ug", "pg"],
      rating: 4.3, fees: "₹10-15 Lakhs", courses: "B.Des, M.Des",
      tags: ["Creative Arts", "Interdisciplinary", "Innovation"], placement: "85% Placement Rate",
      details: {
        established: "1996", type: "Private", affiliation: "Manipal Academy", approvals: "AICTE",
        departments: 8, students: "800+", faculty: "80+", campusSize: "5 acres",
        facilities: ["Creative studios", "Maker spaces", "Digital media labs", "Exhibition spaces", "Resource center", "Collaboration spaces"],
        admissions: ["Portfolio submission", "Entrance test", "Interview process", "Online application", "Rolling admissions"],
        placements: ["Average: ₹4-6 LPA", "Highest: ₹15+ LPA", "Design studios, Startups", "Freelance and entrepreneurship", "85% placement"]
      }
    },
    {
      name: "IISc Bangalore", location: "Bangalore, Karnataka", locationFilter: "bangalore",
      stream: "science", budgetRange: "low", courseTypes: ["ug", "pg"],
      rating: 4.8, fees: "₹2-5 Lakhs", courses: "BS, MS, PhD",
      tags: ["Research Premier", "Science Excellence", "Global Recognition"], placement: "98% Research Positions",
      details: {
        established: "1909", type: "Public", affiliation: "Autonomous", approvals: "UGC",
        departments: 40, students: "3,500+", faculty: "500+", campusSize: "400 acres",
        facilities: ["Advanced research labs", "Supercomputing facility", "Central library", "Sports complex", "Hostel accommodation", "International collaborations"],
        admissions: ["KVPY, JEE Advanced for UG", "GATE, JAM for PG", "Direct PhD admission", "Merit-based selection", "Interview process"],
        placements: ["Research: ₹50,000+/month", "Industry: ₹12-15 LPA average", "Research institutes, Tech giants", "PhD opportunities worldwide", "98% placement"]
      }
    },
    {
      name: "IISER Pune", location: "Pune, Maharashtra", locationFilter: "pune",
      stream: "science", budgetRange: "low", courseTypes: ["ug", "pg"],
      rating: 4.6, fees: "₹2-4 Lakhs", courses: "BS-MS, PhD",
      tags: ["Research Institute", "Pure Sciences", "Interdisciplinary"], placement: "95% Research/Industry",
      details: {
        established: "2006", type: "Public", affiliation: "Autonomous", approvals: "UGC",
        departments: 7, students: "1,500+", faculty: "150+", campusSize: "200 acres",
        facilities: ["Research laboratories", "Library and computing", "Hostel accommodation", "Sports complex", "Seminar halls", "International collaborations"],
        admissions: ["IAT (IISER Aptitude Test)", "KVPY channel", "JEE Advanced channel", "SCB channel", "Integrated BS-MS program"],
        placements: ["Average: ₹8-10 LPA for industry", "PhD admissions in top institutes", "Research fellowships abroad", "TCS Research, IBM", "95% placement"]
      }
    },
    {
      name: "St. Stephen's College Delhi", location: "New Delhi", locationFilter: "delhi",
      stream: "science", budgetRange: "low", courseTypes: ["ug", "pg"],
      rating: 4.7, fees: "₹50,000-2 Lakhs", courses: "B.Sc, M.Sc",
      tags: ["Premier College", "Academic Excellence", "Delhi University"], placement: "90% Higher Studies/Jobs",
      details: {
        established: "1881", type: "Private Aided", affiliation: "Delhi University", approvals: "UGC",
        departments: 6, students: "1,500+", faculty: "100+", campusSize: "10 acres",
        facilities: ["Well-equipped laboratories", "Extensive library", "Computer labs", "Hostel facilities", "Sports facilities", "Chapel"],
        admissions: ["CUET entrance exam", "Very high cutoffs", "Merit-based selection", "Limited seats", "Highly competitive"],
        placements: ["Average: ₹6-8 LPA", "Many pursue higher studies", "Research positions", "Top companies recruit", "90% success rate"]
      }
    }
  ];

  const getFilteredColleges = () => {
    if (!filters.stream && !filters.location && !filters.budget && !filters.course) {
      return [];
    }

    return allColleges.filter(college => {
      let matches = true;

      if (filters.stream && college.stream !== filters.stream) {
        matches = false;
      }

      if (filters.location && college.locationFilter !== filters.location) {
        matches = false;
      }

      if (filters.budget && college.budgetRange !== filters.budget) {
        matches = false;
      }

      if (filters.course && !college.courseTypes.includes(filters.course)) {
        matches = false;
      }

      return matches;
    });
  };

  const handleSearch = () => {
    const filtered = getFilteredColleges();
    setSearchedColleges(filtered);
    setShowResults(true);
  };

  const handleFilterChange = (field, value) => {
    setFilters({ ...filters, [field]: value });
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
            <Title>College Guidance</Title>
            <Subtitle>
              Discover the perfect college for your career goals. Get comprehensive information about 
              top institutions, admission requirements, fees, and placement records.
            </Subtitle>
          </Header>

          <SearchSection>
            <SearchGrid>
              <InputGroup>
                <Label>
                  <FiBook />
                  Stream/Field
                </Label>
                <Select 
                  value={filters.stream}
                  onChange={(e) => handleFilterChange('stream', e.target.value)}
                >
                  <option value="">Select Stream</option>
                  <option value="engineering">Engineering</option>
                  <option value="medicine">Medicine</option>
                  <option value="commerce">Commerce</option>
                  <option value="arts">Arts & Design</option>
                  <option value="science">Pure Sciences</option>
                </Select>
              </InputGroup>

              <InputGroup>
                <Label>
                  <FiMapPin />
                  Location
                </Label>
                <Select
                  value={filters.location}
                  onChange={(e) => handleFilterChange('location', e.target.value)}
                >
                  <option value="">Any Location</option>
                  <option value="delhi">Delhi NCR</option>
                  <option value="mumbai">Mumbai</option>
                  <option value="bangalore">Bangalore</option>
                  <option value="hyderabad">Hyderabad</option>
                  <option value="chennai">Chennai</option>
                  <option value="pune">Pune</option>
                </Select>
              </InputGroup>

              <InputGroup>
                <Label>
                  <FiDollarSign />
                  Budget Range
                </Label>
                <Select
                  value={filters.budget}
                  onChange={(e) => handleFilterChange('budget', e.target.value)}
                >
                  <option value="">Any Budget</option>
                  <option value="low">Under ₹5 Lakhs</option>
                  <option value="medium">₹5-15 Lakhs</option>
                  <option value="high">₹15-25 Lakhs</option>
                  <option value="premium">Above ₹25 Lakhs</option>
                </Select>
              </InputGroup>

              <InputGroup>
                <Label>
                  <FiAward />
                  Course Type
                </Label>
                <Select
                  value={filters.course}
                  onChange={(e) => handleFilterChange('course', e.target.value)}
                >
                  <option value="">All Courses</option>
                  <option value="ug">Undergraduate</option>
                  <option value="pg">Postgraduate</option>
                  <option value="diploma">Diploma</option>
                  <option value="integrated">Integrated</option>
                </Select>
              </InputGroup>
            </SearchGrid>

            <SearchButton onClick={handleSearch}>
              <FiSearch />
              Search Colleges
            </SearchButton>
          </SearchSection>

          <StatsBar>
            <StatCard>
              <StatNumber>25+</StatNumber>
              <StatLabel>Top Colleges</StatLabel>
            </StatCard>
            <StatCard>
              <StatNumber>1000+</StatNumber>
              <StatLabel>Programs Listed</StatLabel>
            </StatCard>
            <StatCard>
              <StatNumber>95%</StatNumber>
              <StatLabel>Avg. Placement Rate</StatLabel>
            </StatCard>
            <StatCard>
              <StatNumber>₹12L</StatNumber>
              <StatLabel>Avg. Package</StatLabel>
            </StatCard>
          </StatsBar>

          {showResults ? (
            searchedColleges.length > 0 ? (
              <CollegeGrid>
                {searchedColleges.map((college, index) => (
                  <CollegeCard key={index}>
                    <CollegeHeader>
                      <div>
                        <CollegeName>{college.name}</CollegeName>
                      </div>
                      <RatingBadge>
                        <FiStar size={16} />
                        {college.rating}
                      </RatingBadge>
                    </CollegeHeader>

                    <CollegeInfo>
                      <InfoRow>
                        <FiMapPin />
                        {college.location}
                      </InfoRow>
                      <InfoRow>
                        <FiDollarSign />
                        Fees: {college.fees}
                      </InfoRow>
                      <InfoRow>
                        <FiBook />
                        {college.courses}
                      </InfoRow>
                      <InfoRow>
                        <FiTrendingUp />
                        {college.placement}
                      </InfoRow>
                    </CollegeInfo>

                    <TagsContainer>
                      {college.tags.map((tag, idx) => (
                        <Tag key={idx}>{tag}</Tag>
                      ))}
                    </TagsContainer>

                    <ViewButton onClick={() => setSelectedCollege(college)}>
                      View Details
                      <FiZap />
                    </ViewButton>
                  </CollegeCard>
                ))}
              </CollegeGrid>
            ) : (
              <EmptyState>
                <FiSearch />
                <h3>No Colleges Found</h3>
                <p>Try adjusting your filters to see more results</p>
              </EmptyState>
            )
          ) : (
            <EmptyState>
              <FiSearch />
              <h3>Ready to Find Your Perfect College?</h3>
              <p>Use the filters above to discover colleges that match your preferences</p>
            </EmptyState>
          )}

          {selectedCollege && (
            <Modal onClick={(e) => e.target === e.currentTarget && setSelectedCollege(null)}>
              <ModalContent>
                <ModalHeader>
                  <CollegeName>{selectedCollege.name}</CollegeName>
                  <CloseButton onClick={() => setSelectedCollege(null)}>
                    <FiX size={20} />
                  </CloseButton>
                </ModalHeader>

                <ModalBody>
                  <DetailGrid>
                    <DetailItem>
                      <DetailLabel>Established</DetailLabel>
                      <DetailValue>{selectedCollege.details.established}</DetailValue>
                    </DetailItem>
                    <DetailItem>
                      <DetailLabel>Type</DetailLabel>
                      <DetailValue>{selectedCollege.details.type}</DetailValue>
                    </DetailItem>
                    <DetailItem>
                      <DetailLabel>Total Students</DetailLabel>
                      <DetailValue>{selectedCollege.details.students}</DetailValue>
                    </DetailItem>
                    <DetailItem>
                      <DetailLabel>Faculty</DetailLabel>
                      <DetailValue>{selectedCollege.details.faculty}</DetailValue>
                    </DetailItem>
                    <DetailItem>
                      <DetailLabel>Campus Size</DetailLabel>
                      <DetailValue>{selectedCollege.details.campusSize}</DetailValue>
                    </DetailItem>
                    <DetailItem>
                      <DetailLabel>Departments</DetailLabel>
                      <DetailValue>{selectedCollege.details.departments}</DetailValue>
                    </DetailItem>
                  </DetailGrid>

                  <DetailSection>
                    <DetailTitle>
                      <FiCheckCircle />
                      Campus Facilities
                    </DetailTitle>
                    <DetailList>
                      {selectedCollege.details.facilities.map((facility, idx) => (
                        <DetailListItem key={idx}>
                          <FiCheckCircle />
                          {facility}
                        </DetailListItem>
                      ))}
                    </DetailList>
                  </DetailSection>

                  <DetailSection>
                    <DetailTitle>
                      <FiBook />
                      Admission Process
                    </DetailTitle>
                    <DetailList>
                      {selectedCollege.details.admissions.map((admission, idx) => (
                        <DetailListItem key={idx}>
                          <FiCheckCircle />
                          {admission}
                        </DetailListItem>
                      ))}
                    </DetailList>
                  </DetailSection>

                  <DetailSection>
                    <DetailTitle>
                      <FiTrendingUp />
                      Placement Information
                    </DetailTitle>
                    <DetailList>
                      {selectedCollege.details.placements.map((placement, idx) => (
                        <DetailListItem key={idx}>
                          <FiCheckCircle />
                          {placement}
                        </DetailListItem>
                      ))}
                    </DetailList>
                  </DetailSection>

                  <ApplyButton onClick={() => window.location.href = '/pricing'}>
                    <FiZap />
                    Apply Now
                  </ApplyButton>
                </ModalBody>
              </ModalContent>
            </Modal>
          )}
        </Content>
      </Container>
    </>
  );
}