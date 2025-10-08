import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { FaPlus, FaSearch, FaFilter } from 'react-icons/fa';
import { useOrders } from '../contexts/OrdersContext';
import { useNavigate } from 'react-router-dom';
import { formatINR } from '../utils/currency';
import { sampleMenu } from '../data/sampleMenu';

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
  position: relative;
  
  &:hover {
    transform: translateY(-5px);
  }
`;

const CardImage = styled.div`
  height: 180px;
  background-color: #f5f5f5;
  background-image: ${props => props.image ? `url(${props.image})` : 'none'};
  background-size: cover;
  background-position: center;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #7f8c8d;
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

const ItemPrice = styled.div`
  font-size: 1.25rem;
  font-weight: 500;
  color: #2c3e50;
`;

const ItemDescription = styled.p`
  font-size: 0.875rem;
  color: #7f8c8d;
  margin: 0.5rem 0;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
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

const OrderButton = styled.button`
  position: absolute;
  right: 12px;
  bottom: 12px;
  background: #2ecc71;
  color: #fff;
  border: none;
  border-radius: 4px;
  padding: 0.5rem 0.75rem;
  cursor: pointer;
`;

function MenuItems() {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const { createQuickOrderFromMenu } = useOrders();
  const navigate = useNavigate();

  const getUniqueCategories = () => {
    const categories = sampleMenu.map(item => item.category).filter(Boolean);
    return ['all', ...new Set(categories)];
  };

  const filteredMenuItems = sampleMenu.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.description?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || item.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });
  
  return (
    <Container>
      <Header>
        <h1>Menu Items</h1>
        <ActionBar>
          <SearchBar>
            <FaSearch />
            <input 
              type="text" 
              placeholder="Search menu items..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </SearchBar>
          <Button to="/menu-items/new">
            <FaPlus /> Add Menu Item
          </Button>
        </ActionBar>
      </Header>
      
      <FilterBar>
        <FilterLabel>
          <FaFilter /> Category:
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
      </FilterBar>
      
      {filteredMenuItems && filteredMenuItems.length > 0 ? (
        <Grid>
          {filteredMenuItems.map(item => (
            <Card key={item._id || item.id} to={`/menu-items/${item._id || item.id}`}>
              <CardImage image={item.imageUrl}>
                {!item.imageUrl && 'No Image'}
              </CardImage>
              <CardContent>
                <ItemName>{item.name}</ItemName>
                <ItemCategory>{item.category}</ItemCategory>
                <ItemDescription>{item.description}</ItemDescription>
                <ItemPrice>{formatINR(item.price || 0)}</ItemPrice>
                <OrderButton type="button" onClick={(e) => { e.preventDefault(); navigate('/checkout', { state: { item } }); }}>
                  Order Now
                </OrderButton>
              </CardContent>
            </Card>
          ))}
        </Grid>
      ) : (
        <EmptyState>
          <h3>No menu items found</h3>
          <p>
            {searchTerm || categoryFilter !== 'all'
              ? 'Try adjusting your filters or search term'
              : 'Add your first menu item to get started'}
          </p>
          <Button to="/menu-items/new">
            <FaPlus /> Add Menu Item
          </Button>
        </EmptyState>
      )}
    </Container>
  );
}

export default MenuItems;