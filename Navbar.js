import React, { useState } from 'react';
import { Link, useNavigate, NavLink as RouterNavLink } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { FaUser, FaSignOutAlt, FaBars, FaTimes } from 'react-icons/fa';
import styled from 'styled-components';

const Nav = styled.nav`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 64px;
  background: linear-gradient(90deg, rgba(102,126,234,0.95) 0%, rgba(118,75,162,0.95) 100%);
  backdrop-filter: blur(10px);
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 0 1rem;
  box-shadow: 0 2px 20px rgba(0, 0, 0, 0.12);
  z-index: 1000;
`;

const NavInner = styled.div`
  width: 100%;
  max-width: 1400px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  position: relative;
`;

const LeftGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const RightActions = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const CenterGroup = styled.div`
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  @media (max-width: 768px) { display: none; }
`;

const Logo = styled(Link)`
  font-size: 1.8rem;
  font-weight: 800;
  text-decoration: none;
  display: flex;
  align-items: center;
  gap: 0;
  letter-spacing: 0.5px;
  color: #ffffff;
  aria-label: JN Crafts Home;

  .brand-prefix {
    color: #ffffff; /* solid white for JN */
  }

  .brand-suffix {
    color: #FFD54F; /* solid amber for Crafts */
    text-shadow: 0 1px 2px rgba(0,0,0,0.15);
  }
`;

const NavLinks = styled.div`
  display: flex;
  align-items: center;
  gap: 2rem;

  @media (max-width: 768px) {
    display: none;
  }
`;

const MobileMenu = styled.div`
  display: none;
  
  @media (max-width: 768px) {
    display: block;
  }
`;

const MobileMenuButton = styled.button`
  background: none;
  border: none;
  font-size: 1.5rem;
  color: #667eea;
  cursor: pointer;
`;

const MobileNav = styled.div`
  position: fixed;
  top: 64px;
  left: 0;
  right: 0;
  background: rgba(255, 255, 255, 0.98);
  backdrop-filter: blur(10px);
  padding: 1rem;
  box-shadow: 0 2px 20px rgba(0, 0, 0, 0.1);
  transform: ${({ isOpen }) => isOpen ? 'translateY(0)' : 'translateY(-100%)'};
  transition: transform 0.3s ease;
  z-index: 999;
`;

const NavLink = styled(RouterNavLink)`
  color: #f1f5ff;
  text-decoration: none;
  font-weight: 500;
  transition: color 0.3s ease;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  border-radius: 8px;

  &:hover {
    color: #ffffff;
    background: rgba(255,255,255,0.08);
  }

  &.active {
    color: #ffffff;
    background: linear-gradient(90deg, rgba(255,255,255,0.25) 0%, rgba(255,255,255,0.15) 100%);
  }

  &:active {
    background: rgba(255,255,255,0.2);
  }
`;

const AuthButtons = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const Button = styled.button`
  background: ${props => props.primary ? 'rgba(255,255,255,0.2)' : 'transparent'};
  color: ${props => props.primary ? 'white' : '#ffffff'};
  border: 2px solid rgba(255,255,255,0.6);
  padding: 0.5rem 1rem;
  border-radius: 25px;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 0.5rem;

  &:hover { background: ${props => props.primary ? 'rgba(255,255,255,0.35)' : 'rgba(255,255,255,0.2)'}; color: #ffffff; transform: translateY(-2px); }
`;

const UserInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  color: #ffffff;
`;

const ResellerInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  color: #ffffff;
`;

const Navbar = () => {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/');
    } catch (error) {
      console.error('Failed to log out:', error);
    }
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <>
      <Nav>
        <NavInner>
          <LeftGroup>
            <Logo to="/">
              <span className="brand-prefix">Restaurant</span><span className="brand-suffix">Tracker</span>
            </Logo>
          </LeftGroup>

          <CenterGroup>
            <NavLinks>
              <NavLink to="/">Dashboard</NavLink>
              <NavLink to="/inventory">Inventory</NavLink>
              <NavLink to="/menu-items">Menu</NavLink>
              <NavLink to="/orders">Orders</NavLink>
              <NavLink to="/reports">Reports</NavLink>
              <NavLink to="/analytics">Analytics</NavLink>
            </NavLinks>
          </CenterGroup>

          <RightActions>
            
            {currentUser ? (
              <UserInfo>
                <NavLink to="/profile">
                  <FaUser />
                  {currentUser.displayName || 'Account'}
                </NavLink>
                {currentUser.role === 'admin' && (
                  <NavLink to="/admin">Admin</NavLink>
                )}
                <Button onClick={handleLogout}>
                  <FaSignOutAlt />
                  Logout
                </Button>
              </UserInfo>
            ) : (
              <AuthButtons>
                <NavLink to="/login">Sign in</NavLink>
              </AuthButtons>
            )}
          </RightActions>

          <MobileMenu>
            <MobileMenuButton onClick={toggleMobileMenu}>
              {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
            </MobileMenuButton>
          </MobileMenu>
        </NavInner>
      </Nav>

      <MobileNav isOpen={isMobileMenuOpen}>
        <NavLink to="/" onClick={() => setIsMobileMenuOpen(false)}>Dashboard</NavLink>
        <NavLink to="/inventory" onClick={() => setIsMobileMenuOpen(false)}>Inventory</NavLink>
        <NavLink to="/menu-items" onClick={() => setIsMobileMenuOpen(false)}>Menu</NavLink>
        <NavLink to="/orders" onClick={() => setIsMobileMenuOpen(false)}>Orders</NavLink>
        <NavLink to="/reports" onClick={() => setIsMobileMenuOpen(false)}>Reports</NavLink>
        <NavLink to="/analytics" onClick={() => setIsMobileMenuOpen(false)}>Analytics</NavLink>
        {currentUser ? (
          <>
            <NavLink to="/profile" onClick={() => setIsMobileMenuOpen(false)}>
              <FaUser />
              Profile
            </NavLink>
            {currentUser.role === 'admin' && (
              <NavLink to="/admin" onClick={() => setIsMobileMenuOpen(false)}>Admin</NavLink>
            )}
            <Button onClick={() => { handleLogout(); setIsMobileMenuOpen(false); }}>
              <FaSignOutAlt />
              Logout
            </Button>
          </>
        ) : (
          <NavLink to="/login" onClick={() => setIsMobileMenuOpen(false)}>Sign in</NavLink>
        )}
      </MobileNav>
    </>
  );
};

export default Navbar;
