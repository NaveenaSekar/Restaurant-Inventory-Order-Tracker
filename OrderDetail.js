import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { FaPrint, FaArrowLeft, FaCheck, FaTimes } from 'react-icons/fa';
import { formatINR } from '../utils/currency';
import { useOrders } from '../contexts/OrdersContext';

const Container = styled.div`
  padding: 2rem;
  max-width: 1000px;
  margin: 0 auto;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  
  h1 {
    font-size: 2rem;
    color: #2c3e50;
  }
`;

const BackButton = styled.button`
  display: flex;
  align-items: center;
  background: none;
  border: none;
  color: #3498db;
  font-size: 1rem;
  cursor: pointer;
  
  svg {
    margin-right: 0.5rem;
  }
  
  &:hover {
    text-decoration: underline;
  }
`;

const Card = styled.div`
  background: white;
  border-radius: 8px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  padding: 2rem;
  margin-bottom: 2rem;
`;

const OrderInfo = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
`;

const InfoItem = styled.div`
  h3 {
    font-size: 0.9rem;
    color: #7f8c8d;
    margin-bottom: 0.5rem;
  }
  
  p {
    font-size: 1.1rem;
    color: #2c3e50;
  }
`;

const StatusBadge = styled.span`
  display: inline-block;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-size: 0.9rem;
  font-weight: 600;
  color: white;
  background-color: ${props => {
    switch (props.status) {
      case 'pending': return '#f39c12';
      case 'preparing': return '#3498db';
      case 'ready': return '#2ecc71';
      case 'completed': return '#27ae60';
      case 'cancelled': return '#e74c3c';
      default: return '#95a5a6';
    }
  }};
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  margin-bottom: 2rem;
  
  th, td {
    padding: 1rem;
    text-align: left;
    border-bottom: 1px solid #ecf0f1;
  }
  
  th {
    color: #7f8c8d;
    font-weight: 600;
  }
  
  tr:last-child td {
    border-bottom: none;
  }
`;

const Summary = styled.div`
  margin-top: 2rem;
  border-top: 1px solid #ecf0f1;
  padding-top: 1.5rem;
  
  div {
    display: flex;
    justify-content: space-between;
    margin-bottom: 0.5rem;
    
    &:last-child {
      margin-top: 1rem;
      font-weight: bold;
      font-size: 1.2rem;
    }
  }
`;

const ButtonGroup = styled.div`
  display: flex;
  justify-content: space-between;
  margin-top: 2rem;
`;

const Button = styled.button`
  display: flex;
  align-items: center;
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 4px;
  font-size: 1rem;
  cursor: pointer;
  
  svg {
    margin-right: 0.5rem;
  }
  
  &:disabled {
    opacity: 0.7;
    cursor: not-allowed;
  }
`;

const PrintButton = styled(Button)`
  background: #3498db;
  color: white;
  
  &:hover:not(:disabled) {
    background: #2980b9;
  }
`;

const StatusButton = styled(Button)`
  background: ${props => props.status === 'cancel' ? '#e74c3c' : '#2ecc71'};
  color: white;
  
  &:hover:not(:disabled) {
    background: ${props => props.status === 'cancel' ? '#c0392b' : '#27ae60'};
  }
`;

const StatusButtonGroup = styled.div`
  display: flex;
  gap: 1rem;
`;

function OrderDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getOrder, updateOrderStatus } = useOrders();
  
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [order, setOrder] = useState(null);
  
  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const orderData = await getOrder(id);
        if (orderData) {
          setOrder(orderData);
        } else {
          setError('Order not found');
        }
        setLoading(false);
      } catch (err) {
        console.error('Error fetching order:', err);
        setError('Failed to load order');
        setLoading(false);
      }
    };
    
    fetchOrder();
  }, [id, getOrder]);
  
  const handleStatusUpdate = async (newStatus) => {
    try {
      await updateOrderStatus(id, newStatus);
      setOrder({
        ...order,
        status: newStatus
      });
    } catch (err) {
      console.error('Error updating order status:', err);
      setError('Failed to update order status');
    }
  };
  
  const handlePrint = () => {
    window.print();
  };
  
  if (loading) {
    return <Container>Loading...</Container>;
  }
  
  if (error || !order) {
    return (
      <Container>
        <Header>
          <BackButton onClick={() => navigate('/orders')}>
            <FaArrowLeft /> Back to Orders
          </BackButton>
        </Header>
        <Card>
          <p>{error || 'Order not found'}</p>
        </Card>
      </Container>
    );
  }
  
  const getNextStatus = (currentStatus) => {
    switch (currentStatus) {
      case 'pending': return 'preparing';
      case 'preparing': return 'ready';
      case 'ready': return 'completed';
      default: return null;
    }
  };
  
  const nextStatus = getNextStatus(order.status);
  
  return (
    <Container>
      <Header>
        <BackButton onClick={() => navigate('/orders')}>
          <FaArrowLeft /> Back to Orders
        </BackButton>
        <h1>Order #{order.orderNumber || id.slice(0, 8)}</h1>
      </Header>
      
      <Card>
        <OrderInfo>
          <InfoItem>
            <h3>Order Date</h3>
            <p>{new Date(order.createdAt).toLocaleString()}</p>
          </InfoItem>
          <InfoItem>
            <h3>Status</h3>
            <p><StatusBadge status={order.status}>{order.status}</StatusBadge></p>
          </InfoItem>
          <InfoItem>
            <h3>Customer</h3>
            <p>{order.customer?.name || 'Walk-in Customer'}</p>
          </InfoItem>
          <InfoItem>
            <h3>Contact</h3>
            <p>{order.customer?.phone || 'N/A'}</p>
          </InfoItem>
        </OrderInfo>
        
        <h2>Order Items</h2>
        <Table>
          <thead>
            <tr>
              <th>Item</th>
              <th>Quantity</th>
              <th>Price</th>
              <th>Total</th>
            </tr>
          </thead>
          <tbody>
            {order.items?.map((item, index) => (
              <tr key={index}>
                <td>{item.name}</td>
                <td>{item.quantity}</td>
                <td>{formatINR(item.price || 0)}</td>
                <td>{formatINR((item.price || 0) * item.quantity)}</td>
              </tr>
            ))}
          </tbody>
        </Table>
        
        <Summary>
          <div>
            <span>Subtotal</span>
            <span>{formatINR(order.subtotal || 0)}</span>
          </div>
          <div>
            <span>Tax</span>
            <span>{formatINR(order.tax || 0)}</span>
          </div>
          {order.tip > 0 && (
            <div>
              <span>Tip</span>
              <span>{formatINR(order.tip || 0)}</span>
            </div>
          )}
          <div>
            <span>Total</span>
            <span>{formatINR(order.total || 0)}</span>
          </div>
        </Summary>
        
        {order.notes && (
          <div style={{ marginTop: '2rem' }}>
            <h3>Notes</h3>
            <p>{order.notes}</p>
          </div>
        )}
        
        <ButtonGroup>
          <PrintButton onClick={handlePrint}>
            <FaPrint /> Print Order
          </PrintButton>
          
          <StatusButtonGroup>
            {order.status !== 'completed' && order.status !== 'cancelled' && (
              <>
                {nextStatus && (
                  <StatusButton 
                    onClick={() => handleStatusUpdate(nextStatus)}
                  >
                    <FaCheck /> Mark as {nextStatus}
                  </StatusButton>
                )}
                {order.status !== 'cancelled' && (
                  <StatusButton 
                    status="cancel"
                    onClick={() => handleStatusUpdate('cancelled')}
                  >
                    <FaTimes /> Cancel Order
                  </StatusButton>
                )}
              </>
            )}
          </StatusButtonGroup>
        </ButtonGroup>
      </Card>
    </Container>
  );
}

export default OrderDetail;