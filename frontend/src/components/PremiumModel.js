import React from "react";
import styled, { createGlobalStyle, keyframes } from "styled-components";
import { FiCheck, FiArrowRight, FiStar } from "react-icons/fi";

/* ---------- Global Style ---------- */
const GlobalStyle = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }
  body {
    font-family: 'Inter', sans-serif;
    background: #0f172a;
    color: #fff;
  }
`;

/* ---------- Animations ---------- */
const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(30px); }
  to { opacity: 1; transform: translateY(0); }
`;

/* ---------- Pill Navbar (SAME AS CONTACT PAGE) ---------- */
const PillNavbar = styled.nav`
  position: fixed;
  top: 20px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 1000;

  background: rgba(255,255,255,0.08);
  backdrop-filter: blur(14px);
  border: 1px solid rgba(255,255,255,0.15);
  border-radius: 999px;

  padding: 0.6rem 1.6rem;
  display: flex;
  align-items: center;
  gap: 2rem;
`;

const NavItem = styled.a`
  color: rgba(255,255,255,0.8);
  font-weight: 600;
  font-size: 0.9rem;
  text-decoration: none;
  transition: 0.3s;

  &:hover {
    color: #8b5cf6;
  }
`;

const NavCTA = styled.button`
  background: linear-gradient(135deg, #8b5cf6, #3b82f6);
  border: none;
  color: white;
  padding: 0.5rem 1.2rem;
  border-radius: 999px;
  font-weight: 700;
  font-size: 0.85rem;
  cursor: pointer;

  &:hover {
    opacity: 0.9;
  }
`;

/* ---------- Page Layout ---------- */
const Page = styled.div`
  min-height: 100vh;
  padding: 8rem 2rem 6rem;
`;

const Header = styled.div`
  text-align: center;
  max-width: 700px;
  margin: 0 auto 4rem;
  animation: ${fadeUp} 0.8s ease;
`;

const Title = styled.h1`
  font-size: 3rem;
  font-weight: 900;
  margin-bottom: 1rem;

  span {
    background: linear-gradient(135deg, #8b5cf6, #3b82f6);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }
`;

const Subtitle = styled.p`
  color: rgba(255,255,255,0.7);
  font-size: 1.1rem;
  line-height: 1.7;
`;

/* ---------- Pricing Grid ---------- */
const Grid = styled.div`
  max-width: 1100px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
`;

/* ---------- Card ---------- */
const Card = styled.div`
  background: ${p =>
    p.featured
      ? "linear-gradient(135deg, rgba(139,92,246,0.15), rgba(59,130,246,0.15))"
      : "rgba(255,255,255,0.03)"};
  border: 2px solid
    ${p => (p.featured ? "#8b5cf6" : "rgba(255,255,255,0.05)")};
  border-radius: 24px;
  padding: 2.5rem;
  position: relative;
  animation: ${fadeUp} 0.6s ease both;
  transition: 0.3s;

  &:hover {
    transform: translateY(-10px);
    box-shadow: 0 20px 50px rgba(139,92,246,0.3);
  }
`;

const Badge = styled.div`
  position: absolute;
  top: -14px;
  left: 50%;
  transform: translateX(-50%);
  background: linear-gradient(135deg, #8b5cf6, #3b82f6);
  padding: 0.4rem 1.2rem;
  border-radius: 999px;
  font-size: 0.85rem;
  font-weight: 700;
  display: flex;
  align-items: center;
  gap: 0.4rem;
`;

/* ---------- Card Content ---------- */
const Plan = styled.h3`
  font-size: 1.5rem;
  font-weight: 800;
  margin-bottom: 0.5rem;
`;

const Desc = styled.p`
  font-size: 0.95rem;
  color: rgba(255,255,255,0.6);
  margin-bottom: 2rem;
`;

const Price = styled.div`
  font-size: 3rem;
  font-weight: 900;
  margin-bottom: 0.5rem;

  span {
    font-size: 1rem;
    color: rgba(255,255,255,0.6);
  }
`;

const PriceNote = styled.p`
  font-size: 0.9rem;
  color: #a78bfa;
  margin-bottom: 2rem;
`;

/* ---------- Features ---------- */
const Features = styled.ul`
  list-style: none;
  margin-bottom: 2rem;

  li {
    display: flex;
    gap: 0.75rem;
    margin-bottom: 0.9rem;
    color: rgba(255,255,255,0.85);

    svg {
      color: #10b981;
      margin-top: 3px;
    }
  }
`;

/* ---------- Button ---------- */
const Button = styled.button`
  width: 100%;
  padding: 1rem;
  border-radius: 999px;
  border: none;
  cursor: pointer;
  font-weight: 700;
  font-size: 1rem;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 0.5rem;

  background: ${p =>
    p.featured
      ? "linear-gradient(135deg, #8b5cf6, #3b82f6)"
      : "transparent"};

  color: white;
  border: ${p =>
    p.featured ? "none" : "2px solid rgba(139,92,246,0.5)"};

  &:hover {
    background: rgba(139,92,246,0.15);
  }
`;

/* ---------- Component ---------- */
export default function Pricing() {
  return (
    <>
      <GlobalStyle />

      {/* Pill Navbar */}
      <PillNavbar>
        <NavItem href="/">Home</NavItem>
        <NavItem href="/features">Features</NavItem>
        <NavItem href="/pricing">Pricing</NavItem>
        <NavItem href="/contact">Contact</NavItem>
        <NavCTA>Get Started</NavCTA>
      </PillNavbar>

      <Page>
        <Header>
          <Title>
            Simple <span>Pricing</span>
          </Title>
          <Subtitle>
            Clear plans designed for students & parents.  
            No hidden fees. Cancel anytime.
          </Subtitle>
        </Header>

        <Grid>
          {/* Free */}
          <Card>
            <Plan>Free</Plan>
            <Desc>Explore basic career guidance</Desc>
            <Price>₹0</Price>

            <Features>
              <li><FiCheck /> Basic UG recommendations</li>
              <li><FiCheck /> Limited colleges</li>
              <li><FiCheck /> Career overview</li>
              <li><FiCheck /> Community access</li>
            </Features>

            <Button>
              Start Free <FiArrowRight />
            </Button>
          </Card>

          {/* Premium */}
          <Card featured>
            <Badge>
              <FiStar /> Most Popular
            </Badge>
            <Plan>Premium</Plan>
            <Desc>Complete AI-powered career roadmap</Desc>
            <Price>
              ₹499 <span>/ month</span>
            </Price>
            <PriceNote>
              Less than ₹17 per day to avoid a wrong career choice
            </PriceNote>

            <Features>
              <li><FiCheck /> Personalized 10-year roadmap</li>
              <li><FiCheck /> Full college database</li>
              <li><FiCheck /> Job market forecasting</li>
              <li><FiCheck /> Startup pathway planning</li>
              <li><FiCheck /> Mentorship & live sessions</li>
            </Features>

            <Button featured>
              Build My Career Plan <FiArrowRight />
            </Button>
          </Card>

          {/* Enterprise */}
          <Card>
            <Plan>Enterprise</Plan>
            <Desc>For schools & institutions</Desc>
            <Price>Custom</Price>

            <Features>
              <li><FiCheck /> Multi-student dashboard</li>
              <li><FiCheck /> Reports & analytics</li>
              <li><FiCheck /> Custom branding</li>
              <li><FiCheck /> Dedicated support</li>
            </Features>

            <Button>
              Contact Sales <FiArrowRight />
            </Button>
          </Card>
        </Grid>
      </Page>
    </>
  );
}
