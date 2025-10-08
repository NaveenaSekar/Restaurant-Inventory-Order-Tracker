import React from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';

const Wrapper = styled.div`
  min-height: calc(100vh - 80px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
`;

const Card = styled.div`
  background: #fff;
  border-radius: 16px;
  padding: 2rem;
  text-align: center;
  box-shadow: 0 10px 30px rgba(0,0,0,0.1);
  max-width: 480px;
`;

const Title = styled.h1`
  font-size: 2rem;
  margin-bottom: 0.75rem;
  color: #333;
`;

const Subtitle = styled.p`
  color: #666;
  margin-bottom: 1.5rem;
`;

const Button = styled(Link)`
  display: inline-block;
  background: #667eea;
  color: white;
  text-decoration: none;
  padding: 0.75rem 1.25rem;
  border-radius: 8px;
`;

const NotFound = () => (
  <Wrapper>
    <Card>
      <Title>Page not found</Title>
      <Subtitle>The page you’re looking for doesn’t exist or was moved.</Subtitle>
      <Button to="/">Go to Home</Button>
    </Card>
  </Wrapper>
);

export default NotFound;


