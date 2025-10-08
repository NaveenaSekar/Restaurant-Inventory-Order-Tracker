import React, { useState, useEffect } from 'react';
import { useResellerAuth } from '../contexts/ResellerAuthContext';
import { toast } from 'react-toastify';
import { 
  FaPlus, 
  FaEdit, 
  FaTrash, 
  FaImage, 
  FaDollarSign, 
  FaTag, 
  FaBox, 
  FaSignOutAlt,
  FaEye,
  FaEyeSlash,
  FaToggleOn,
  FaToggleOff
} from 'react-icons/fa';
import styled from 'styled-components';

const DashboardContainer = styled.div`
  min-height: calc(100vh - 80px);
  padding: 2rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
`;

const DashboardCard = styled.div`
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  border-radius: 20px;
  padding: 2rem;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
  margin-bottom: 2rem;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  flex-wrap: wrap;
  gap: 1rem;
`;

const Title = styled.h1`
  color: #333;
  font-size: 2rem;
  font-weight: bold;
  margin: 0;
`;

const Button = styled.button`
  background: ${props => props.primary ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : 'transparent'};
  color: ${props => props.primary ? 'white' : '#667eea'};
  border: 2px solid #667eea;
  padding: 0.75rem 1.5rem;
  border-radius: 10px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 0.5rem;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 20px rgba(102, 126, 234, 0.3);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    transform: none;
  }
`;

const ProductForm = styled.form`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
  margin-bottom: 2rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const InputGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const Label = styled.label`
  font-weight: 600;
  color: #333;
  font-size: 0.9rem;
`;

const Input = styled.input`
  padding: 0.75rem;
  border: 2px solid #e1e5e9;
  border-radius: 8px;
  font-size: 1rem;
  transition: all 0.3s ease;

  &:focus {
    outline: none;
    border-color: #667eea;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
  }
`;

const TextArea = styled.textarea`
  padding: 0.75rem;
  border: 2px solid #e1e5e9;
  border-radius: 8px;
  font-size: 1rem;
  transition: all 0.3s ease;
  min-height: 100px;
  resize: vertical;

  &:focus {
    outline: none;
    border-color: #667eea;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
  }
`;

const Select = styled.select`
  padding: 0.75rem;
  border: 2px solid #e1e5e9;
  border-radius: 8px;
  font-size: 1rem;
  transition: all 0.3s ease;
  background: white;

  &:focus {
    outline: none;
    border-color: #667eea;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
  }
`;

const FileInput = styled.input`
  padding: 0.75rem;
  border: 2px solid #e1e5e9;
  border-radius: 8px;
  font-size: 1rem;
  transition: all 0.3s ease;

  &:focus {
    outline: none;
    border-color: #667eea;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
  }
`;

const ImagePreview = styled.div`
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
  margin-top: 0.5rem;
`;

const ImagePreviewItem = styled.div`
  position: relative;
  width: 80px;
  height: 80px;
  border-radius: 8px;
  overflow: hidden;
  border: 2px solid #e1e5e9;
`;

const ImagePreviewImg = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

const RemoveImageButton = styled.button`
  position: absolute;
  top: -5px;
  right: -5px;
  background: #ff4757;
  color: white;
  border: none;
  border-radius: 50%;
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-size: 0.8rem;
`;

const ProductsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.5rem;
  margin-top: 2rem;
`;

const ProductCard = styled.div`
  background: white;
  border-radius: 12px;
  padding: 1.5rem;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
  }
`;

const ProductImage = styled.img`
  width: 100%;
  height: 200px;
  object-fit: cover;
  border-radius: 8px;
  margin-bottom: 1rem;
`;

const ProductName = styled.h3`
  color: #333;
  font-size: 1.2rem;
  font-weight: bold;
  margin: 0 0 0.5rem 0;
`;

const ProductDescription = styled.p`
  color: #666;
  font-size: 0.9rem;
  margin: 0 0 1rem 0;
  line-height: 1.4;
`;

const ProductPrice = styled.div`
  color: #667eea;
  font-size: 1.1rem;
  font-weight: bold;
  margin-bottom: 1rem;
`;

const ProductActions = styled.div`
  display: flex;
  gap: 0.5rem;
  justify-content: flex-end;
`;

const ActionButton = styled.button`
  background: ${props => props.danger ? '#ff4757' : '#667eea'};
  color: white;
  border: none;
  padding: 0.5rem;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover {
    background: ${props => props.danger ? '#ff3742' : '#5a6fd8'};
    transform: translateY(-2px);
  }
`;

const ErrorMessage = styled.div`
  color: #ff4757;
  background: rgba(255, 71, 87, 0.1);
  padding: 0.75rem;
  border-radius: 8px;
  font-size: 0.9rem;
  margin-bottom: 1rem;
`;

const LoadingSpinner = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 2rem;
  color: #667eea;
  font-size: 1.1rem;
`;

const ResellerDashboard = () => {
  const { currentReseller, resellerLogout, addProduct, getResellerProducts, updateProduct, deleteProduct } = useResellerAuth();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    category: '',
    stock: ''
  });
  const [images, setImages] = useState([]);
  const [error, setError] = useState('');

  const categories = [
    'Jewelry',
    'Home Decor',
    'Art & Crafts',
    'Clothing',
    'Accessories',
    'Electronics',
    'Books',
    'Other'
  ];

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      setLoading(true);
      const productsData = await getResellerProducts();
      setProducts(productsData);
    } catch (error) {
      console.error('Error loading products:', error);
      toast.error('Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    setImages(prev => [...prev, ...files]);
  };

  const removeImage = (index) => {
    setImages(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.description || !formData.price || !formData.category) {
      setError('Please fill in all required fields');
      return;
    }

    try {
      setError('');
      setLoading(true);
      
      const productData = {
        ...formData,
        price: parseFloat(formData.price),
        stock: parseInt(formData.stock) || 0
      };

      if (editingProduct) {
        await updateProduct(editingProduct._id, productData, images);
        toast.success('Product updated successfully!');
      } else {
        await addProduct(productData, images);
        toast.success('Product added successfully!');
      }

      setFormData({ name: '', description: '', price: '', category: '', stock: '' });
      setImages([]);
      setEditingProduct(null);
      setShowForm(false);
      loadProducts();
    } catch (error) {
      console.error('Error saving product:', error);
      const errorMessage = error.response?.data?.error || error.message || 'Failed to save product';
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      description: product.description,
      price: product.price.toString(),
      category: product.category,
      stock: product.stock.toString()
    });
    setImages([]);
    setShowForm(true);
  };

  const handleDelete = async (productId) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await deleteProduct(productId);
        toast.success('Product deleted successfully!');
        loadProducts();
      } catch (error) {
        console.error('Error deleting product:', error);
        toast.error('Failed to delete product');
      }
    }
  };

  const handleToggleStatus = async (productId, currentStatus) => {
    try {
      const token = localStorage.getItem('resellerToken');
      const response = await fetch(`http://localhost:4000/api/reseller/products/${productId}/toggle-status`, {
        method: 'PATCH',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      if (response.ok) {
        const data = await response.json();
        toast.success(data.message);
        loadProducts(); // Reload products to update the UI
      } else {
        const error = await response.json();
        toast.error(error.error || 'Failed to toggle product status');
      }
    } catch (error) {
      console.error('Error toggling product status:', error);
      toast.error('Failed to toggle product status');
    }
  };

  const handleLogout = async () => {
    try {
      await resellerLogout();
      toast.success('Logged out successfully!');
      window.location.href = '/';
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  if (!currentReseller) {
    return (
      <DashboardContainer>
        <DashboardCard>
          <div style={{ textAlign: 'center', padding: '2rem' }}>
            <h2>Please log in to access your dashboard</h2>
          </div>
        </DashboardCard>
      </DashboardContainer>
    );
  }

  return (
    <DashboardContainer>
      <DashboardCard>
        <Header>
          <div>
            <Title>Reseller Dashboard</Title>
            <p style={{ color: '#666', margin: '0.5rem 0 0 0' }}>
              Welcome back, {currentReseller.fullName}!
            </p>
          </div>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <Button onClick={() => setShowForm(!showForm)}>
              <FaPlus />
              {showForm ? 'Cancel' : 'Add Product'}
            </Button>
            <Button onClick={handleLogout}>
              <FaSignOutAlt />
              Logout
            </Button>
          </div>
        </Header>

        {showForm && (
          <div>
            <h3 style={{ marginBottom: '1rem', color: '#333' }}>
              {editingProduct ? 'Edit Product' : 'Add New Product'}
            </h3>
            
            {error && <ErrorMessage>{error}</ErrorMessage>}

            <ProductForm onSubmit={handleSubmit}>
              <InputGroup>
                <Label>Product Name *</Label>
                <Input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter product name"
                  required
                />
              </InputGroup>

              <InputGroup>
                <Label>Category *</Label>
                <Select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select category</option>
                  {categories.map(category => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </Select>
              </InputGroup>

              <InputGroup>
                <Label>Price *</Label>
                <Input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  placeholder="0.00"
                  step="0.01"
                  min="0"
                  required
                />
              </InputGroup>

              <InputGroup>
                <Label>Stock Quantity</Label>
                <Input
                  type="number"
                  name="stock"
                  value={formData.stock}
                  onChange={handleChange}
                  placeholder="0"
                  min="0"
                />
              </InputGroup>

              <InputGroup style={{ gridColumn: '1 / -1' }}>
                <Label>Description *</Label>
                <TextArea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Enter product description"
                  required
                />
              </InputGroup>

              <InputGroup style={{ gridColumn: '1 / -1' }}>
                <Label>Product Images</Label>
                <FileInput
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleImageChange}
                />
                {images.length > 0 && (
                  <ImagePreview>
                    {images.map((image, index) => (
                      <ImagePreviewItem key={index}>
                        <ImagePreviewImg
                          src={URL.createObjectURL(image)}
                          alt={`Preview ${index + 1}`}
                        />
                        <RemoveImageButton onClick={() => removeImage(index)}>
                          ×
                        </RemoveImageButton>
                      </ImagePreviewItem>
                    ))}
                  </ImagePreview>
                )}
              </InputGroup>

              <div style={{ gridColumn: '1 / -1', display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
                <Button type="button" onClick={() => {
                  setShowForm(false);
                  setEditingProduct(null);
                  setFormData({ name: '', description: '', price: '', category: '', stock: '' });
                  setImages([]);
                  setError('');
                }}>
                  Cancel
                </Button>
                <Button type="submit" primary disabled={loading}>
                  {loading ? 'Saving...' : (editingProduct ? 'Update Product' : 'Add Product')}
                </Button>
              </div>
            </ProductForm>
          </div>
        )}

        <div>
          <h3 style={{ marginBottom: '1rem', color: '#333' }}>Your Products</h3>
          
          {loading ? (
            <LoadingSpinner>Loading products...</LoadingSpinner>
          ) : products.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '2rem', color: '#666' }}>
              <FaBox style={{ fontSize: '3rem', marginBottom: '1rem', opacity: 0.5 }} />
              <p>No products yet. Add your first product to get started!</p>
            </div>
          ) : (
            <ProductsGrid>
              {products.map((product) => (
                <ProductCard key={product._id}>
                  <ProductImage
                    src={product.images && product.images.length > 0 
                      ? `http://localhost:4000${product.images[0]}` 
                      : '/Flower Wall Hanger.jpeg'
                    }
                    alt={product.name}
                    onError={(e) => {
                      console.log('Image failed to load:', e.currentTarget.src);
                      if (e.currentTarget.src !== '/Flower Wall Hanger.jpeg') {
                        e.currentTarget.src = '/Flower Wall Hanger.jpeg';
                      }
                    }}
                    onLoad={() => {
                      console.log('Image loaded successfully:', product.images && product.images[0]);
                    }}
                  />
                  <ProductName>{product.name}</ProductName>
                  <ProductDescription>{product.description}</ProductDescription>
                  <ProductPrice>${product.price.toFixed(2)}</ProductPrice>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                    <span style={{ 
                      color: product.stock > 0 ? '#2ed573' : '#ff4757', 
                      fontSize: '0.9rem',
                      fontWeight: 'bold'
                    }}>
                      Stock: {product.stock > 0 ? `${product.stock} available` : 'Out of Stock'}
                    </span>
                    <span style={{ 
                      color: product.isActive ? '#2ed573' : '#ff4757', 
                      fontSize: '0.9rem',
                      fontWeight: 'bold'
                    }}>
                      {product.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </div>
                  <ProductActions>
                    <ActionButton 
                      onClick={() => handleToggleStatus(product._id, product.isActive)}
                      style={{ 
                        background: product.isActive ? '#28a745' : '#ffc107',
                        color: product.isActive ? 'white' : 'black'
                      }}
                      title={product.isActive ? 'Deactivate Product' : 'Activate Product'}
                    >
                      {product.isActive ? <FaToggleOn /> : <FaToggleOff />}
                    </ActionButton>
                    <ActionButton onClick={() => handleEdit(product)}>
                      <FaEdit />
                    </ActionButton>
                    <ActionButton danger onClick={() => handleDelete(product._id)}>
                      <FaTrash />
                    </ActionButton>
                  </ProductActions>
                </ProductCard>
              ))}
            </ProductsGrid>
          )}
        </div>
      </DashboardCard>
    </DashboardContainer>
  );
};

export default ResellerDashboard;
