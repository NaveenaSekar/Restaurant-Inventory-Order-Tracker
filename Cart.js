import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaTrash, FaMinus, FaPlus, FaArrowLeft, FaCreditCard } from 'react-icons/fa';
import styled from 'styled-components';
import { useCart } from '../contexts/CartContext';

const CartContainer = styled.div`
  padding: 2rem;
  max-width: 1200px;
  margin: 0 auto;
`;

const Header = styled.div`
  background: linear-gradient(135deg, #e0e9ff 0%, #ffe6f1 50%, #e6fff2 100%);
  border-radius: 20px;
  padding: 2rem;
  margin-bottom: 2rem;
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.12);
  display: flex;
  justify-content: space-between;
  align-items: center;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 1rem;
    text-align: center;
  }
`;

const Title = styled.h1`
  color: #2b2d42;
  font-size: 2.5rem;
  font-weight: 800;
  letter-spacing: -0.5px;
`;

const BackButton = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  color: #667eea;
  text-decoration: none;
  font-weight: 500;
  transition: all 0.3s ease;

  &:hover {
    color: #5a6fd8;
    transform: translateX(-5px);
  }
`;

const CartContent = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 2rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const CartItems = styled.div`
  background: linear-gradient(180deg, #ffffff 0%, #f8fbff 100%);
  border-radius: 20px;
  padding: 2rem;
  box-shadow: 0 12px 30px rgba(103, 126, 234, 0.18);
  border: 1px solid rgba(102, 126, 234, 0.15);
`;

const CartItem = styled.div`
  display: grid;
  grid-template-columns: auto 1fr auto auto;
  gap: 1.5rem;
  align-items: center;
  padding: 1.5rem 0;
  border-bottom: 1px solid #e9ecef;

  &:last-child {
    border-bottom: none;
  }

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    text-align: center;
    gap: 1rem;
  }
`;

const ItemImage = styled.div`
  width: 80px;
  height: 80px;
  background: linear-gradient(135deg, #667eea 0%, #42c9ff 100%);
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2rem;
  color: white;
  box-shadow: 0 8px 20px rgba(66, 201, 255, 0.35);
`;

const ItemInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const ItemName = styled.h3`
  color: #333;
  font-size: 1.2rem;
  font-weight: 600;
`;

const ItemPrice = styled.div`
  color: #667eea;
  font-weight: bold;
  font-size: 1.1rem;
`;

const QuantityControl = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const QuantityButton = styled.button`
  width: 35px;
  height: 35px;
  border: 2px solid #e1e5e9;
  background: linear-gradient(180deg, #ffffff 0%, #f5f7ff 100%);
  border-radius: 10px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #667eea;
  transition: all 0.3s ease;

  &:hover {
    border-color: #667eea;
    background: linear-gradient(180deg, #6f84ff 0%, #667eea 100%);
    color: white;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const Quantity = styled.span`
  font-weight: 600;
  color: #333;
  min-width: 30px;
  text-align: center;
`;

const RemoveButton = styled.button`
  background: linear-gradient(180deg, rgba(255, 71, 87, 0.12), rgba(255, 71, 87, 0.06));
  border: none;
  color: #ff4757;
  cursor: pointer;
  padding: 0.5rem 0.65rem;
  border-radius: 10px;
  transition: all 0.2s ease;

  &:hover {
    background: rgba(255, 71, 87, 0.18);
  }
`;

const CartSummary = styled.div`
  background: radial-gradient(120% 120% at 0% 0%, #fff6f9 0%, #f6fbff 100%);
  border-radius: 20px;
  padding: 2rem;
  box-shadow: 0 14px 34px rgba(118, 75, 162, 0.18);
  height: fit-content;
  position: sticky;
  top: 2rem;
  border: 1px solid rgba(118, 75, 162, 0.12);
`;

const SummaryTitle = styled.h2`
  color: #333;
  font-size: 1.5rem;
  margin-bottom: 1.5rem;
  font-weight: bold;
`;

const SummaryRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem 0;
  border-bottom: 1px solid #e9ecef;

  &:last-child {
    border-bottom: none;
    font-weight: bold;
    font-size: 1.2rem;
    color: #333;
  }
`;

const SummaryLabel = styled.span`
  color: #666;
`;

const SummaryValue = styled.span`
  color: #333;
  font-weight: 500;
`;

const CheckoutButton = styled.button`
  width: 100%;
  background: linear-gradient(135deg, #2ed573 0%, #20c997 100%);
  color: white;
  border: none;
  padding: 1rem;
  border-radius: 12px;
  font-size: 1.1rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  margin-top: 1.5rem;

  &:hover {
    filter: brightness(1.05);
    transform: translateY(-2px);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    transform: none;
  }
`;

const EmptyCart = styled.div`
  text-align: center;
  padding: 4rem 2rem;
  color: #555;
  background: linear-gradient(180deg, #fff, #f6fbff);
  border-radius: 16px;
`;

const EmptyCartIcon = styled.div`
  font-size: 4rem;
  margin-bottom: 1rem;
`;

const EmptyCartText = styled.p`
  font-size: 1.2rem;
  margin-bottom: 2rem;
`;

const ContinueShoppingButton = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background: linear-gradient(135deg, #6f84ff 0%, #667eea 100%);
  color: white;
  text-decoration: none;
  padding: 1rem 2rem;
  border-radius: 12px;
  font-weight: 700;
  transition: all 0.3s ease;

  &:hover {
    filter: brightness(1.06);
    transform: translateY(-2px);
    color: white;
  }
`;

const Cart = () => {
  const { items: cartItems, setQuantity, removeItem, totals } = useCart();
  const navigate = useNavigate();

  const handleCheckout = () => {
    navigate('/checkout');
  };

  if (cartItems.length === 0) {
    return (
      <CartContainer>
        <Header>
          <Title>Shopping Cart</Title>
          <BackButton to="/products">
            <FaArrowLeft />
            Continue Shopping
          </BackButton>
        </Header>
        
        <EmptyCart>
          <EmptyCartIcon>🛒</EmptyCartIcon>
          <EmptyCartText>Your cart is empty</EmptyCartText>
          <ContinueShoppingButton to="/products">
            <FaArrowLeft />
            Start Shopping
          </ContinueShoppingButton>
        </EmptyCart>
      </CartContainer>
    );
  }

  return (
    <CartContainer>
      <Header>
        <Title>Shopping Cart</Title>
        <BackButton to="/products">
          <FaArrowLeft />
          Continue Shopping
        </BackButton>
      </Header>

      <CartContent>
        <CartItems>
          <h2 style={{ marginBottom: '2rem', color: '#333' }}>Cart Items ({cartItems.length})</h2>
          
          {cartItems.map((item) => (
            <CartItem key={item.id}>
              <ItemImage>{item.emoji}</ItemImage>
              
              <ItemInfo>
                <ItemName>{item.name}</ItemName>
                <ItemPrice>{new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(item.price)}</ItemPrice>
              </ItemInfo>
              
              <QuantityControl>
                <QuantityButton
                  onClick={() => setQuantity(item.id, item.quantity - 1)}
                  disabled={item.quantity <= 1}
                >
                  <FaMinus />
                </QuantityButton>
                <Quantity>{item.quantity}</Quantity>
                <QuantityButton
                  onClick={() => setQuantity(item.id, item.quantity + 1)}
                >
                  <FaPlus />
                </QuantityButton>
              </QuantityControl>
              
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontWeight: 'bold', color: '#333', marginBottom: '0.5rem' }}>
                  {new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(item.price * item.quantity)}
                </div>
                <RemoveButton onClick={() => removeItem(item.id)}>
                  <FaTrash />
                </RemoveButton>
              </div>
            </CartItem>
          ))}
        </CartItems>

        <CartSummary>
          <SummaryTitle>Order Summary</SummaryTitle>
          
          <SummaryRow>
            <SummaryLabel>Subtotal</SummaryLabel>
            <SummaryValue>{new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(totals.subtotal)}</SummaryValue>
          </SummaryRow>
          
          <SummaryRow>
            <SummaryLabel>Shipping</SummaryLabel>
            <SummaryValue>
              {totals.shipping === 0 ? 'Free' : new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(totals.shipping)}
            </SummaryValue>
          </SummaryRow>
          
          <SummaryRow>
            <SummaryLabel>Total</SummaryLabel>
            <SummaryValue>{new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(totals.total)}</SummaryValue>
          </SummaryRow>

          <CheckoutButton onClick={handleCheckout}>
            <FaCreditCard />
            Proceed to Checkout
          </CheckoutButton>
        </CartSummary>
      </CartContent>
    </CartContainer>
  );
};

export default Cart;
