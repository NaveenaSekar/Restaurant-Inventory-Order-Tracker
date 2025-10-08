import React from 'react';
import styled from 'styled-components';
import { Link, useLocation } from 'react-router-dom';

const Container = styled.div`
  padding: 2rem;
  max-width: 700px;
  margin: 0 auto;
  text-align: center;
`;

const Card = styled.div`
  background: #fff;
  border: 1px solid #e9ecef;
  border-radius: 14px;
  padding: 2rem;
`;

const Title = styled.h2`
  margin-top: 0;
`;

const Button = styled(Link)`
  display: inline-block;
  margin-top: 1rem;
  background: #667eea;
  color: #fff;
  text-decoration: none;
  padding: 0.8rem 1.2rem;
  border-radius: 10px;
  font-weight: 700;
`;

const OrderSuccess = () => {
  const params = new URLSearchParams(useLocation().search);
  const id = params.get('id');
  return (
    <Container>
      <Card>
        <Title>Order Confirmed 🎉</Title>
        <p>Your order has been placed successfully.</p>
        {id && <p>Order ID: <strong>{id}</strong></p>}
        <Button to="/">Continue Shopping</Button>
      </Card>
    </Container>
  );
};

export default OrderSuccess;


