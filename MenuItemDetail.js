import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { FaSave, FaTrash, FaArrowLeft } from 'react-icons/fa';
import { useInventory } from '../contexts/InventoryContext';

const Container = styled.div`
  padding: 2rem;
  max-width: 800px;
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

const Form = styled.form`
  background: white;
  border-radius: 8px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  padding: 2rem;
`;

const FormGroup = styled.div`
  margin-bottom: 1.5rem;
  
  label {
    display: block;
    margin-bottom: 0.5rem;
    color: #7f8c8d;
  }
  
  input, textarea, select {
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
    min-height: 100px;
    resize: vertical;
  }
`;

const FormRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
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

const SaveButton = styled(Button)`
  background: #3498db;
  color: white;
  
  &:hover:not(:disabled) {
    background: #2980b9;
  }
`;

const DeleteButton = styled(Button)`
  background: #e74c3c;
  color: white;
  
  &:hover:not(:disabled) {
    background: #c0392b;
  }
`;

const ImagePreview = styled.div`
  width: 100%;
  height: 200px;
  background-color: #f5f5f5;
  background-image: ${props => props.image ? `url(${props.image})` : 'none'};
  background-size: cover;
  background-position: center;
  border-radius: 4px;
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #7f8c8d;
`;

function MenuItemDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getInventoryItem, updateInventoryItem, deleteInventoryItem, addInventoryItem } = useInventory();
  
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: '',
    price: '',
    imageUrl: '',
    ingredients: '',
    isMenuItem: true,
    isAvailable: true
  });
  
  const isNewItem = id === 'new';
  
  useEffect(() => {
    const fetchItem = async () => {
      if (isNewItem) {
        setLoading(false);
        return;
      }
      
      try {
        const item = await getInventoryItem(id);
        if (item) {
          setFormData({
            name: item.name || '',
            description: item.description || '',
            category: item.category || '',
            price: item.price || '',
            imageUrl: item.imageUrl || '',
            ingredients: item.ingredients || '',
            isMenuItem: item.isMenuItem !== false,
            isAvailable: item.isAvailable !== false
          });
        }
        setLoading(false);
      } catch (err) {
        console.error('Error fetching menu item:', err);
        setError('Failed to load menu item');
        setLoading(false);
      }
    };
    
    fetchItem();
  }, [id, getInventoryItem, isNewItem]);
  
  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Convert numeric fields
    const numericData = {
      ...formData,
      price: parseFloat(formData.price) || 0,
      isMenuItem: true
    };
    
    try {
      if (isNewItem) {
        await addInventoryItem(numericData);
      } else {
        await updateInventoryItem(id, numericData);
      }
      navigate('/menu-items');
    } catch (err) {
      console.error('Error saving menu item:', err);
      setError('Failed to save menu item');
    }
  };
  
  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this menu item?')) {
      try {
        await deleteInventoryItem(id);
        navigate('/menu-items');
      } catch (err) {
        console.error('Error deleting menu item:', err);
        setError('Failed to delete menu item');
      }
    }
  };
  
  if (loading) {
    return <Container>Loading...</Container>;
  }
  
  return (
    <Container>
      <Header>
        <BackButton onClick={() => navigate('/menu-items')}>
          <FaArrowLeft /> Back to Menu Items
        </BackButton>
        <h1>{isNewItem ? 'Add New Menu Item' : 'Edit Menu Item'}</h1>
      </Header>
      
      {error && <div style={{ color: '#e74c3c', marginBottom: '1rem' }}>{error}</div>}
      
      <Form onSubmit={handleSubmit}>
        <ImagePreview image={formData.imageUrl}>
          {!formData.imageUrl && 'No Image Preview'}
        </ImagePreview>
        
        <FormGroup>
          <label htmlFor="imageUrl">Image URL</label>
          <input
            type="text"
            id="imageUrl"
            name="imageUrl"
            value={formData.imageUrl}
            onChange={handleInputChange}
            placeholder="https://example.com/image.jpg"
          />
        </FormGroup>
        
        <FormGroup>
          <label htmlFor="name">Item Name</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            required
          />
        </FormGroup>
        
        <FormGroup>
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleInputChange}
          />
        </FormGroup>
        
        <FormRow>
          <FormGroup>
            <label htmlFor="category">Category</label>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleInputChange}
              required
            >
              <option value="">Select Category</option>
              <option value="appetizer">Appetizer</option>
              <option value="main">Main Course</option>
              <option value="dessert">Dessert</option>
              <option value="beverage">Beverage</option>
              <option value="side">Side Dish</option>
            </select>
          </FormGroup>
          
          <FormGroup>
            <label htmlFor="price">Price ($)</label>
            <input
              type="number"
              id="price"
              name="price"
              step="0.01"
              min="0"
              value={formData.price}
              onChange={handleInputChange}
              required
            />
          </FormGroup>
        </FormRow>
        
        <FormGroup>
          <label htmlFor="ingredients">Ingredients</label>
          <textarea
            id="ingredients"
            name="ingredients"
            value={formData.ingredients}
            onChange={handleInputChange}
            placeholder="List ingredients separated by commas"
          />
        </FormGroup>
        
        <FormGroup>
          <label>
            <input
              type="checkbox"
              name="isAvailable"
              checked={formData.isAvailable}
              onChange={handleInputChange}
            />
            {' '}Available on Menu
          </label>
        </FormGroup>
        
        <ButtonGroup>
          {!isNewItem && (
            <DeleteButton type="button" onClick={handleDelete}>
              <FaTrash /> Delete Item
            </DeleteButton>
          )}
          <SaveButton type="submit">
            <FaSave /> {isNewItem ? 'Add Menu Item' : 'Save Changes'}
          </SaveButton>
        </ButtonGroup>
      </Form>
    </Container>
  );
}

export default MenuItemDetail;