import React, { useMemo, useState } from 'react';
import styled from 'styled-components';
import { useLocation, useNavigate } from 'react-router-dom';
import { useOrders } from '../contexts/OrdersContext';
import { formatINR } from '../utils/currency';

const Container = styled.div`
  padding: 2rem;
  max-width: 800px;
  margin: 0 auto;
`;

const Card = styled.div`
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 4px 6px rgba(0,0,0,0.08);
  padding: 1.5rem;
`;

const Title = styled.h2`
  margin-top: 0;
  color: #2c3e50;
`;

const Row = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  @media (max-width: 768px) { grid-template-columns: 1fr; }
`;

const Field = styled.div`
  margin-bottom: 1rem;
  label { display:block; margin-bottom: 6px; color:#7f8c8d; }
  input, textarea, select {
    width: 100%; padding: 10px 12px; border:1px solid #dfe6e9; border-radius:6px;
  }
  textarea { min-height: 80px; }
`;

const Summary = styled.div`
  margin-top: 1rem; padding-top: 1rem; border-top: 1px solid #ecf0f1;
  display:flex; justify-content: space-between; font-weight:600;
`;

const Actions = styled.div`
  display:flex; justify-content:flex-end; gap:12px; margin-top:1.25rem;
`;

const Button = styled.button`
  padding: 10px 14px; border:none; border-radius:6px; cursor:pointer; color:#fff;
  background: ${p => p.variant === 'secondary' ? '#95a5a6' : '#2ecc71'};
`;

function QuickCheckout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { createOrder } = useOrders();
  const item = location.state?.item || null;

  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    line1: '',
    nearbyLocation: '',
    paymentMethod: 'COD'
  });
  const [saving, setSaving] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [errors, setErrors] = useState({});

  const total = useMemo(() => (item ? (item.price || 0) * (quantity || 1) : 0), [item, quantity]);

  const onChange = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const validate = () => {
    const next = {};
    if (!form.fullName?.trim()) next.fullName = 'Full name is required';
    if (!form.phone?.trim()) next.phone = 'Phone number is required';
    if (!form.line1?.trim()) next.line1 = 'Address is required';
    if (!form.nearbyLocation?.trim()) next.nearbyLocation = 'Nearby location is required';
    if (!form.paymentMethod) next.paymentMethod = 'Payment method is required';
    if (!quantity || Number(quantity) < 1) next.quantity = 'Quantity must be at least 1';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!item) return navigate('/menu-items');
    if (!validate()) return;
    setSaving(true);
    try {
      const order = await createOrder({
        items: [{ name: item.name, price: item.price || 0, quantity: Number(quantity) || 1 }],
        total,
        paymentMethod: form.paymentMethod,
        customer: { name: form.fullName || 'Walk-in Guest', phone: form.phone },
        shippingAddress: { line1: form.line1, nearbyLocation: form.nearbyLocation }
      });
      if (form.paymentMethod === 'COD') {
        navigate('/order/success', { state: { orderId: order.id } });
      } else {
        navigate('/order/success', { state: { orderId: order.id } });
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <Container>
      <Card>
        <Title>Checkout</Title>
        {!item ? (
          <div>No item selected. Go back to menu.</div>
        ) : (
          <form onSubmit={onSubmit}>
            <Field>
              <label>Selected Item</label>
              <div>{item.name} - {formatINR(item.price || 0)}</div>
            </Field>
            <Row>
              <Field>
                <label>Quantity</label>
                <input type="number" min="1" value={quantity} onChange={(e) => setQuantity(Math.max(1, Number(e.target.value) || 1))} />
              </Field>
            </Row>
            <Row>
              <Field>
                <label>Full Name</label>
                <input name="fullName" value={form.fullName} onChange={onChange} placeholder="Your name" required />
                {errors.fullName && <div style={{ color:'#e74c3c', marginTop: 6 }}>{errors.fullName}</div>}
              </Field>
              <Field>
                <label>Phone Number</label>
                <input name="phone" value={form.phone} onChange={onChange} placeholder="98765 43210" required />
                {errors.phone && <div style={{ color:'#e74c3c', marginTop: 6 }}>{errors.phone}</div>}
              </Field>
            </Row>
            <Field>
              <label>Address</label>
              <textarea name="line1" value={form.line1} onChange={onChange} placeholder="Street, area" required />
              {errors.line1 && <div style={{ color:'#e74c3c', marginTop: 6 }}>{errors.line1}</div>}
            </Field>
            <Field>
              <label>Nearby Location</label>
              <input name="nearbyLocation" value={form.nearbyLocation} onChange={onChange} placeholder="Landmark" required />
              {errors.nearbyLocation && <div style={{ color:'#e74c3c', marginTop: 6 }}>{errors.nearbyLocation}</div>}
            </Field>
            <Field>
              <label>Payment Method</label>
              <select name="paymentMethod" value={form.paymentMethod} onChange={onChange} required>
                <option value="COD">Cash on Delivery (COD)</option>
                <option value="UPI">UPI</option>
              </select>
              {errors.paymentMethod && <div style={{ color:'#e74c3c', marginTop: 6 }}>{errors.paymentMethod}</div>}
            </Field>
            <Summary>
              <div>Total</div>
              <div>{formatINR(total)}</div>
            </Summary>
            <Actions>
              <Button type="button" variant="secondary" onClick={() => navigate('/menu-items')}>Cancel</Button>
              <Button type="submit" disabled={saving}>{saving ? 'Placing...' : 'Place Order'}</Button>
            </Actions>
          </form>
        )}
      </Card>
    </Container>
  );
}

export default QuickCheckout;


