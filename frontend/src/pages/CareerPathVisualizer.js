import React from "react";
import styled, { keyframes, createGlobalStyle } from "styled-components";
import {FiArrowLeft,FiCheckCircle,FiZap,FiTrendingUp,FiUsers,FiDollarSign,FiTarget,FiAward,FiCpu} from "react-icons/fi";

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
  max-width: 1200px;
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
  max-width: 800px;
  line-height: 1.6;
  margin: 0 auto;
`;

const ContentSection = styled.div`
  background: rgba(255, 255, 255, 0.03);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  padding: 2.5rem;
  margin-bottom: 2rem;
  animation: ${fadeInUp} 0.8s ease-out 0.2s both;

  @media (max-width: 768px) {
    padding: 1.5rem;
  }
`;

const PhaseContainer = styled.div`
  margin-bottom: 3rem;
  
  &:last-child {
    margin-bottom: 0;
  }
`;

const PhaseHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1.25rem;
`;

const PhaseNumber = styled.div`
  width: 3rem;
  height: 3rem;
  border-radius: 50%;
  background: linear-gradient(135deg, #8b5cf6, #3b82f6);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.25rem;
  font-weight: 700;
  flex-shrink: 0;
  box-shadow: 0 4px 15px rgba(139, 92, 246, 0.4);
`;

const PhaseTitle = styled.h3`
  font-size: 1.75rem;
  font-weight: 700;
  color: white;
  flex: 1;
`;

const Description = styled.p`
  color: rgba(255, 255, 255, 0.7);
  margin-bottom: 1.5rem;
  font-size: 1rem;
  line-height: 1.7;
  padding-left: 4rem;

  @media (max-width: 768px) {
    padding-left: 0;
  }
`;

const ContentList = styled.ul`
  list-style: none;
  padding: 0;
  padding-left: 4rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;

  @media (max-width: 768px) {
    padding-left: 0;
  }
`;

const ListItem = styled.li`
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  color: rgba(255, 255, 255, 0.8);
  font-size: 0.95rem;
  line-height: 1.6;

  svg {
    color: #10b981;
    flex-shrink: 0;
    margin-top: 0.2rem;
  }
`;

const SubSection = styled.div`
  background: rgba(255, 255, 255, 0.05);
  border-left: 3px solid #8b5cf6;
  border-radius: 12px;
  padding: 1.5rem;
  margin-top: 1.5rem;
  margin-left: 4rem;

  @media (max-width: 768px) {
    margin-left: 0;
  }
`;

const SubTitle = styled.h4`
  font-size: 1.1rem;
  font-weight: 600;
  color: #a78bfa;
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;

  svg {
    width: 1.25rem;
    height: 1.25rem;
  }
`;

const ResourceBox = styled.div`
  background: ${props => props.$gradient || 'linear-gradient(135deg, #8b5cf6, #3b82f6)'};
  border-radius: 20px;
  padding: 2rem;
  margin-top: 2rem;
  box-shadow: 0 10px 40px rgba(139, 92, 246, 0.3);
`;

const ResourceTitle = styled.h3`
  font-size: 1.5rem;
  font-weight: 700;
  color: white;
  margin-bottom: 1.25rem;
  display: flex;
  align-items: center;
  gap: 0.75rem;
`;

const ResourceItem = styled.div`
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(10px);
  padding: 1rem 1.25rem;
  border-radius: 12px;
  margin-bottom: 0.75rem;
  font-size: 0.95rem;
  line-height: 1.6;
  color: white;
  transition: all 0.3s;
  
  &:last-child {
    margin-bottom: 0;
  }

  &:hover {
    background: rgba(255, 255, 255, 0.2);
    transform: translateX(5px);
  }

  strong {
    font-weight: 700;
    color: rgba(255, 255, 255, 0.95);
  }
`;

const BottomNav = styled.div`
  display: flex;
  justify-content: center;
  margin-top: 2rem;
`;

export default function StartupPathway() {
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
              From Zero to Unicorn
            </Badge>
            <Title>Startup Pathway</Title>
            <Subtitle>
              Complete roadmap for aspiring entrepreneurs to build successful startups from ideation to scaling
            </Subtitle>
          </Header>

          <ContentSection>
            <PhaseContainer>
              <PhaseHeader>
                <PhaseNumber>1</PhaseNumber>
                <PhaseTitle>Ideation & Validation</PhaseTitle>
              </PhaseHeader>
              <Description>
                The foundation of every successful startup begins with a strong idea and proper validation. This phase is crucial to ensure you're solving a real problem for a specific market.
              </Description>
              <ContentList>
                <ListItem><FiCheckCircle />Identify problems worth solving through market research and customer interviews</ListItem>
                <ListItem><FiCheckCircle />Define your target audience and create detailed customer personas</ListItem>
                <ListItem><FiCheckCircle />Conduct competitor analysis to understand the market landscape</ListItem>
                <ListItem><FiCheckCircle />Develop a unique value proposition that differentiates your solution</ListItem>
                <ListItem><FiCheckCircle />Build a Minimum Viable Product (MVP) to test core assumptions</ListItem>
                <ListItem><FiCheckCircle />Gather feedback from early adopters and iterate on your product</ListItem>
                <ListItem><FiCheckCircle />Validate product-market fit through metrics and user engagement</ListItem>
              </ContentList>
              <SubSection>
                <SubTitle><FiTarget />Key Tools & Techniques</SubTitle>
                <ContentList>
                  <ListItem><FiCheckCircle />Customer discovery interviews (50-100 conversations)</ListItem>
                  <ListItem><FiCheckCircle />Landing page tests to measure interest</ListItem>
                  <ListItem><FiCheckCircle />Prototype testing with tools like Figma, InVision, or paper prototypes</ListItem>
                  <ListItem><FiCheckCircle />Surveys and questionnaires for market validation</ListItem>
                </ContentList>
              </SubSection>
            </PhaseContainer>

            <PhaseContainer>
              <PhaseHeader>
                <PhaseNumber>2</PhaseNumber>
                <PhaseTitle>Business Planning & Strategy</PhaseTitle>
              </PhaseHeader>
              <Description>
                Transform your validated idea into a structured business model with clear goals, strategies, and financial projections.
              </Description>
              <ContentList>
                <ListItem><FiCheckCircle />Create a comprehensive business plan (Executive Summary, Market Analysis, Financial Projections)</ListItem>
                <ListItem><FiCheckCircle />Choose the right business model (B2B, B2C, SaaS, Marketplace, etc.)</ListItem>
                <ListItem><FiCheckCircle />Develop revenue streams and pricing strategy</ListItem>
                <ListItem><FiCheckCircle />Define key metrics (KPIs) to track business health</ListItem>
                <ListItem><FiCheckCircle />Establish company mission, vision, and core values</ListItem>
                <ListItem><FiCheckCircle />Create a go-to-market strategy for customer acquisition</ListItem>
                <ListItem><FiCheckCircle />Plan your legal structure (LLC, C-Corp, S-Corp) with legal counsel</ListItem>
                <ListItem><FiCheckCircle />Register trademarks, domains, and protect intellectual property</ListItem>
              </ContentList>
              <SubSection>
                <SubTitle><FiDollarSign />Financial Planning Essentials</SubTitle>
                <ContentList>
                  <ListItem><FiCheckCircle />Create 3-year financial projections (conservative, realistic, optimistic)</ListItem>
                  <ListItem><FiCheckCircle />Calculate runway and burn rate</ListItem>
                  <ListItem><FiCheckCircle />Determine funding requirements and milestones</ListItem>
                  <ListItem><FiCheckCircle />Set up accounting systems and financial tracking</ListItem>
                </ContentList>
              </SubSection>
            </PhaseContainer>

            <PhaseContainer>
              <PhaseHeader>
                <PhaseNumber>3</PhaseNumber>
                <PhaseTitle>Funding & Capitalization</PhaseTitle>
              </PhaseHeader>
              <Description>
                Secure the capital needed to build and scale your startup through various funding sources aligned with your growth stage.
              </Description>
              <ContentList>
                <ListItem><FiCheckCircle />Bootstrap with personal savings, credit, or revenue (maintains control)</ListItem>
                <ListItem><FiCheckCircle />Friends & Family round - typically $10K-$100K for early validation</ListItem>
                <ListItem><FiCheckCircle />Angel investors - $25K-$500K from high-net-worth individuals</ListItem>
                <ListItem><FiCheckCircle />Seed funding - $500K-$2M from seed VCs and angel groups</ListItem>
                <ListItem><FiCheckCircle />Series A funding - $2M-$15M for proven product-market fit</ListItem>
                <ListItem><FiCheckCircle />Apply for grants, accelerators (Y Combinator, Techstars), and competitions</ListItem>
                <ListItem><FiCheckCircle />Consider crowdfunding platforms (Kickstarter, Indiegogo) for product validation</ListItem>
                <ListItem><FiCheckCircle />Explore venture debt and alternative financing options</ListItem>
              </ContentList>
              <SubSection>
                <SubTitle><FiAward />Pitch Deck Essentials</SubTitle>
                <ContentList>
                  <ListItem><FiCheckCircle />Problem statement and market opportunity</ListItem>
                  <ListItem><FiCheckCircle />Your solution and unique value proposition</ListItem>
                  <ListItem><FiCheckCircle />Business model and revenue strategy</ListItem>
                  <ListItem><FiCheckCircle />Traction metrics and growth trajectory</ListItem>
                  <ListItem><FiCheckCircle />Market size and competitive landscape</ListItem>
                  <ListItem><FiCheckCircle />Team credentials and advisory board</ListItem>
                  <ListItem><FiCheckCircle />Financial projections and funding ask</ListItem>
                </ContentList>
              </SubSection>
            </PhaseContainer>

            <PhaseContainer>
              <PhaseHeader>
                <PhaseNumber>4</PhaseNumber>
                <PhaseTitle>Team Building & Culture</PhaseTitle>
              </PhaseHeader>
              <Description>
                Assemble a talented, passionate team that shares your vision and can execute on your startup's mission.
              </Description>
              <ContentList>
                <ListItem><FiCheckCircle />Identify critical roles needed for your stage (co-founders, early employees)</ListItem>
                <ListItem><FiCheckCircle />Recruit complementary co-founders with technical, business, and domain expertise</ListItem>
                <ListItem><FiCheckCircle />Offer equity compensation and competitive salary packages</ListItem>
                <ListItem><FiCheckCircle />Establish company culture, values, and working principles early</ListItem>
                <ListItem><FiCheckCircle />Create clear job descriptions and interview processes</ListItem>
                <ListItem><FiCheckCircle />Build an advisory board with industry experts and mentors</ListItem>
                <ListItem><FiCheckCircle />Implement effective onboarding processes for new hires</ListItem>
                <ListItem><FiCheckCircle />Foster open communication, transparency, and psychological safety</ListItem>
              </ContentList>
              <SubSection>
                <SubTitle><FiUsers />Equity Distribution Guidelines</SubTitle>
                <ContentList>
                  <ListItem><FiCheckCircle />Co-founders: 20-40% each depending on contribution and timing</ListItem>
                  <ListItem><FiCheckCircle />Early employees: 0.5-2% with 4-year vesting, 1-year cliff</ListItem>
                  <ListItem><FiCheckCircle />Advisors: 0.25-1% with 2-year vesting</ListItem>
                  <ListItem><FiCheckCircle />Reserve 10-20% equity pool for future hires</ListItem>
                </ContentList>
              </SubSection>
            </PhaseContainer>

            <PhaseContainer>
              <PhaseHeader>
                <PhaseNumber>5</PhaseNumber>
                <PhaseTitle>Product Development & Launch</PhaseTitle>
              </PhaseHeader>
              <Description>
                Build a scalable product that delivers exceptional value to customers while maintaining quality and speed.
              </Description>
              <ContentList>
                <ListItem><FiCheckCircle />Adopt agile development methodology with 2-week sprints</ListItem>
                <ListItem><FiCheckCircle />Prioritize features using frameworks like RICE or MoSCoW</ListItem>
                <ListItem><FiCheckCircle />Implement continuous integration and deployment (CI/CD)</ListItem>
                <ListItem><FiCheckCircle />Conduct regular user testing and gather feedback loops</ListItem>
                <ListItem><FiCheckCircle />Build for scalability from day one (cloud infrastructure, microservices)</ListItem>
                <ListItem><FiCheckCircle />Ensure security, privacy, and compliance standards (GDPR, SOC 2)</ListItem>
                <ListItem><FiCheckCircle />Plan a strategic product launch with beta testing phase</ListItem>
                <ListItem><FiCheckCircle />Create product documentation and customer support resources</ListItem>
              </ContentList>
              <SubSection>
                <SubTitle><FiCpu />Tech Stack Considerations</SubTitle>
                <ContentList>
                  <ListItem><FiCheckCircle />Choose proven technologies over bleeding-edge (reduce risk)</ListItem>
                  <ListItem><FiCheckCircle />Consider time-to-market vs. long-term maintainability</ListItem>
                  <ListItem><FiCheckCircle />Leverage cloud platforms (AWS, Google Cloud, Azure)</ListItem>
                  <ListItem><FiCheckCircle />Implement analytics and monitoring from the start</ListItem>
                </ContentList>
              </SubSection>
            </PhaseContainer>

            <PhaseContainer>
              <PhaseHeader>
                <PhaseNumber>6</PhaseNumber>
                <PhaseTitle>Marketing & Customer Acquisition</PhaseTitle>
              </PhaseHeader>
              <Description>
                Develop and execute marketing strategies to acquire, engage, and retain customers cost-effectively.
              </Description>
              <ContentList>
                <ListItem><FiCheckCircle />Define your ideal customer profile (ICP) and buyer personas</ListItem>
                <ListItem><FiCheckCircle />Build a strong brand identity (logo, messaging, tone of voice)</ListItem>
                <ListItem><FiCheckCircle />Create a content marketing strategy (blog, videos, podcasts)</ListItem>
                <ListItem><FiCheckCircle />Leverage SEO and SEM for organic and paid search visibility</ListItem>
                <ListItem><FiCheckCircle />Implement social media marketing across relevant platforms</ListItem>
                <ListItem><FiCheckCircle />Build email marketing campaigns and nurture sequences</ListItem>
                <ListItem><FiCheckCircle />Explore partnership and referral programs</ListItem>
                <ListItem><FiCheckCircle />Attend industry events, conferences, and networking opportunities</ListItem>
                <ListItem><FiCheckCircle />Track customer acquisition cost (CAC) and lifetime value (LTV)</ListItem>
              </ContentList>
              <SubSection>
                <SubTitle><FiTrendingUp />Growth Channels to Test</SubTitle>
                <ContentList>
                  <ListItem><FiCheckCircle />Paid advertising (Google Ads, Facebook, LinkedIn)</ListItem>
                  <ListItem><FiCheckCircle />Content marketing and SEO</ListItem>
                  <ListItem><FiCheckCircle />Influencer partnerships and affiliate programs</ListItem>
                  <ListItem><FiCheckCircle />Community building and user-generated content</ListItem>
                  <ListItem><FiCheckCircle />Product-led growth strategies</ListItem>
                </ContentList>
              </SubSection>
            </PhaseContainer>

            <PhaseContainer>
              <PhaseHeader>
                <PhaseNumber>7</PhaseNumber>
                <PhaseTitle>Growth Hacking & Scaling</PhaseTitle>
              </PhaseHeader>
              <Description>
                Implement rapid experimentation and data-driven strategies to accelerate growth and scale operations efficiently.
              </Description>
              <ContentList>
                <ListItem><FiCheckCircle />Establish a growth team focused on experimentation and optimization</ListItem>
                <ListItem><FiCheckCircle />Implement the AARRR pirate metrics framework (Acquisition, Activation, Retention, Revenue, Referral)</ListItem>
                <ListItem><FiCheckCircle />Run continuous A/B tests on key conversion points</ListItem>
                <ListItem><FiCheckCircle />Optimize onboarding flows to increase activation rates</ListItem>
                <ListItem><FiCheckCircle />Build viral loops and referral mechanisms into your product</ListItem>
                <ListItem><FiCheckCircle />Leverage data analytics to identify growth opportunities</ListItem>
                <ListItem><FiCheckCircle />Automate repetitive processes and workflows</ListItem>
                <ListItem><FiCheckCircle />Expand to new markets, segments, or geographic regions</ListItem>
                <ListItem><FiCheckCircle />Scale infrastructure to handle increased demand</ListItem>
                <ListItem><FiCheckCircle />Build strategic partnerships for distribution and co-marketing</ListItem>
              </ContentList>
              <SubSection>
                <SubTitle><FiTarget />Key Scaling Metrics</SubTitle>
                <ContentList>
                  <ListItem><FiCheckCircle />Monthly Recurring Revenue (MRR) and growth rate</ListItem>
                  <ListItem><FiCheckCircle />Churn rate and retention cohorts</ListItem>
                  <ListItem><FiCheckCircle />Net Promoter Score (NPS)</ListItem>
                  <ListItem><FiCheckCircle />Customer Lifetime Value to Customer Acquisition Cost ratio (LTV:CAC)</ListItem>
                </ContentList>
              </SubSection>
            </PhaseContainer>

            <PhaseContainer>
              <PhaseHeader>
                <PhaseNumber>8</PhaseNumber>
                <PhaseTitle>Operations & Optimization</PhaseTitle>
              </PhaseHeader>
              <Description>
                Establish robust systems and processes to run your startup efficiently as you scale.
              </Description>
              <ContentList>
                <ListItem><FiCheckCircle />Implement project management tools and workflows (Asana, Jira, Monday)</ListItem>
                <ListItem><FiCheckCircle />Establish clear OKRs (Objectives and Key Results) for each quarter</ListItem>
                <ListItem><FiCheckCircle />Build customer success and support infrastructure</ListItem>
                <ListItem><FiCheckCircle />Create standard operating procedures (SOPs) for key processes</ListItem>
                <ListItem><FiCheckCircle />Implement financial controls and reporting systems</ListItem>
                <ListItem><FiCheckCircle />Develop HR policies and employee handbook</ListItem>
                <ListItem><FiCheckCircle />Ensure compliance with industry regulations and standards</ListItem>
                <ListItem><FiCheckCircle />Monitor unit economics and optimize for profitability</ListItem>
              </ContentList>
            </PhaseContainer>
          </ContentSection>

          <ResourceBox>
            <ResourceTitle>📚 Essential Resources & Tools</ResourceTitle>
            <ResourceItem><strong>Books:</strong> The Lean Startup, Zero to One, The Hard Thing About Hard Things, Crossing the Chasm</ResourceItem>
            <ResourceItem><strong>Platforms:</strong> Product Hunt, Hacker News, Indie Hackers, StartupSchool (Y Combinator)</ResourceItem>
            <ResourceItem><strong>Tools:</strong> Stripe Atlas (incorporation), Carta (cap table), HubSpot (CRM), Mixpanel (analytics)</ResourceItem>
            <ResourceItem><strong>Communities:</strong> Y Combinator Startup School, TechCrunch events, local startup meetups and accelerators</ResourceItem>
            <ResourceItem><strong>Podcasts:</strong> How I Built This, Masters of Scale, The Tim Ferriss Show, a16z Podcast</ResourceItem>
          </ResourceBox>

          <ResourceBox $gradient="linear-gradient(135deg, #10b981, #059669)">
            <ResourceTitle>💡 Pro Tips for Success</ResourceTitle>
            <ResourceItem>Start before you're ready - perfectionism kills startups</ResourceItem>
            <ResourceItem>Talk to customers constantly - build what they need, not what you think they need</ResourceItem>
            <ResourceItem>Focus on one metric that matters most at your stage</ResourceItem>
            <ResourceItem>Hire slowly, fire quickly - team quality is everything</ResourceItem>
            <ResourceItem>Cash is king - always know your runway and burn rate</ResourceItem>
            <ResourceItem>Build in public and leverage your network</ResourceItem>
            <ResourceItem>Expect failure and learn from it quickly</ResourceItem>
          </ResourceBox>

          <BottomNav>
            <BackButton onClick={() => window.history.back()}>
              <FiArrowLeft />
              Back to Careers
            </BackButton>
          </BottomNav>
        </Content>
      </Container>
    </>
  );
}