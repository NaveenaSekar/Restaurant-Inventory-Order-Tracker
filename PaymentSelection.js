import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';
import { orderService } from '../services/orderService';
import { useOrders } from '../contexts/OrdersContext';
import { useCart } from '../contexts/CartContext';

const Container = styled.div`
  padding: 2rem;
  max-width: 700px;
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

const Button = styled.button`
  width: 100%;
  background: #2ed573;
  color: #fff;
  border: 0;
  padding: ${props => props.$small ? '0.6rem 0.8rem' : '0.9rem 1rem'};
  border-radius: 12px;
  font-weight: 700;
  font-size: ${props => props.$small ? '0.9rem' : '1rem'};
  cursor: pointer;
`;

const Option = styled.label`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1rem;
  border: 1px solid #e9ecef;
  border-radius: 12px;
  cursor: pointer;
`;

const UPIGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 0.75rem;
  margin-top: 0.75rem;
  @media (max-width: 640px) { grid-template-columns: repeat(2, 1fr); }
`;

const UPIApp = styled.button`
  border: 1px solid #e9ecef;
  background: #fff;
  border-radius: 10px;
  padding: 0.75rem;
  cursor: pointer;
  text-align: center;
  font-weight: 600;
  color: #333;
  &:hover { background: #f8f9fa; }
`;

const LogoImg = styled.img`
  height: 22px;
  width: auto;
`;

const PaymentSelection = () => {
  const [method, setMethod] = useState('COD');
  const navigate = useNavigate();
  const { clear } = useCart();
  const { addOrder } = useOrders();

  useEffect(() => {
    const hasShipping = sessionStorage.getItem('checkout_shipping');
    if (!hasShipping) navigate('/checkout');
  }, [navigate]);

  const handleConfirm = async () => {
    const shippingAddress = JSON.parse(sessionStorage.getItem('checkout_shipping'));
    const localCart = JSON.parse(localStorage.getItem('jn_crafts_cart_v1') || '[]');
    if (method === 'COD') {
      // For COD, store a local confirmed order for Orders page, then show success
      const subtotal = localCart.reduce((sum, p) => sum + p.price * p.quantity, 0);
      const shippingFee = subtotal > 50 || subtotal === 0 ? 0 : 5.99;
      const total = subtotal + shippingFee;
      const localOrdersKey = 'jn_local_orders_v1';
      const existing = JSON.parse(localStorage.getItem(localOrdersKey) || '[]');
      const orderId = `COD-${Date.now()}`;
      const localOrder = {
        id: orderId,
        method: 'COD',
        status: 'placed',
        items: localCart,
        subtotal,
        shippingFee,
        total,
        shippingAddress,
        createdAt: new Date().toISOString(),
      };
      // push into context so Reports updates immediately
      addOrder({
        id: localOrder.id,
        orderNumber: orderId,
        items: localOrder.items,
        subtotal: localOrder.subtotal,
        total: localOrder.total,
        status: localOrder.status,
        createdAt: localOrder.createdAt,
        customer: { name: 'Guest' },
        paymentMethod: 'COD'
      });
      localStorage.setItem(localOrdersKey, JSON.stringify([localOrder, ...existing]));
      clear();
      sessionStorage.removeItem('checkout_shipping');
      navigate(`/order/success?id=${orderId}`);
      return;
    }
    try {
      const order = await orderService.createOrder({ paymentMethod: method, shippingAddress, items: localCart });
      // normalize and add to OrdersContext for immediate reports update
      addOrder({
        id: order._id || `${Date.now()}`,
        orderNumber: order.orderNumber,
        items: order.items,
        subtotal: order.subtotal,
        total: order.total,
        status: order.orderStatus || order.status || 'placed',
        createdAt: order.createdAt || new Date().toISOString(),
        customer: order.customer || { name: 'Guest' },
        paymentMethod: order.paymentMethod || method
      });
      clear();
      sessionStorage.removeItem('checkout_shipping');
      navigate(`/order/success?id=${order._id}`);
    } catch (e) {
      alert(e?.response?.data?.error || 'Failed to create order');
    }
  };

  const handleSelectMethod = (nextMethod) => {
    setMethod(nextMethod);
  };

  const handleUPIPay = (appName) => {
    // Simulate UPI flow: store local order and show success
    const shippingAddress = JSON.parse(sessionStorage.getItem('checkout_shipping'));
    const localCart = JSON.parse(localStorage.getItem('jn_crafts_cart_v1') || '[]');
    const subtotal = localCart.reduce((sum, p) => sum + p.price * p.quantity, 0);
    const shippingFee = subtotal > 50 || subtotal === 0 ? 0 : 5.99;
    const total = subtotal + shippingFee;
    const localOrdersKey = 'jn_local_orders_v1';
    const existing = JSON.parse(localStorage.getItem(localOrdersKey) || '[]');
    const orderId = `UPI-${Date.now()}`;
    const localOrder = {
      id: orderId,
      method: `UPI (${appName})`,
      status: 'placed',
      items: localCart,
      subtotal,
      shippingFee,
      total,
      shippingAddress,
      createdAt: new Date().toISOString(),
    };
    // push into context so Reports updates immediately
    addOrder({
      id: localOrder.id,
      orderNumber: orderId,
      items: localOrder.items,
      subtotal: localOrder.subtotal,
      total: localOrder.total,
      status: localOrder.status,
      createdAt: localOrder.createdAt,
      customer: { name: 'Guest' },
      paymentMethod: `UPI (${appName})`
    });
    localStorage.setItem(localOrdersKey, JSON.stringify([localOrder, ...existing]));
    clear();
    sessionStorage.removeItem('checkout_shipping');
    navigate(`/order/success?id=${orderId}`);
  };

  return (
    <Container>
      <Section>
        <Title>Select Payment Method</Title>
        <div style={{ display: 'grid', gap: 10 }}>
          <Option>
            <input type="radio" checked={method === 'COD'} onChange={() => handleSelectMethod('COD')} />
            <LogoImg src="https://cdn.simpleicons.org/cashapp/16a34a" alt="COD" />
            <span>Cash on Delivery</span>
          </Option>
          <Option>
            <input type="radio" checked={method === 'UPI'} onChange={() => handleSelectMethod('UPI')} />
            <span>Pay by UPI</span>
          </Option>
          {method === 'UPI' && (
            <div>
              <small style={{ color: '#666' }}>Choose an app to continue</small>
              <UPIGrid>
                <UPIApp onClick={() => handleUPIPay('Google Pay')}>
                  <div style={{ display: 'flex', justifyContent: 'center', gap: 6, alignItems: 'center' }}>
                    <LogoImg src="https://cdn.simpleicons.org/googlepay/1a73e8" alt="Google Pay" />
                    <span>Google Pay</span>
                  </div>
                </UPIApp>
                <UPIApp onClick={() => handleUPIPay('PhonePe')}>
                  <div style={{ display: 'flex', justifyContent: 'center', gap: 6, alignItems: 'center' }}>
                    <LogoImg src="https://cdn.simpleicons.org/phonepe/7b3fd4" alt="PhonePe" />
                    <span>PhonePe</span>
                  </div>
                </UPIApp>
                <UPIApp onClick={() => handleUPIPay('Paytm')}>
                  <div style={{ display: 'flex', justifyContent: 'center', gap: 6, alignItems: 'center' }}>
                    <LogoImg src="https://cdn.simpleicons.org/paytm/00b9f1" alt="Paytm" />
                    <span>Paytm</span>
                  </div>
                </UPIApp>
                <UPIApp onClick={() => handleUPIPay('BHIM UPI')}>
                  <div style={{ display: 'flex', justifyContent: 'center', gap: 6, alignItems: 'center' }}>
                    <span>BHIM UPI</span>
                  </div>
                </UPIApp>
              </UPIGrid>
            </div>
          )}
        </div>
      </Section>

      <Section>
        <Button onClick={handleConfirm} $small={method === 'UPI'}>{method === 'COD' ? 'Confirm Order' : 'Proceed'}</Button>
      </Section>
    </Container>
  );
};

export default PaymentSelection;


