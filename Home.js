import React from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa';
import styled from 'styled-components';
import { useAuth } from '../contexts/AuthContext';

const HomeContainer = styled.div`
  min-height: calc(100vh - 64px);
  padding-top: 0;
`;

const GreetingBar = styled.div`
  background: linear-gradient(90deg, rgba(102,126,234,0.95) 0%, rgba(118,75,162,0.95) 100%);
  color: #ffffff;
  padding: 0.75rem 1.25rem;
  display: flex;
  justify-content: center;
`;

const GreetingInner = styled.div`
  width: 100%;
  max-width: 1400px;
  font-size: 0.95rem;
`;

const HeroSection = styled.section`
  background: linear-gradient(135deg, rgba(255, 99, 132, 0.95) 0%, rgba(54, 162, 235, 0.95) 50%, rgba(75, 192, 192, 0.95) 100%);
  color: white;
  padding: 3.5rem 2rem 5rem;
  text-align: center;
  display: flex;
  justify-content: center;
`;

const HeroContent = styled.div`
  width: 100%;
  max-width: 900px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
`;

const HeroTitle = styled.h1`
  font-size: 3.5rem;
  font-weight: bold;
  margin-bottom: 1.5rem;
  line-height: 1.2;
`;

const HeroSubtitle = styled.p`
  font-size: 1.2rem;
  margin-bottom: 2rem;
  opacity: 0.9;
  line-height: 1.6;
`;

const CTAButton = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background: white;
  color: #667eea;
  padding: 1rem 2rem;
  border-radius: 50px;
  text-decoration: none;
  font-weight: 600;
  font-size: 1.1rem;
  transition: all 0.3s ease;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);

  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 15px 40px rgba(0, 0, 0, 0.3);
    color: #667eea;
  }
`;

const FeaturesSection = styled.section`
  padding: 2rem 1.25rem 2.5rem;
  background: linear-gradient(90deg, #ff6b6b, #feca57, #54a0ff, #5f27cd);
  border-radius: 16px;
  max-width: 1400px;
  margin: 1.5rem auto;
  box-shadow: 0 10px 30px rgba(0,0,0,0.12);
`;

const SectionTitle = styled.h2`
  text-align: left;
  max-width: 1400px;
  margin: 0 auto 1.25rem;
  font-size: 1.6rem;
  font-weight: 900;
  background: linear-gradient(90deg, #ff6b6b, #feca57, #54a0ff, #5f27cd);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
`;


const FeaturesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 1rem;
  max-width: 1400px;
  margin: 0 auto;
`;

const FeatureCard = styled.div`
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 10px;
  padding: 1rem;
  text-align: center;
  box-shadow: 0 4px 12px rgba(0,0,0,0.06);
`;

const FeatureIcon = styled.div`
  font-size: 2rem;
  margin-bottom: 0.5rem;
`;

const FeatureTitle = styled.h3`
  font-size: 1.1rem;
  color: #111;
  margin-bottom: 0.4rem;
  font-weight: 700;
`;

const FeatureDescription = styled.p`
  color: #555;
  line-height: 1.6;
  font-size: 0.95rem;
`;

const AboutSection = styled.section`
  padding: 2rem 1.25rem 2.5rem;
  background: #ffffff;
  border-radius: 16px;
  max-width: 1400px;
  margin: 1.5rem auto 2rem;
  box-shadow: 0 10px 30px rgba(0,0,0,0.12);
  border: 3px solid rgba(102, 126, 234, 0.25);
`;

const AboutGrid = styled.div`
  max-width: 1000px;
  margin: 0 auto;
`;

const AboutContent = styled.div`
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 10px;
  padding: 1.5rem 1.75rem;
  box-shadow: 0 4px 12px rgba(0,0,0,0.06);
  line-height: 1.8;
  color: #444;
`;

/* Removed separate visual panel to keep section cohesive */

const StatsRow = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 0.75rem;
  margin-top: 1rem;
`;

const StatCard = styled.div`
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 10px;
  padding: 0.75rem 1rem;
  box-shadow: 0 3px 10px rgba(0,0,0,0.05);
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const StatValue = styled.div`
  font-size: 1.1rem;
  font-weight: 800;
  color: #111827;
`;

const StatLabel = styled.div`
  font-size: 0.85rem;
  color: #6b7280;
`;

// Removed product card styles since Featured Products section is replaced by About

// Removed product image styles

// Removed product info styles

// Removed product title styles

// Removed product price styles

// Removed product rating styles

// Removed product actions styles

// Removed action button styles

const Home = () => {
  const { currentUser } = useAuth();
  // Removed featured products data

  const features = [
    {
      icon: "🖼️",
      title: "Unique Handmade Items",
      description: "Discover one-of-a-kind crafts made with love and attention to detail by talented artisans."
    },
    {
      icon: "🚚",
      title: "Fast & Secure Shipping",
      description: "Get your handmade treasures delivered safely to your doorstep with our reliable shipping service."
    },
    {
      icon: "🎀",
      title: "Support Local Artists",
      description: "Every purchase directly supports independent craftspeople and helps keep traditional skills alive."
    }
  ];


  return (
    <HomeContainer id="main">
      {currentUser && (
        <GreetingBar>
          <GreetingInner>
            Welcome, <strong>{currentUser.displayName || 'Staff'}</strong>. Manage inventory, menu, and orders efficiently.
          </GreetingInner>
        </GreetingBar>
      )}

      <HeroSection>
        <HeroContent>
          <HeroTitle>Restaurant Inventory & Order Tracker</HeroTitle>
          <HeroSubtitle>
            Track stock levels, manage menu items, and process orders with real-time insights for your restaurant.
          </HeroSubtitle>
          <CTAButton to="/create-order">
            Create Order <FaArrowRight />
          </CTAButton>
        </HeroContent>
      </HeroSection>

      <FeaturesSection>
        <SectionTitle>Why Use This Tracker?</SectionTitle>
        <FeaturesGrid>
          <FeatureCard>
            <FeatureIcon>📦</FeatureIcon>
            <FeatureTitle>Inventory Controls</FeatureTitle>
            <FeatureDescription>Monitor stock, set reorder levels, and prevent outages with low-stock alerts.</FeatureDescription>
          </FeatureCard>
          <FeatureCard>
            <FeatureIcon>🍔</FeatureIcon>
            <FeatureTitle>Menu Management</FeatureTitle>
            <FeatureDescription>Create and price menu items linked to inventory for accurate costing.</FeatureDescription>
          </FeatureCard>
          <FeatureCard>
            <FeatureIcon>🧾</FeatureIcon>
            <FeatureTitle>Order Processing</FeatureTitle>
            <FeatureDescription>Track orders from pending to completed with timestamps and totals.</FeatureDescription>
          </FeatureCard>
          <FeatureCard>
            <FeatureIcon>📊</FeatureIcon>
            <FeatureTitle>Reports</FeatureTitle>
            <FeatureDescription>Analyze sales, popular items, and low-stock trends over time.</FeatureDescription>
          </FeatureCard>
        </FeaturesGrid>
      </FeaturesSection>

      <AboutSection>
        <SectionTitle>About This App</SectionTitle>
        <AboutGrid>
          <AboutContent>
            Restaurant Inventory & Order Tracker helps restaurants keep precise control of stock, streamline order processing, and make data-driven decisions.
            <br /><br />
            Use it on the floor or in the back office to reduce waste, avoid stockouts, and boost profitability.

            <StatsRow>
              <StatCard>
                <StatValue>99.9% </StatValue>
                <StatLabel>Uptime</StatLabel>
              </StatCard>
              <StatCard>
                <StatValue>1k+ </StatValue>
                <StatLabel>Orders Tracked</StatLabel>
              </StatCard>
              <StatCard>
                <StatValue>4.9★</StatValue>
                <StatLabel>User Satisfaction</StatLabel>
              </StatCard>
              <StatCard>
                <StatValue>30%+</StatValue>
                <StatLabel>Waste Reduction</StatLabel>
              </StatCard>
            </StatsRow>
          </AboutContent>
        </AboutGrid>
      </AboutSection>
    </HomeContainer>
  );
};

export default Home;
