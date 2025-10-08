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

function InventoryDetail() {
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
    unit: '',
    currentStock: '',
    minStockLevel: '',
    maxStockLevel: '',
    supplier: '',
    location: ''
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
            unit: item.unit || '',
            currentStock: item.currentStock || '',
            minStockLevel: item.minStockLevel || '',
            maxStockLevel: item.maxStockLevel || '',
            supplier: item.supplier || '',
            location: item.location || ''
          });
        }
        setLoading(false);
      } catch (err) {
        console.error('Error fetching inventory item:', err);
        setError('Failed to load inventory item');
        setLoading(false);
      }
    };
    
    fetchItem();
  }, [id, getInventoryItem, isNewItem]);
  
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Convert numeric fields
    const numericData = {
      ...formData,
      price: parseFloat(formData.price) || 0,
      currentStock: parseInt(formData.currentStock) || 0,
      minStockLevel: parseInt(formData.minStockLevel) || 0,
      maxStockLevel: parseInt(formData.maxStockLevel) || 0
    };
    
    try {
      if (isNewItem) {
        await addInventoryItem(numericData);
      } else {
        await updateInventoryItem(id, numericData);
      }
      navigate('/inventory');
    } catch (err) {
      console.error('Error saving inventory item:', err);
      setError('Failed to save inventory item');
    }
  };
  
  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this inventory item?')) {
      try {
        await deleteInventoryItem(id);
        navigate('/inventory');
      } catch (err) {
        console.error('Error deleting inventory item:', err);
        setError('Failed to delete inventory item');
      }
    }
  };
  
  if (loading) {
    return <Container>Loading...</Container>;
  }
  
  return (
    <Container>
      <Header>
        <BackButton onClick={() => navigate('/inventory')}>
          <FaArrowLeft /> Back to Inventory
        </BackButton>
        <h1>{isNewItem ? 'Add New Item' : 'Edit Item'}</h1>
      </Header>
      
      {error && <div style={{ color: '#e74c3c', marginBottom: '1rem' }}>{error}</div>}
      
      <Form onSubmit={handleSubmit}>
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
            <input
              type="text"
              id="category"
              name="category"
              value={formData.category}
              onChange={handleInputChange}
              required
            />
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
        
        <FormRow>
          <FormGroup>
            <label htmlFor="unit">Unit</label>
            <input
              type="text"
              id="unit"
              name="unit"
              value={formData.unit}
              onChange={handleInputChange}
              placeholder="e.g., kg, liter, each"
            />
          </FormGroup>
          
          <FormGroup>
            <label htmlFor="supplier">Supplier</label>
            <input
              type="text"
              id="supplier"
              name="supplier"
              value={formData.supplier}
              onChange={handleInputChange}
            />
          </FormGroup>
        </FormRow>
        
        <FormRow>
          <FormGroup>
            <label htmlFor="currentStock">Current Stock</label>
            <input
              type="number"
              id="currentStock"
              name="currentStock"
              min="0"
              value={formData.currentStock}
              onChange={handleInputChange}
              required
            />
          </FormGroup>
          
          <FormGroup>
            <label htmlFor="location">Storage Location</label>
            <input
              type="text"
              id="location"
              name="location"
              value={formData.location}
              onChange={handleInputChange}
            />
          </FormGroup>
        </FormRow>
        
        <FormRow>
          <FormGroup>
            <label htmlFor="minStockLevel">Minimum Stock Level</label>
            <input
              type="number"
              id="minStockLevel"
              name="minStockLevel"
              min="0"
              value={formData.minStockLevel}
              onChange={handleInputChange}
            />
          </FormGroup>
          
          <FormGroup>
            <label htmlFor="maxStockLevel">Maximum Stock Level</label>
            <input
              type="number"
              id="maxStockLevel"
              name="maxStockLevel"
              min="0"
              value={formData.maxStockLevel}
              onChange={handleInputChange}
            />
          </FormGroup>
        </FormRow>
        
        <ButtonGroup>
          {!isNewItem && (
            <DeleteButton type="button" onClick={handleDelete}>
              <FaTrash /> Delete Item
            </DeleteButton>
          )}
          <SaveButton type="submit">
            <FaSave /> {isNewItem ? 'Add Item' : 'Save Changes'}
          </SaveButton>
        </ButtonGroup>
      </Form>
    </Container>
  );
}

export default InventoryDetail;