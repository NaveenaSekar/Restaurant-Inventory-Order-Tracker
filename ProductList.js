import React, { useState, useEffect, useCallback } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { FaSearch, FaFilter, FaSync } from 'react-icons/fa';
import styled from 'styled-components';
import { useCart } from '../contexts/CartContext';
import { useFavorites } from '../contexts/FavoritesContext';
import ProductCard from './ProductCard';
import { productService } from '../services/productService';
import { toast } from 'react-toastify';

const ProductListContainer = styled.div`
  padding: 1rem 1.25rem 1.5rem;
  max-width: 1400px;
  margin: 0 auto;
`;

const Header = styled.div`
  background: linear-gradient(180deg, #e0e9ff 0%, #edf3ff 100%);
  border-radius: 20px;
  padding: 2rem;
  margin-bottom: 2rem;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
`;

const Title = styled.h1`
  color: #333;
  font-size: 2.5rem;
  margin-bottom: 1rem;
  font-weight: bold;
`;

const Subtitle = styled.p`
  color: #666;
  font-size: 1.1rem;
`;

const FilterSection = styled.div`
  background: #ffeae0;
  border-radius: 20px;
  padding: 2rem;
  margin-bottom: 2rem;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
`;

const FilterRow = styled.div`
  display: flex;
  gap: 1rem;
  align-items: center;
  flex-wrap: wrap;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: stretch;
  }
`;

const SearchInput = styled.div`
  position: relative;
  flex: 1;
  min-width: 300px;
`;

const Input = styled.input`
  width: 100%;
  padding: 1rem 1rem 1rem 3rem;
  border: 2px solid #e1e5e9;
  border-radius: 10px;
  font-size: 1rem;
  transition: all 0.3s ease;

  &:focus {
    outline: none;
    border-color: #667eea;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
  }
`;

const SearchIcon = styled.div`
  position: absolute;
  left: 1rem;
  top: 50%;
  transform: translateY(-50%);
  color: #999;
`;

const Select = styled.select`
  padding: 1rem;
  border: 2px solid #e1e5e9;
  border-radius: 10px;
  font-size: 1rem;
  background: white;
  cursor: pointer;
  transition: all 0.3s ease;

  &:focus {
    outline: none;
    border-color: #667eea;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
  }
`;

const Button = styled.button`
  background: #667eea;
  color: white;
  border: none;
  padding: 1rem 1.5rem;
  border-radius: 10px;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 0.5rem;

  &:hover {
    background: #5a6fd8;
    transform: translateY(-2px);
  }
`;

const ProductsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1.25rem;

  @media (max-width: 1280px) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  @media (max-width: 960px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`;

// Product card UI moved into separate ProductCard component

// Product subcomponents moved into ProductCard

// Removed text-based buttons in favor of a single icon button

const ResultsInfo = styled.div`
  background: #e7fff0;
  border-radius: 15px;
  padding: 1rem 2rem;
  margin-bottom: 2rem;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
  display: flex;
  justify-content: space-between;
  align-items: center;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 1rem;
    text-align: center;
  }
`;

const ProductList = () => {
  const params = useParams();
  const navigate = useNavigate();
  const initialCategory = params.category || '';
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState(initialCategory);
  const [priceFilter, setPriceFilter] = useState('');
  const [loading, setLoading] = useState(true);
  const { addItem } = useCart();
  const { toggleFavorite, has } = useFavorites();

  // Mock products data for demonstration
  const mockProducts = [
    {
      id: 1,
      name: "Handmade Ceramic Vase",
      price: 3799,
      category: "Ceramics",
      rating: 4.8,
      description: "Beautiful handcrafted ceramic vase with unique patterns. Perfect for home decoration.",
      image: "/Handmade Ceramic wash.jpeg",
      reseller: "Artisan Crafts Co.",
      stock: 5,
      isActive: true,
      isFromAPI: true // Simulating live product
    },
    {
      id: 2,
      name: "Crochet Blanket",
      price: 7499,
      category: "Textiles",
      rating: 4.9,
      description: "Cozy crochet blanket made with premium yarn. Warm and comfortable for any room.",
      image: "/Crochet Blanket.jpg",
      reseller: "Cozy Creations",
      stock: 0, // Out of stock
      isActive: true,
      isFromAPI: true // Simulating live product
    },
    {
      id: 3,
      name: "Wooden Jewelry Box",
      price: 5599,
      category: "Woodwork",
      rating: 4.7,
      description: "Elegant wooden jewelry box with intricate carvings. Perfect for storing precious items.",
      image: "/Wooden Jewelry Box.jpg",
      reseller: "Master Woodworks",
      stock: 3,
      isActive: true,
      isFromAPI: false // Demo product
    },
    {
      id: 4,
      name: "Hand-painted Canvas",
      price: 9999,
      category: "Art",
      rating: 4.9,
      description: "Original hand-painted canvas artwork. Each piece is unique and tells a story.",
      image: "/Hand Painted Canvas.jpeg",
      reseller: "Artistic Expressions",
      stock: 0, // Out of stock
      isActive: true,
      isFromAPI: true // Simulating live product
    },
    {
      id: 5,
      name: "Macrame Wall Hanging",
      price: 4499,
      category: "Textiles",
      rating: 4.6,
      description: "Beautiful macrame wall hanging with natural fibers. Adds texture to any wall.",
      image: "/Macrame Wall Hanging.jpg",
      reseller: "Fiber Arts Studio",
      stock: 8,
      isActive: true,
      isFromAPI: false // Demo product
    },
    {
      id: 6,
      name: "Soapstone Carving",
      price: 6299,
      category: "Sculpture",
      rating: 4.8,
      description: "Hand-carved soapstone sculpture. Smooth finish and natural beauty.",
      image: "/Soapstone carving.jpg",
      reseller: "Stone Crafters",
      stock: 2,
      isActive: true,
      isFromAPI: true // Simulating live product
    },
    {
      id: 7,
      name: "Handmade Candles",
      price: 1299,
      category: "Home Decor",
      rating: 4.5,
      description: "Aromatherapy candles made with natural soy wax and essential oils.",
      image: "/Handmade candles.jpeg",
      reseller: "Scented Creations",
      stock: 12,
      isActive: true,
      isFromAPI: false // Demo product
    },
    {
      id: 8,
      name: "Leather Wallet",
      price: 7999,
      category: "Accessories",
      rating: 4.7,
      description: "Handcrafted leather wallet with premium materials. Durable and stylish.",
      image: "/Leather Wallet.jpeg",
      reseller: "Leather Masters",
      stock: 6,
      isActive: true,
      isFromAPI: true // Simulating live product
    }
  ];

  // Load products from API and combine with mock products
  const loadProducts = async () => {
    try {
      setLoading(true);
      
      // Load reseller products from API
      let apiProducts = [];
      try {
        const response = await productService.getAllProducts({
          category: categoryFilter || undefined,
          limit: 100
        });
        
        // Transform API data to match component expectations
        apiProducts = response.products.map(product => {
          console.log('Processing API product:', {
            name: product.name,
            images: product.images,
            hasImages: product.images && product.images.length > 0,
            stock: product.stock,
            isActive: product.isActive
          });
          
          return {
            id: product._id,
            name: product.name,
            price: product.price,
            category: product.category,
            rating: 4.5, // Default rating since it's not in the API yet
            description: product.description,
            image: product.images && product.images.length > 0 
              ? `http://localhost:4000${product.images[0]}` 
              : '/Flower Wall Hanger.jpeg',
            reseller: product.resellerId?.companyName || 'Unknown Artisan',
            stock: product.stock || 0,
            isActive: product.isActive !== undefined ? product.isActive : true,
            isFromAPI: true
          };
        });
      } catch (apiError) {
        console.warn('API products not available, using mock products only:', apiError);
        // Continue with mock products only if API fails
      }
      
      // Combine mock products with API products
      const allProducts = [...mockProducts, ...apiProducts];
      
      setProducts(allProducts);
      setFilteredProducts(allProducts);
    } catch (error) {
      console.error('Error loading products:', error);
      toast.error('Failed to load products. Please try again.');
      // Fallback to mock products only
      setProducts(mockProducts);
      setFilteredProducts(mockProducts);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  useEffect(() => {
    if (initialCategory) setCategoryFilter(initialCategory);
  }, [initialCategory]);

  useEffect(() => {
    filterProducts();
  }, [products, searchTerm, categoryFilter, priceFilter]);

  // Reload products when category filter changes
  useEffect(() => {
    if (categoryFilter !== initialCategory) {
      loadProducts();
    }
  }, [categoryFilter]);

  const filterProducts = useCallback(() => {
    let filtered = products;

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by category
    if (categoryFilter) {
      filtered = filtered.filter(product => product.category === categoryFilter);
    }

    // Filter by price (INR)
    if (priceFilter) {
      switch (priceFilter) {
        case 'under-2000':
          filtered = filtered.filter(product => product.price < 2000);
          break;
        case '2000-5000':
          filtered = filtered.filter(product => product.price >= 2000 && product.price <= 5000);
          break;
        case 'over-5000':
          filtered = filtered.filter(product => product.price > 5000);
          break;
        default:
          break;
      }
    }

    setFilteredProducts(filtered);
  }, [products, searchTerm, categoryFilter, priceFilter]);

  const categories = [...new Set(products.map(product => product.category))].sort();
  const formatINR = (value) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(value);
  // star rendering handled in ProductCard

  // favorites handled by context

  const clearFilters = () => {
    setSearchTerm('');
    setCategoryFilter('');
    setPriceFilter('');
  };

  if (loading) {
    return (
      <ProductListContainer>
        <div style={{ textAlign: 'center', padding: '4rem', color: '#666' }}>
          Loading products...
        </div>
      </ProductListContainer>
    );
  }

  return (
    <ProductListContainer>
      <Header>
        <Title>Handmade Crafts</Title>
        <Subtitle>
          Discover unique, handcrafted items from talented artisans
          {products.length > 0 && (
            <span style={{ display: 'block', marginTop: '0.5rem', fontSize: '0.9rem', color: '#888' }}>
              {products.length} products available • {products.filter(p => p.isFromAPI).length} live from resellers • {products.filter(p => p.stock === 0).length} out of stock
            </span>
          )}
        </Subtitle>
      </Header>

      <FilterSection>
        <FilterRow>
          <SearchInput>
            <SearchIcon>
              <FaSearch />
            </SearchIcon>
            <Input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </SearchInput>
          
          <Select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
          >
            <option value="">All Categories</option>
            {categories.map(category => (
              <option key={category} value={category}>{category}</option>
            ))}
          </Select>
          
          <Select
            value={priceFilter}
            onChange={(e) => setPriceFilter(e.target.value)}
          >
            <option value="">All Prices</option>
            <option value="under-2000">Under ₹2,000</option>
            <option value="2000-5000">₹2,000 - ₹5,000</option>
            <option value="over-5000">Over ₹5,000</option>
          </Select>
          
          <Button onClick={clearFilters}>
            <FaFilter />
            Clear Filters
          </Button>
          
          <Button onClick={loadProducts} disabled={loading}>
            <FaSync />
            {loading ? 'Loading...' : 'Refresh'}
          </Button>
        </FilterRow>
      </FilterSection>

      <ResultsInfo>
        <div>
          Showing {filteredProducts.length} of {products.length} products
        </div>
        <div>
          {searchTerm && `Search: "${searchTerm}"`}
          {categoryFilter && ` • Category: ${categoryFilter}`}
          {priceFilter && ` • Price: ${priceFilter.replace('-', ' - ')}`}
        </div>
      </ResultsInfo>

      <ProductsGrid>
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </ProductsGrid>

      {filteredProducts.length === 0 && (
        <div style={{ textAlign: 'center', padding: '4rem', color: '#666' }}>
          No products found matching your criteria.
        </div>
      )}
    </ProductListContainer>
  );
};

export default ProductList;
