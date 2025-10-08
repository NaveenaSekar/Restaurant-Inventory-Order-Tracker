import React, { useMemo, useState } from 'react';
import styled from 'styled-components';
import { useCart } from '../contexts/CartContext';
import { useNavigate } from 'react-router-dom';

const Container = styled.div`
  padding: 2rem;
  max-width: 1000px;
  margin: 0 auto;
`;

const Section = styled.div`
  background: #fff;
  border: 1px solid #e9ecef;
  border-radius: 14px;
  padding: 1.5rem;
  margin-bottom: 1.25rem;
`;

const Title = styled.h2`
  margin: 0 0 1rem;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 1.25rem;
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const Input = styled.input`
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #dee2e6;
  border-radius: 10px;
  margin-bottom: 0.75rem;
`;

const Row = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.75rem;
`;

const Button = styled.button`
  width: 100%;
  background: #2ed573;
  color: #fff;
  border: 0;
  padding: 0.9rem 1rem;
  border-radius: 12px;
  font-weight: 700;
  cursor: pointer;
`;

const ProceedToPay = () => {
  const { items, totals } = useCart();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [line1, setLine1] = useState('');
  const [line2, setLine2] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [country, setCountry] = useState('India');
  const [nearbyLocation, setNearbyLocation] = useState('');

  const disabled = useMemo(() => {
    return (
      !fullName || !phone || !line1 || !city || !state || !postalCode || !country || !nearbyLocation
    );
  }, [fullName, phone, line1, city, state, postalCode, country, nearbyLocation]);

  const handleContinue = () => {
    const shippingAddress = { fullName, phone, line1, line2, city, state, postalCode, country, nearbyLocation };
    sessionStorage.setItem('checkout_shipping', JSON.stringify(shippingAddress));
    navigate('/checkout/payment');
  };

  return (
    <Container>
      <Grid>
        <div>
          <Section>
            <Title>Delivery Details</Title>
            <Input placeholder="Full name" value={fullName} onChange={(e) => setFullName(e.target.value)} />
            <Input placeholder="Phone number" value={phone} onChange={(e) => setPhone(e.target.value)} />
            <Input placeholder="Address line 1" value={line1} onChange={(e) => setLine1(e.target.value)} />
            <Input placeholder="Address line 2 (optional)" value={line2} onChange={(e) => setLine2(e.target.value)} />
            <Row>
              <Input placeholder="City" value={city} onChange={(e) => setCity(e.target.value)} />
              <Input placeholder="State" value={state} onChange={(e) => setState(e.target.value)} />
            </Row>
            <Row>
              <Input placeholder="Postal code" value={postalCode} onChange={(e) => setPostalCode(e.target.value)} />
              <Input placeholder="Country" value={country} onChange={(e) => setCountry(e.target.value)} />
            </Row>
            <Input placeholder="Nearby location / Landmark" value={nearbyLocation} onChange={(e) => setNearbyLocation(e.target.value)} />
          </Section>

          <Section>
            <Title>Order Review</Title>
            {items.map((item) => (
              <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                <div>{item.name} × {item.quantity}</div>
                <div>{new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(item.price * item.quantity)}</div>
              </div>
            ))}
          </Section>
        </div>

        <div>
          <Section>
            <Title>Price Details</Title>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
              <span>Subtotal</span>
              <span>{new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(totals.subtotal)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
              <span>Shipping</span>
              <span>{totals.shipping === 0 ? 'Free' : new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(totals.shipping)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700 }}>
              <span>Total</span>
              <span>{new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(totals.total)}</span>
            </div>
            <div style={{ marginTop: 12 }}>
              <Button disabled={disabled} onClick={handleContinue}>Continue</Button>
            </div>
          </Section>
        </div>
      </Grid>
    </Container>
  );
};

export default ProceedToPay;


