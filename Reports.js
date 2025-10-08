import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { FaFileDownload, FaCalendarAlt } from 'react-icons/fa';
import { useOrders } from '../contexts/OrdersContext';
import { formatINR } from '../utils/currency';
import { useInventory } from '../contexts/InventoryContext';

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

const FilterBar = styled.div`
  display: flex;
  gap: 1rem;
  margin-bottom: 2rem;
  flex-wrap: wrap;
  
  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

const DateFilter = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  
  label {
    color: #7f8c8d;
  }
  
  input {
    padding: 0.5rem;
    border: 1px solid #ddd;
    border-radius: 4px;
    
    &:focus {
      outline: none;
      border-color: #3498db;
    }
  }
`;

const ExportButton = styled.button`
  display: flex;
  align-items: center;
  padding: 0.5rem 1rem;
  background: #3498db;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  margin-left: auto;
  
  svg {
    margin-right: 0.5rem;
  }
  
  &:hover {
    background: #2980b9;
  }
`;

const ReportGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin-bottom: 3rem;
`;

const MetricCard = styled.div`
  background: white;
  border-radius: 8px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  padding: 1.5rem;
  text-align: center;
  
  h3 {
    font-size: 1rem;
    color: #7f8c8d;
    margin-bottom: 1rem;
  }
  
  .value {
    font-size: 2.5rem;
    font-weight: bold;
    color: #2c3e50;
    margin-bottom: 0.5rem;
  }
  
  .change {
    font-size: 0.9rem;
    color: ${props => props.trend > 0 ? '#2ecc71' : props.trend < 0 ? '#e74c3c' : '#7f8c8d'};
  }
`;

const ReportSection = styled.div`
  background: white;
  border-radius: 8px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  padding: 1.5rem;
  margin-bottom: 2rem;
  
  h2 {
    font-size: 1.5rem;
    color: #2c3e50;
    margin-bottom: 1.5rem;
  }
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  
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
  
  tbody tr:hover {
    background-color: #f9f9f9;
  }
`;

const ProgressBar = styled.div`
  height: 8px;
  background: #ecf0f1;
  border-radius: 4px;
  overflow: hidden;
  margin-top: 0.5rem;
  
  div {
    height: 100%;
    background: ${props => props.color || '#3498db'};
    width: ${props => props.value}%;
  }
`;

function Reports() {
  const { orders } = useOrders();
  const { inventory } = useInventory();
  
  const [startDate, setStartDate] = useState(() => {
    const date = new Date();
    date.setMonth(date.getMonth() - 1);
    return date.toISOString().split('T')[0];
  });
  
  const [endDate, setEndDate] = useState(() => {
    return new Date().toISOString().split('T')[0];
  });
  
  const [filteredOrders, setFilteredOrders] = useState([]);
  const [metrics, setMetrics] = useState({
    totalSales: 0,
    totalOrders: 0,
    averageOrder: 0,
    topItems: [],
    lowStockItems: []
  });
  
  useEffect(() => {
    // Filter orders by date range
    const filtered = orders.filter(order => {
      const orderDate = new Date(order.createdAt);
      const start = new Date(startDate);
      const end = new Date(endDate);
      end.setHours(23, 59, 59, 999); // Include the entire end day
      
      return orderDate >= start && orderDate <= end && order.status !== 'cancelled';
    });
    
    setFilteredOrders(filtered);
    
    // Calculate metrics
    const totalSales = filtered.reduce((sum, order) => sum + (order.total || 0), 0);
    const totalOrders = filtered.length;
    const averageOrder = totalOrders > 0 ? totalSales / totalOrders : 0;
    
    // Calculate top selling items
    const itemCounts = {};
    filtered.forEach(order => {
      order.items?.forEach(item => {
        if (itemCounts[item.name]) {
          itemCounts[item.name].quantity += item.quantity;
          itemCounts[item.name].revenue += item.price * item.quantity;
        } else {
          itemCounts[item.name] = {
            name: item.name,
            quantity: item.quantity,
            revenue: item.price * item.quantity
          };
        }
      });
    });
    
    const topItems = Object.values(itemCounts)
      .sort((a, b) => b.revenue - a.revenue)
      .slice(0, 5);
    
    // Find low stock items
    const lowStockItems = inventory
      .filter(item => item.quantity < (item.reorderLevel || 10))
      .sort((a, b) => a.quantity - b.quantity)
      .slice(0, 5);
    
    setMetrics({
      totalSales,
      totalOrders,
      averageOrder,
      topItems,
      lowStockItems
    });
    
  }, [orders, inventory, startDate, endDate]);
  
  const handleExport = () => {
    // Create CSV content
    const headers = ['Date', 'Order ID', 'Guest', 'Items', 'Total'];
    
    const csvContent = [
      headers.join(','),
      ...filteredOrders.map(order => {
        const date = new Date(order.createdAt).toLocaleDateString();
        const orderId = order.orderNumber || order.id;
        const customer = order.customer?.name || 'Walk-in Guest';
        const items = order.items?.length || 0;
        const total = order.total?.toFixed(2) || '0.00';
        
        return [date, orderId, customer, items, total].join(',');
      })
    ].join('\n');
    
    // Create and download the file
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `sales_report_${startDate}_to_${endDate}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  
  return (
    <Container>
      <Header>
        <h1>Reports & Analytics</h1>
      </Header>
      
      <FilterBar>
        <DateFilter>
          <FaCalendarAlt />
          <label htmlFor="startDate">From:</label>
          <input
            type="date"
            id="startDate"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
          />
        </DateFilter>
        
        <DateFilter>
          <FaCalendarAlt />
          <label htmlFor="endDate">To:</label>
          <input
            type="date"
            id="endDate"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
          />
        </DateFilter>
        
        <ExportButton onClick={handleExport}>
          <FaFileDownload /> Export Report
        </ExportButton>
      </FilterBar>
      
      <ReportGrid>
        <MetricCard>
          <h3>Total Sales</h3>
          <div className="value">{formatINR(metrics.totalSales)}</div>
        </MetricCard>
        
        <MetricCard>
          <h3>Total Orders</h3>
          <div className="value">{metrics.totalOrders}</div>
        </MetricCard>
        
        <MetricCard>
          <h3>Average Order Value</h3>
          <div className="value">{formatINR(metrics.averageOrder)}</div>
        </MetricCard>
      </ReportGrid>
      
      <ReportSection>
        <h2>Top Selling Items</h2>
        <Table>
          <thead>
            <tr>
              <th>Item</th>
              <th>Quantity Sold</th>
              <th>Revenue</th>
              <th>Performance</th>
            </tr>
          </thead>
          <tbody>
            {metrics.topItems.length > 0 ? (
              metrics.topItems.map((item, index) => {
                const maxRevenue = metrics.topItems[0].revenue;
                const percentage = (item.revenue / maxRevenue) * 100;
                
                return (
                  <tr key={index}>
                    <td>{item.name}</td>
                    <td>{item.quantity}</td>
                    <td>{formatINR(item.revenue)}</td>
                    <td>
                      <ProgressBar value={percentage}>
                        <div />
                      </ProgressBar>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan="4" style={{ textAlign: 'center' }}>No sales data available</td>
              </tr>
            )}
          </tbody>
        </Table>
      </ReportSection>
      
      <ReportSection>
        <h2>Low Stock Items</h2>
        <Table>
          <thead>
            <tr>
              <th>Item</th>
              <th>Current Stock</th>
              <th>Reorder Level</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {metrics.lowStockItems.length > 0 ? (
              metrics.lowStockItems.map((item, index) => {
                const reorderLevel = item.reorderLevel || 10;
                const percentage = Math.min((item.quantity / reorderLevel) * 100, 100);
                // Original color logic by percentage: red/orange/green
                const color = percentage < 30 ? '#e74c3c' : percentage < 70 ? '#f39c12' : '#2ecc71';
                
                return (
                  <tr key={index}>
                    <td>{item.name}</td>
                    <td>{item.quantity}</td>
                    <td>{reorderLevel}</td>
                    <td>
                      <ProgressBar value={percentage} color={color}>
                        <div />
                      </ProgressBar>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan="4" style={{ textAlign: 'center' }}>No low stock items</td>
              </tr>
            )}
          </tbody>
        </Table>
      </ReportSection>
    </Container>
  );
}

export default Reports;