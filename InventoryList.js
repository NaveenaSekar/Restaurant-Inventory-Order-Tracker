import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { formatINR } from '../utils/currency';
import { Link } from 'react-router-dom';
import { FaPlus, FaSearch, FaFilter } from 'react-icons/fa';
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

const ActionBar = styled.div`
  display: flex;
  gap: 1rem;
`;

const Button = styled(Link)`
  display: flex;
  align-items: center;
  padding: 0.5rem 1rem;
  background: #3498db;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 1rem;
  cursor: pointer;
  text-decoration: none;
  
  svg {
    margin-right: 0.5rem;
  }
  
  &:hover {
    background: #2980b9;
  }
`;

const SearchBar = styled.div`
  display: flex;
  align-items: center;
  background: white;
  border: 1px solid #ddd;
  border-radius: 4px;
  padding: 0.5rem 1rem;
  width: 300px;
  
  svg {
    margin-right: 0.5rem;
    color: #7f8c8d;
  }
  
  input {
    border: none;
    outline: none;
    width: 100%;
    font-size: 1rem;
  }
`;

const FilterBar = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 1.5rem;
  background: #f8f9fa;
  padding: 1rem;
  border-radius: 4px;
`;

const FilterLabel = styled.div`
  display: flex;
  align-items: center;
  margin-right: 1rem;
  color: #7f8c8d;
  
  svg {
    margin-right: 0.5rem;
  }
`;

const FilterSelect = styled.select`
  padding: 0.5rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  margin-right: 1rem;
  outline: none;
  
  &:focus {
    border-color: #3498db;
  }
`;

const LowStockToggle = styled.label`
  display: flex;
  align-items: center;
  cursor: pointer;
  
  input {
    margin-right: 0.5rem;
  }
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.5rem;
`;

const Card = styled(Link)`
  background: white;
  border-radius: 8px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  transition: transform 0.2s;
  text-decoration: none;
  color: inherit;
  
  &:hover {
    transform: translateY(-5px);
  }
`;

const CardContent = styled.div`
  padding: 1.5rem;
`;

const ItemName = styled.h3`
  margin: 0 0 0.5rem;
  color: #2c3e50;
`;

const ItemCategory = styled.div`
  font-size: 0.875rem;
  color: #7f8c8d;
  margin-bottom: 1rem;
`;

const ItemDetails = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 0.5rem;
`;

const ItemDetail = styled.div`
  font-size: 0.875rem;
  
  span {
    font-weight: 500;
    color: #2c3e50;
  }
`;

const StockIndicator = styled.div`
  display: flex;
  align-items: center;
  margin-top: 1rem;
`;

const StockBar = styled.div`
  height: 8px;
  flex: 1;
  background: #ecf0f1;
  border-radius: 4px;
  overflow: hidden;
  margin-right: 0.5rem;
`;

const StockLevel = styled.div`
  height: 100%;
  width: ${props => props.level}%;
  background: ${props => {
    if (props.level < 20) return '#e74c3c';
    if (props.level < 50) return '#f39c12';
    return '#2ecc71';
  }};
  border-radius: 4px;
`;

const StockText = styled.div`
  font-size: 0.75rem;
  color: ${props => {
    if (props.level < 20) return '#e74c3c';
    if (props.level < 50) return '#f39c12';
    return '#2ecc71';
  }};
  font-weight: 500;
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 3rem;
  background: white;
  border-radius: 8px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  
  h3 {
    margin-bottom: 1rem;
    color: #2c3e50;
  }
  
  p {
    color: #7f8c8d;
    margin-bottom: 2rem;
  }
`;

function InventoryList() {
  const { inventory, loading, error, fetchInventory } = useInventory();
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [showLowStock, setShowLowStock] = useState(false);
  
  useEffect(() => {
    fetchInventory();
  }, []);
  
  const getUniqueCategories = () => {
    if (!inventory) return [];
    const categories = inventory.map(item => item.category);
    return ['all', ...new Set(categories)];
  };
  
  const getStockPercentage = (current, minLevel) => {
    if (!minLevel || minLevel <= 0) return 100;
    const percentage = (current / (minLevel * 2)) * 100; // show green when at least 2x min level
    return Math.max(0, Math.min(percentage, 100));
  };
  
  const filteredInventory = inventory?.filter(item => {
    // Search filter
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.description?.toLowerCase().includes(searchTerm.toLowerCase());
    
    // Category filter
    const matchesCategory = categoryFilter === 'all' || item.category === categoryFilter;
    
    // Low stock filter
    const matchesLowStock = !showLowStock || (item.currentStock <= item.minStockLevel);
    
    return matchesSearch && matchesCategory && matchesLowStock;
  });
  
  if (loading) {
    return <Container>Loading inventory...</Container>;
  }
  
  if (error) {
    return <Container>Error: {error}</Container>;
  }
  
  return (
    <Container>
      <Header>
        <h1>Inventory</h1>
        <ActionBar>
          <SearchBar>
            <FaSearch />
            <input 
              type="text" 
              placeholder="Search inventory..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </SearchBar>
          <Button to="/inventory/new">
            <FaPlus /> Add Item
          </Button>
        </ActionBar>
      </Header>
      
      <FilterBar>
        <FilterLabel>
          <FaFilter /> Filter:
        </FilterLabel>
        <FilterSelect 
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
        >
          {getUniqueCategories().map(category => (
            <option key={category} value={category}>
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </option>
          ))}
        </FilterSelect>
        
        <LowStockToggle>
          <input 
            type="checkbox" 
            checked={showLowStock}
            onChange={(e) => setShowLowStock(e.target.checked)}
          />
          Show Low Stock Only
        </LowStockToggle>
      </FilterBar>
      
      {filteredInventory && filteredInventory.length > 0 ? (
        <Grid>
          {filteredInventory.map(item => (
            <Card key={item._id || item.id} to={`/inventory/${item._id || item.id}`}>
              <CardContent>
                <ItemName>{item.name}</ItemName>
                <ItemCategory>{item.category}</ItemCategory>
                
                <ItemDetails>
                  <ItemDetail>
                    Price: <span>{formatINR(item.price || 0)}</span>
                  </ItemDetail>
                  <ItemDetail>
                    Unit: <span>{item.unit || 'each'}</span>
                  </ItemDetail>
                </ItemDetails>
                
                <ItemDetails>
                  <ItemDetail>
                    In Stock: <span>{item.currentStock || 0}</span>
                  </ItemDetail>
                  <ItemDetail>
                    Min Level: <span>{item.minStockLevel || 0}</span>
                  </ItemDetail>
                </ItemDetails>
                
                <StockIndicator>
                  <StockBar>
                    <StockLevel 
                      level={getStockPercentage(item.currentStock, item.minStockLevel)} 
                    />
                  </StockBar>
                  <StockText level={getStockPercentage(item.currentStock, item.minStockLevel)}>
                    {item.currentStock <= item.minStockLevel ? 'Low' : 'OK'}
                  </StockText>
                </StockIndicator>
              </CardContent>
            </Card>
          ))}
        </Grid>
      ) : (
        <EmptyState>
          <h3>No inventory items found</h3>
          <p>
            {searchTerm || categoryFilter !== 'all' || showLowStock
              ? 'Try adjusting your filters or search term'
              : 'Add your first inventory item to get started'}
          </p>
          <Button to="/inventory/new">
            <FaPlus /> Add Item
          </Button>
        </EmptyState>
      )}
    </Container>
  );
}

export default InventoryList;