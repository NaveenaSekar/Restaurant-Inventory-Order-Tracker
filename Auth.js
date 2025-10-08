import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { toast } from 'react-toastify';
import { FaEye, FaEyeSlash, FaEnvelope, FaLock, FaUser, FaPhone } from 'react-icons/fa';
import styled from 'styled-components';

const Container = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: calc(100vh - 80px);
  padding: 2rem;
`;

const Card = styled.div`
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  border-radius: 20px;
  padding: 2rem;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
  width: 100%;
  max-width: 480px;
`;

const Tabs = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  margin-bottom: 1.5rem;
  background: #f1f2f6;
  border-radius: 12px;
  padding: 0.25rem;
`;

const Tab = styled.button`
  background: ${p => (p.active ? '#667eea' : 'transparent')};
  color: ${p => (p.active ? 'white' : '#667eea')};
  border: none;
  border-radius: 10px;
  padding: 0.75rem 1rem;
  font-weight: 600;
  cursor: pointer;
`;

const Title = styled.h1`
  color: #333;
  font-size: 1.75rem;
  font-weight: bold;
  margin: 0 0 1rem 0;
  text-align: center;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const InputGroup = styled.div`
  position: relative;
`;

const Input = styled.input`
  width: 100%;
  padding: 1rem 1rem 1rem 3rem;
  border: 2px solid #e1e5e9;
  border-radius: 10px;
  font-size: 1rem;
  transition: all 0.3s ease;
  background: white;

  &:focus {
    outline: none;
    border-color: #667eea;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
  }
`;

const Icon = styled.div`
  position: absolute;
  left: 1rem;
  top: 50%;
  transform: translateY(-50%);
  color: #999;
`;

const Toggle = styled.button`
  position: absolute;
  right: 1rem;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  color: #999;
  cursor: pointer;
`;

const Button = styled.button`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  padding: 1rem;
  border-radius: 10px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
`;

const Error = styled.div`
  color: #ff4757;
  background: rgba(255, 71, 87, 0.1);
  padding: 0.75rem;
  border-radius: 8px;
  font-size: 0.9rem;
`;

const Auth = () => {
  const [active, setActive] = useState('login'); // 'login' | 'signup'
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { login, signup } = useAuth();

  const [loginData, setLoginData] = useState({ email: '', password: '' });
  const [signupData, setSignupData] = useState({ displayName: '', email: '', phone: '', password: '', confirmPassword: '' });

  const onLogin = async (e) => {
    e.preventDefault();
    try {
      setError('');
      setLoading(true);
      await login(loginData.email, loginData.password);
      toast.success('Logged in');
      navigate('/');
    } catch (err) {
      setError('Failed to log in');
    } finally {
      setLoading(false);
    }
  };

  const onSignup = async (e) => {
    e.preventDefault();
    if (!signupData.displayName || !signupData.email || !signupData.password || !signupData.confirmPassword) {
      setError('Please fill in all required fields');
      return;
    }
    if (signupData.password !== signupData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    try {
      setError('');
      setLoading(true);
      await signup(signupData.email, signupData.password, signupData.displayName, signupData.phone);
      toast.success('Account created. Please log in.');
      setActive('login');
    } catch (err) {
      setError('Failed to create account');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container>
      <Card>
        <Tabs>
          <Tab type="button" active={active === 'login'} onClick={() => setActive('login')}>Login</Tab>
          <Tab type="button" active={active === 'signup'} onClick={() => setActive('signup')}>Sign Up</Tab>
        </Tabs>
        <Title>{active === 'login' ? 'Login to JN Crafts' : 'Create your JN Crafts account'}</Title>
        {error && <Error>{error}</Error>}

        {active === 'login' ? (
          <Form onSubmit={onLogin}>
            <InputGroup>
              <Icon><FaEnvelope /></Icon>
              <Input type="email" placeholder="Email" value={loginData.email} onChange={(e) => setLoginData({ ...loginData, email: e.target.value })} required />
            </InputGroup>
            <InputGroup>
              <Icon><FaLock /></Icon>
              <Input type={showPassword ? 'text' : 'password'} placeholder="Password" value={loginData.password} onChange={(e) => setLoginData({ ...loginData, password: e.target.value })} required />
              <Toggle type="button" onClick={() => setShowPassword(!showPassword)}>{showPassword ? <FaEyeSlash /> : <FaEye />}</Toggle>
            </InputGroup>
            <Button type="submit" disabled={loading}>{loading ? 'Please wait...' : 'Login'}</Button>
          </Form>
        ) : (
          <Form onSubmit={onSignup}>
            <InputGroup>
              <Icon><FaUser /></Icon>
              <Input type="text" placeholder="Full Name" value={signupData.displayName} onChange={(e) => setSignupData({ ...signupData, displayName: e.target.value })} required />
            </InputGroup>
            <InputGroup>
              <Icon><FaEnvelope /></Icon>
              <Input type="email" placeholder="Email" value={signupData.email} onChange={(e) => setSignupData({ ...signupData, email: e.target.value })} required />
            </InputGroup>
            <InputGroup>
              <Icon><FaPhone /></Icon>
              <Input type="tel" placeholder="Phone (optional)" value={signupData.phone} onChange={(e) => setSignupData({ ...signupData, phone: e.target.value })} />
            </InputGroup>
            <InputGroup>
              <Icon><FaLock /></Icon>
              <Input type={showPassword ? 'text' : 'password'} placeholder="Password" value={signupData.password} onChange={(e) => setSignupData({ ...signupData, password: e.target.value })} required />
              <Toggle type="button" onClick={() => setShowPassword(!showPassword)}>{showPassword ? <FaEyeSlash /> : <FaEye />}</Toggle>
            </InputGroup>
            <InputGroup>
              <Icon><FaLock /></Icon>
              <Input type={showConfirm ? 'text' : 'password'} placeholder="Confirm Password" value={signupData.confirmPassword} onChange={(e) => setSignupData({ ...signupData, confirmPassword: e.target.value })} required />
              <Toggle type="button" onClick={() => setShowConfirm(!showConfirm)}>{showConfirm ? <FaEyeSlash /> : <FaEye />}</Toggle>
            </InputGroup>
            <Button type="submit" disabled={loading}>{loading ? 'Please wait...' : 'Create Account'}</Button>
          </Form>
        )}
      </Card>
    </Container>
  );
};

export default Auth;


