import React from 'react';
import styled from 'styled-components';
import { useOrders } from '../contexts/OrdersContext';

const Container = styled.div`
  padding: 2rem;
  max-width: 1000px;
  margin: 0 auto;
`;

const Card = styled.div`
  background: #fff;
  border: 1px solid #e9ecef;
  border-radius: 14px;
  padding: 1rem 1.25rem;
  margin-bottom: 1rem;
`;

const Title = styled.h2`
  margin: 0 0 1rem;
`;

const Orders = () => {
  const { orders } = useOrders();
  const allOrders = orders;

  return (
    <Container>
      <Title>Your Orders</Title>
      {allOrders.length === 0 && <div>No orders yet.</div>}
      {allOrders.map((o) => (
        <Card key={o._id || o.id}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <div>
              <div style={{ fontWeight: 700 }}>{o._id || o.id}</div>
              <div style={{ color: '#666', fontSize: 12 }}>{new Date(o.createdAt || o.placedAt).toLocaleString()}</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontWeight: 700 }}>₹{(o.total || 0).toLocaleString('en-IN')}</div>
              <div style={{ color: '#28a745', fontWeight: 600 }}>{o.orderStatus || o.status || 'placed'}</div>
            </div>
          </div>
          <div style={{ marginTop: 10 }}>
            {(o.items || []).map((it, idx) => (
              <div key={idx} style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>{it.name} × {it.quantity}</span>
                <span>₹{(it.price * it.quantity).toLocaleString('en-IN')}</span>
              </div>
            ))}
          </div>
        </Card>
      ))}
    </Container>
  );
};

export default Orders;


