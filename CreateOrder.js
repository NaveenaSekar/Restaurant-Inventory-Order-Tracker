import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { FaPlus, FaMinus, FaSave, FaArrowLeft } from 'react-icons/fa';
import { formatINR } from '../utils/currency';
import { useInventory } from '../contexts/InventoryContext';
import { useOrders } from '../contexts/OrdersContext';

const Container = styled.div`
  padding: 2rem;
  max-width: 1200px;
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

const OrderGrid = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 2rem;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const MenuSection = styled.div`
  background: white;
  border-radius: 8px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  padding: 1.5rem;
`;

const OrderSection = styled.div`
  background: white;
  border-radius: 8px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  padding: 1.5rem;
  height: fit-content;
  position: sticky;
  top: 2rem;
`;

const SearchBar = styled.input`
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;
  margin-bottom: 1.5rem;
  
  &:focus {
    outline: none;
    border-color: #3498db;
  }
`;

const CategoryTabs = styled.div`
  display: flex;
  overflow-x: auto;
  margin-bottom: 1.5rem;
  padding-bottom: 0.5rem;
  
  &::-webkit-scrollbar {
    height: 4px;
  }
  
  &::-webkit-scrollbar-thumb {
    background-color: #bdc3c7;
    border-radius: 4px;
  }
`;

const CategoryTab = styled.button`
  padding: 0.5rem 1rem;
  background: ${props => props.active ? '#3498db' : '#f5f5f5'};
  color: ${props => props.active ? 'white' : '#7f8c8d'};
  border: none;
  border-radius: 20px;
  margin-right: 0.5rem;
  white-space: nowrap;
  cursor: pointer;
  
  &:hover {
    background: ${props => props.active ? '#3498db' : '#e0e0e0'};
  }
`;

const MenuGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 1rem;
`;

const MenuItem = styled.div`
  background: #f9f9f9;
  border-radius: 8px;
  overflow: hidden;
  cursor: pointer;
  transition: transform 0.2s;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
  }
`;

const MenuItemImage = styled.div`
  height: 120px;
  background-image: ${props => props.image ? `url(${props.image})` : 'none'};
  background-size: cover;
  background-position: center;
  background-color: ${props => props.image ? 'transparent' : '#e0e0e0'};
  display: flex;
  align-items: center;
  justify-content: center;
  color: #7f8c8d;
`;

const MenuItemInfo = styled.div`
  padding: 1rem;
  
  h3 {
    font-size: 1rem;
    margin: 0 0 0.5rem;
    color: #2c3e50;
  }
  
  p {
    font-size: 0.9rem;
    color: #7f8c8d;
    margin: 0;
  }
  
  .price {
    font-weight: bold;
    color: #3498db;
    margin-top: 0.5rem;
  }
`;

const OrderList = styled.div`
  margin-bottom: 1.5rem;
`;

const OrderItem = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 0;
  border-bottom: 1px solid #ecf0f1;
  
  &:last-child {
    border-bottom: none;
  }
`;

const ItemInfo = styled.div`
  flex: 1;
  
  h4 {
    font-size: 1rem;
    margin: 0 0 0.25rem;
    color: #2c3e50;
  }
  
  p {
    font-size: 0.9rem;
    color: #7f8c8d;
    margin: 0;
  }
`;

const QuantityControl = styled.div`
  display: flex;
  align-items: center;
  margin-right: 1rem;
  
  button {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 24px;
    height: 24px;
    border: none;
    border-radius: 50%;
    background: #f5f5f5;
    color: #7f8c8d;
    cursor: pointer;
    
    &:hover {
      background: #e0e0e0;
    }
  }
  
  span {
    margin: 0 0.5rem;
    min-width: 24px;
    text-align: center;
  }
`;

const Summary = styled.div`
  margin-top: 1.5rem;
  padding-top: 1.5rem;
  border-top: 1px solid #ecf0f1;
  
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

const FormGroup = styled.div`
  margin-bottom: 1.5rem;
  
  label {
    display: block;
    margin-bottom: 0.5rem;
    color: #7f8c8d;
  }
  
  input, textarea {
    width: 100%;
    padding: 0.75rem;
    border: 1px solid #ddd;
    border-radius: 4px;
    font-size: 1rem;
    
    &:focus {
      outline: none;
      border-color: #3498db;
    }
  }
  
  textarea {
    min-height: 80px;
    resize: vertical;
  }
`;

const SaveButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  padding: 0.75rem;
  background: #3498db;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 1rem;
  cursor: pointer;
  
  svg {
    margin-right: 0.5rem;
  }
  
  &:hover {
    background: #2980b9;
  }
  
  &:disabled {
    opacity: 0.7;
    cursor: not-allowed;
  }
`;

function CreateOrder() {
  const navigate = useNavigate();
  const { inventory } = useInventory();
  const { createOrder } = useOrders();
  
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [orderItems, setOrderItems] = useState([]);
  const [customerInfo, setCustomerInfo] = useState({
    name: '',
    phone: '',
    notes: ''
  });
  
  const [menuItems, setMenuItems] = useState([]);
  const [categories, setCategories] = useState([]);
  
  // Tax rate (can be moved to a config or context)
  const TAX_RATE = 0.08;
  
  useEffect(() => {
    // Filter inventory items that are menu items
    const filteredItems = inventory.filter(item => item.isMenuItem);
    setMenuItems(filteredItems);
    
    // Extract unique categories
    const uniqueCategories = [...new Set(filteredItems.map(item => item.category))].filter(Boolean);
    setCategories(uniqueCategories);
  }, [inventory]);
  
  const filteredMenuItems = menuItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (item.description && item.description.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });
  
  const handleAddItem = (item) => {
    const existingItem = orderItems.find(orderItem => orderItem.id === item.id);
    
    if (existingItem) {
      setOrderItems(orderItems.map(orderItem => 
        orderItem.id === item.id 
          ? { ...orderItem, quantity: orderItem.quantity + 1 } 
          : orderItem
      ));
    } else {
      setOrderItems([...orderItems, {
        id: item.id,
        name: item.name,
        price: item.price,
        quantity: 1
      }]);
    }
  };
  
  const handleUpdateQuantity = (id, change) => {
    const updatedItems = orderItems.map(item => {
      if (item.id === id) {
        const newQuantity = Math.max(0, item.quantity + change);
        return { ...item, quantity: newQuantity };
      }
      return item;
    }).filter(item => item.quantity > 0);
    
    setOrderItems(updatedItems);
  };
  
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCustomerInfo({
      ...customerInfo,
      [name]: value
    });
  };
  
  const calculateSubtotal = () => {
    return orderItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  };
  
  const calculateTax = (subtotal) => {
    return subtotal * TAX_RATE;
  };
  
  const calculateTotal = (subtotal, tax) => {
    return subtotal + tax;
  };
  
  const subtotal = calculateSubtotal();
  const tax = calculateTax(subtotal);
  const total = calculateTotal(subtotal, tax);
  
  const handleSaveOrder = async () => {
    if (orderItems.length === 0) {
      alert('Please add at least one item to the order');
      return;
    }
    
    const orderData = {
      items: orderItems,
      customer: {
        name: customerInfo.name || 'Walk-in Customer',
        phone: customerInfo.phone || ''
      },
      notes: customerInfo.notes,
      subtotal,
      tax,
      total,
      status: 'pending',
      createdAt: new Date().toISOString()
    };
    
    try {
      const orderId = await createOrder(orderData);
      navigate(`/orders/${orderId}`);
    } catch (err) {
      console.error('Error creating order:', err);
      alert('Failed to create order. Please try again.');
    }
  };
  
  return (
    <Container>
      <Header>
        <BackButton onClick={() => navigate('/orders')}>
          <FaArrowLeft /> Back to Orders
        </BackButton>
        <h1>Create New Order</h1>
      </Header>
      
      <OrderGrid>
        <MenuSection>
          <SearchBar
            type="text"
            placeholder="Search menu items..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          
          <CategoryTabs>
            <CategoryTab
              active={selectedCategory === 'all'}
              onClick={() => setSelectedCategory('all')}
            >
              All Items
            </CategoryTab>
            {categories.map(category => (
              <CategoryTab
                key={category}
                active={selectedCategory === category}
                onClick={() => setSelectedCategory(category)}
              >
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </CategoryTab>
            ))}
          </CategoryTabs>
          
          <MenuGrid>
            {filteredMenuItems.map(item => (
              <MenuItem key={item.id} onClick={() => handleAddItem(item)}>
                <MenuItemImage image={item.imageUrl}>
                  {!item.imageUrl && 'No Image'}
                </MenuItemImage>
                <MenuItemInfo>
                  <h3>{item.name}</h3>
                  <p className="price">${item.price?.toFixed(2)}</p>
                </MenuItemInfo>
              </MenuItem>
            ))}
            {filteredMenuItems.length === 0 && (
              <p style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '2rem' }}>
                No menu items found
              </p>
            )}
          </MenuGrid>
        </MenuSection>
        
        <OrderSection>
          <h2>Current Order</h2>
          
          <OrderList>
            {orderItems.length === 0 ? (
              <p style={{ textAlign: 'center', color: '#7f8c8d', padding: '1rem 0' }}>
                No items added yet
              </p>
            ) : (
              orderItems.map(item => (
                <OrderItem key={item.id}>
                  <ItemInfo>
                    <h4>{item.name}</h4>
                  <p>{formatINR(item.price || 0)}</p>
                  </ItemInfo>
                  <QuantityControl>
                    <button onClick={() => handleUpdateQuantity(item.id, -1)}>
                      <FaMinus size={12} />
                    </button>
                    <span>{item.quantity}</span>
                    <button onClick={() => handleUpdateQuantity(item.id, 1)}>
                      <FaPlus size={12} />
                    </button>
                  </QuantityControl>
                  <div>{formatINR((item.price || 0) * item.quantity)}</div>
                </OrderItem>
              ))
            )}
          </OrderList>
          
          <Summary>
            <div>
              <span>Subtotal</span>
              <span>{formatINR(subtotal)}</span>
            </div>
            <div>
              <span>Tax ({(TAX_RATE * 100).toFixed(0)}%)</span>
              <span>{formatINR(tax)}</span>
            </div>
            <div>
              <span>Total</span>
              <span>{formatINR(total)}</span>
            </div>
          </Summary>
          
          <div style={{ marginTop: '2rem' }}>
            <h3>Customer Information</h3>
            <FormGroup>
              <label htmlFor="name">Name (Optional)</label>
              <input
                type="text"
                id="name"
                name="name"
                value={customerInfo.name}
                onChange={handleInputChange}
                placeholder="Walk-in Customer"
              />
            </FormGroup>
            
            <FormGroup>
              <label htmlFor="phone">Phone (Optional)</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={customerInfo.phone}
                onChange={handleInputChange}
                placeholder="(123) 456-7890"
              />
            </FormGroup>
            
            <FormGroup>
              <label htmlFor="notes">Order Notes (Optional)</label>
              <textarea
                id="notes"
                name="notes"
                value={customerInfo.notes}
                onChange={handleInputChange}
                placeholder="Special instructions, allergies, etc."
              />
            </FormGroup>
          </div>
          
          <SaveButton 
            onClick={handleSaveOrder}
            disabled={orderItems.length === 0}
          >
            <FaSave /> Save Order
          </SaveButton>
        </OrderSection>
      </OrderGrid>
    </Container>
  );
}

export default CreateOrder;