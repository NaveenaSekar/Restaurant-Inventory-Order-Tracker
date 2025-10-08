import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { FaUtensils, FaClipboardList, FaBoxOpen, FaExclamationTriangle, FaChartLine } from 'react-icons/fa';
import { useInventory } from '../contexts/InventoryContext';
import { useOrders } from '../contexts/OrdersContext';
import { useAuth } from '../contexts/AuthContext';

const DashboardContainer = styled.div`
  padding: 2rem;
  max-width: 1200px;
  margin: 0 auto;
`;

const DashboardHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  
  h1 {
    font-size: 2rem;
    color: #2c3e50;
  }
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
`;

const StatCard = styled.div`
  background: white;
  border-radius: 8px;
  padding: 1.5rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
  
  .stat-header {
    display: flex;
    align-items: center;
    margin-bottom: 1rem;
    
    svg {
      font-size: 1.5rem;
      margin-right: 0.75rem;
      color: #3498db;
    }
    
    h3 {
      font-size: 1rem;
      color: #7f8c8d;
      margin: 0;
    }
  }
  
  .stat-value {
    font-size: 2rem;
    font-weight: bold;
    color: #2c3e50;
  }
  
  .stat-footer {
    margin-top: auto;
    font-size: 0.875rem;
    color: #7f8c8d;
  }
`;

const AlertCard = styled(StatCard)`
  .stat-header svg {
    color: #e74c3c;
  }
`;

const SectionTitle = styled.h2`
  font-size: 1.5rem;
  color: #2c3e50;
  margin: 2rem 0 1rem;
`;

const QuickActionsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 1rem;
  margin-bottom: 2rem;
`;

const ActionButton = styled(Link)`
  background: #3498db;
  color: white;
  border: none;
  border-radius: 8px;
  padding: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  text-decoration: none;
  font-weight: 500;
  transition: all 0.2s ease;
  
  svg {
    margin-right: 0.5rem;
  }
  
  &:hover {
    background: #2980b9;
    transform: translateY(-2px);
  }
`;

const RecentSection = styled.div`
  background: white;
  border-radius: 8px;
  padding: 1.5rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  margin-bottom: 2rem;
  
  h3 {
    margin-top: 0;
    color: #2c3e50;
    font-size: 1.25rem;
    margin-bottom: 1rem;
  }
`;

const ItemList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
`;

const ItemRow = styled.li`
  padding: 0.75rem 0;
  border-bottom: 1px solid #ecf0f1;
  display: flex;
  justify-content: space-between;
  align-items: center;
  
  &:last-child {
    border-bottom: none;
  }
  
  .item-name {
    font-weight: 500;
    color: #2c3e50;
  }
  
  .item-details {
    color: #7f8c8d;
    font-size: 0.875rem;
  }
  
  .item-status {
    font-size: 0.75rem;
    padding: 0.25rem 0.5rem;
    border-radius: 4px;
    font-weight: 500;
    
    &.pending {
      background: #f39c12;
      color: white;
    }
    
    &.completed {
      background: #2ecc71;
      color: white;
    }
    
    &.low {
      background: #e74c3c;
      color: white;
    }
  }
`;

const ViewAllLink = styled(Link)`
  display: block;
  text-align: center;
  color: #3498db;
  margin-top: 1rem;
  text-decoration: none;
  font-weight: 500;
  
  &:hover {
    text-decoration: underline;
  }
`;

function Dashboard() {
  const { inventory, loading: inventoryLoading, getLowStockItems } = useInventory();
  const { orders, loading: ordersLoading } = useOrders();
  const { currentUser } = useAuth();
  const [lowStockItems, setLowStockItems] = useState([]);
  const [recentOrders, setRecentOrders] = useState([]);
  
  useEffect(() => {
    if (!inventoryLoading && inventory.length > 0) {
      setLowStockItems(getLowStockItems());
    }
  }, [inventory, inventoryLoading, getLowStockItems]);
  
  useEffect(() => {
    if (!ordersLoading && orders.length > 0) {
      setRecentOrders(orders.slice(0, 5));
    }
  }, [orders, ordersLoading]);
  
  const formatDate = (date) => {
    if (!date) return '';
    const d = date.toDate ? date.toDate() : new Date(date);
    return d.toLocaleDateString();
  };
  
  return (
    <DashboardContainer>
      <DashboardHeader>
        <h1>Restaurant Dashboard</h1>
      </DashboardHeader>
      
      <StatsGrid>
        <StatCard>
          <div className="stat-header">
            <FaBoxOpen />
            <h3>Total Inventory Items</h3>
          </div>
          <div className="stat-value">{inventory.length}</div>
          <div className="stat-footer">Across all categories</div>
        </StatCard>
        
        <StatCard>
          <div className="stat-header">
            <FaClipboardList />
            <h3>Total Orders</h3>
          </div>
          <div className="stat-value">{orders.length}</div>
          <div className="stat-footer">All time</div>
        </StatCard>
        
        <AlertCard>
          <div className="stat-header">
            <FaExclamationTriangle />
            <h3>Low Stock Alerts</h3>
          </div>
          <div className="stat-value">{lowStockItems.length}</div>
          <div className="stat-footer">Items below minimum level</div>
        </AlertCard>
        
        <StatCard>
          <div className="stat-header">
            <FaChartLine />
            <h3>Today's Orders</h3>
          </div>
          <div className="stat-value">
            {orders.filter(order => {
              const today = new Date();
              const orderDate = order.createdAt?.toDate ? order.createdAt.toDate() : new Date(order.createdAt);
              return orderDate.toDateString() === today.toDateString();
            }).length}
          </div>
          <div className="stat-footer">Orders placed today</div>
        </StatCard>
      </StatsGrid>
      
      <SectionTitle>Quick Actions</SectionTitle>
      <QuickActionsGrid>
        <ActionButton to="/create-order">
          <FaClipboardList />
          New Order
        </ActionButton>
        <ActionButton to="/inventory">
          <FaBoxOpen />
          Manage Inventory
        </ActionButton>
        <ActionButton to="/menu-items">
          <FaUtensils />
          Menu Items
        </ActionButton>
        <ActionButton to="/reports">
          <FaChartLine />
          View Reports
        </ActionButton>
      </QuickActionsGrid>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
        <RecentSection>
          <h3>Recent Orders</h3>
          <ItemList>
            {recentOrders.length > 0 ? (
              recentOrders.map(order => (
                <ItemRow key={order.id}>
                  <div>
                    <div className="item-name">Order #{order.id.slice(0, 6)}</div>
                    <div className="item-details">{formatDate(order.createdAt)}</div>
                  </div>
                  <span className={`item-status ${order.status}`}>{order.status}</span>
                </ItemRow>
              ))
            ) : (
              <p>No recent orders found.</p>
            )}
          </ItemList>
          <ViewAllLink to="/orders">View All Orders</ViewAllLink>
        </RecentSection>
        
        <RecentSection>
          <h3>Low Stock Items</h3>
          <ItemList>
            {lowStockItems.length > 0 ? (
              lowStockItems.map(item => (
                <ItemRow key={item.id}>
                  <div>
                    <div className="item-name">{item.name}</div>
                    <div className="item-details">Current: {item.currentStock} / Min: {item.minStockLevel}</div>
                  </div>
                  <span className="item-status low">Low Stock</span>
                </ItemRow>
              ))
            ) : (
              <p>No low stock items found.</p>
            )}
          </ItemList>
          <ViewAllLink to="/inventory">View All Inventory</ViewAllLink>
        </RecentSection>
      </div>
    </DashboardContainer>
  );
}

export default Dashboard;