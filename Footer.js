import React from 'react';
import { useLocation } from 'react-router-dom';
import styled from 'styled-components';
import { FaFacebook, FaTwitter, FaInstagram, FaPinterest, FaMapMarkerAlt, FaPhone, FaEnvelope } from 'react-icons/fa';

const FooterContainer = styled.footer`
  background: ${props => props.$isHome ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : '#ffffff'};
  color: ${props => props.$isHome ? '#ffffff' : '#0f172a'};
  padding: 1.25rem 0 0.6rem;
  margin-top: auto;
`;

const FooterContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1.25rem;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 0.85rem;
`;

const FooterSection = styled.div`
  h3 {
    color: inherit;
    margin-bottom: 0.6rem;
    font-size: 0.95rem;
    font-weight: 600;
  }

  p {
    line-height: 1.5;
    margin-bottom: 0.35rem;
    font-size: 0.92rem;
  }

  ul {
    list-style: none;
    padding: 0;
  }

  li {
    margin-bottom: 0.5rem;
  }

  a {
    color: ${props => props.$isHome ? '#e0e7ff' : '#334155'};
    text-decoration: none;
    transition: color 0.3s ease;

    &:hover {
      color: ${props => props.$isHome ? '#ffffff' : '#0f172a'};
    }
  }
`;

const SocialLinks = styled.div`
  display: flex;
  gap: 0.75rem;
  margin-top: 0.75rem;

  a {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 32px;
    height: 32px;
    background: ${props => props.$isHome ? 'rgba(255, 255, 255, 0.2)' : 'rgba(0, 0, 0, 0.08)'};
    border-radius: 50%;
    transition: all 0.3s ease;

    &:hover {
      background: ${props => props.$isHome ? 'rgba(255, 255, 255, 0.3)' : 'rgba(0, 0, 0, 0.15)'};
      transform: translateY(-2px);
    }
  }
`;

const ContactInfo = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 0.4rem;
  gap: 0.5rem;
  font-size: 0.95rem;
`;

const NewsletterForm = styled.form`
  display: flex;
  gap: 0.5rem;
  margin-top: 0.75rem;

  input {
    flex: 1;
    padding: 0.6rem;
    border: 1px solid rgba(0, 0, 0, 0.1);
    border-radius: 4px;
    background: #ffffff;
    color: #0f172a;
    outline: none;

    &::placeholder {
      color: #64748b;
    }

    &:focus {
      background: #ffffff;
    }
  }

  button {
    padding: 0.6rem 1.2rem;
    background: #ff6b6b;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    transition: background 0.3s ease;

    &:hover {
      background: #ff5252;
    }
  }
`;

const FooterBottom = styled.div`
  margin-top: 1rem;
  padding-top: 0.5rem;
  padding-bottom: 0.5rem;
  display: flex;
  justify-content: center;
  border-top: none;
`;

const FooterBottomInner = styled.div`
  background: linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%);
  color: #0b1220;
  border-radius: 9999px;
  padding: 0.5rem 1rem;
  box-shadow: 0 4px 12px rgba(0,0,0,0.08);
  max-width: 90%;
  text-align: center;
`;

const Footer = () => {
  const location = useLocation();
  const isProductsPage = location.pathname.startsWith('/products');
  const isOrdersPage = location.pathname.startsWith('/orders');
  const isHomePage = location.pathname === '/';
  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    // Handle newsletter subscription
    alert('Thank you for subscribing to our newsletter!');
  };

  return (
    <FooterContainer $isHome={isHomePage}>
      {!isProductsPage && !isOrdersPage && (
        <FooterContent>
          <FooterSection $isHome={isHomePage}>
            <h3>Restaurant Inventory & Order Tracker</h3>
            <p>
              Manage stock, suppliers, menu items, and customer orders with real-time insights.
              Reduce waste, avoid stockouts, and streamline operations.
            </p>
            <SocialLinks $isHome={isHomePage}>
               <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                 <FaFacebook />
               </a>
               <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
                 <FaTwitter />
               </a>
               <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                 <FaInstagram />
               </a>
               <a href="https://pinterest.com" target="_blank" rel="noopener noreferrer" aria-label="Pinterest">
                 <FaPinterest />
               </a>
             </SocialLinks>
          </FooterSection>

          <FooterSection $isHome={isHomePage}>
            <h3>Quick Links</h3>
            <ul>
              <li><a href="/">Dashboard</a></li>
              <li><a href="/inventory">Inventory</a></li>
              <li><a href="/menu-items">Menu</a></li>
              <li><a href="/orders">Orders</a></li>
              <li><a href="/reports">Reports</a></li>
              <li><a href="/suppliers">Suppliers</a></li>
              <li><a href="/staff">Staff</a></li>
              <li><a href="/login">Sign in</a></li>
              <li><a href="/signup">Create account</a></li>
            </ul>
          </FooterSection>

          <FooterSection $isHome={isHomePage}>
            <h3>Resources</h3>
            <ul>
              <li><a href="/privacy">Privacy Policy</a></li>
              <li><a href="/terms">Terms of Service</a></li>
              <li><a href="/faq">FAQ</a></li>
            </ul>
          </FooterSection>

          <FooterSection $isHome={isHomePage}>
            <h3>Contact Info</h3>
            <ContactInfo>
              <FaMapMarkerAlt />
              <span>123 Kitchen Ave, Food City</span>
            </ContactInfo>
            <ContactInfo>
              <FaPhone />
              <span>+1 (555) 123-4567</span>
            </ContactInfo>
            <ContactInfo>
              <FaEnvelope />
              <span>support@restaurant-tracker.app</span>
            </ContactInfo>
            
            <h4 style={{ marginTop: '1rem', marginBottom: '0.5rem' }}>Newsletter</h4>
            <p style={{ fontSize: '0.9rem', marginBottom: '0.5rem' }}>
              Subscribe for product updates and best-practice tips.
            </p>
            <NewsletterForm onSubmit={handleNewsletterSubmit}>
              <input 
                type="email" 
                placeholder="Enter your email" 
                required 
              />
              <button type="submit">Subscribe</button>
            </NewsletterForm>
          </FooterSection>
        </FooterContent>
      )}

      <FooterBottom>
        <FooterBottomInner>
          <p style={{ margin: 0 }}>
            © 2025 Restaurant Inventory & Order Tracker. All rights reserved.
          </p>
        </FooterBottomInner>
      </FooterBottom>
    </FooterContainer>
  );
};

export default Footer;
