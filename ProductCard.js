import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { FaHeart, FaShoppingCart, FaStar, FaStarHalfAlt, FaRegStar } from 'react-icons/fa';
import { useCart } from '../contexts/CartContext';
import { useFavorites } from '../contexts/FavoritesContext';
import { useAuth } from '../contexts/AuthContext';
import { toast } from 'react-toastify';

const Card = styled(Link)`
  background: #fff;
  border-radius: 16px;
  overflow: hidden;
  text-decoration: none;
  color: inherit;
  box-shadow: 0 10px 30px rgba(0,0,0,0.1);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  display: block;
  &:hover { transform: translateY(-4px); box-shadow: 0 18px 36px rgba(0,0,0,0.14); }
  &:active { transform: translateY(-8px) scale(1.02); background: #f0f4ff; }
`;

const Img = styled.img`
  width: 100%;
  aspect-ratio: 4 / 3;
  height: auto;
  object-fit: cover;
  display: block;
`;

const Body = styled.div`
  padding: 1rem;
`;

const Title = styled.h3`
  font-size: 1.1rem;
  color: #333;
  margin-bottom: 0.5rem;
  font-weight: 600;
`;

const Price = styled.div`
  font-size: 1.2rem;
  color: #667eea;
  font-weight: 700;
  margin-bottom: 0.75rem;
`;

const Rating = styled.div`
  display: flex;
  align-items: center;
  gap: 0.4rem;
  color: #ffa502;
  margin-bottom: 0.75rem;
`;

const Desc = styled.p`
  color: #666;
  line-height: 1.5;
  margin-bottom: 0.5rem;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const Reseller = styled.div`
  color: #888;
  font-size: 0.85rem;
  margin-bottom: 1rem;
  font-style: italic;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const ResellerBadge = styled.span`
  background: ${props => props.isFromAPI ? '#667eea' : '#28a745'};
  color: white;
  padding: 0.2rem 0.5rem;
  border-radius: 12px;
  font-size: 0.7rem;
  font-weight: 600;
  text-transform: uppercase;
`;

const StockStatus = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 1rem;
  font-size: 0.9rem;
  font-weight: 600;
`;

const StockBadge = styled.span`
  padding: 0.3rem 0.6rem;
  border-radius: 8px;
  font-size: 0.8rem;
  font-weight: 600;
  background: ${props => props.inStock ? '#d4edda' : '#f8d7da'};
  color: ${props => props.inStock ? '#155724' : '#721c24'};
`;

const NotifyButton = styled.button`
  background: #ff6b35;
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 8px;
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  width: 100%;
  margin-top: 0.5rem;

  &:hover {
    background: #e55a2b;
    transform: translateY(-2px);
  }
`;

const Actions = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
`;

const TextButton = styled.button`
  padding: 0.6rem 0.9rem;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.2s ease;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  &[data-variant='secondary'] { background: #e9f0ff; color: #2f5cff; }
  &[data-variant='secondary']:hover { background: #dbe6ff; }
  &[data-variant='primary'] { background: #2ed573; color: #fff; }
  &[data-variant='primary']:hover { background: #26c267; }
`;

const IconRow = styled.div`
  display: flex;
  justify-content: center;
  gap: 0.6rem;
`;

const IconButton = styled.button`
  width: 40px;
  height: 40px;
  border: none;
  border-radius: 50%;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: #667eea;
  color: #fff;
  transition: background 0.2s ease, transform 0.1s ease;
  &:hover { background: #5a6fd8; }
  &:active { transform: translateY(-3px) scale(1.05); background: #4e5ec4; }
  &[data-variant='heart'] { background: #ff6b81; }
  &[data-variant='heart']:hover { background: #ff5b73; }
  &[data-variant='heart']:active { background: #e35368; }
  &[data-active='true'] { box-shadow: 0 0 0 3px rgba(255, 107, 129, 0.25); }
`;

const formatINR = (value) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(value);

const renderStars = (ratingValue) => {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    if (ratingValue >= i) stars.push(<FaStar key={i} />);
    else if (ratingValue >= i - 0.5) stars.push(<FaStarHalfAlt key={i} />);
    else stars.push(<FaRegStar key={i} />);
  }
  return stars;
};

export default function ProductCard({ product }) {
  const navigate = useNavigate();
  const { addItem } = useCart();
  const { toggleFavorite, has } = useFavorites();
  const { currentUser } = useAuth();
  const fallback = '/Flower Wall Hanger.jpeg';

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (!currentUser) {
      toast.error('Please login to add items to cart');
      navigate('/login');
      return;
    }
    
    addItem(product, 1);
    toast.success('Item added to cart!');
  };

  const handleToggleFavorite = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (!currentUser) {
      toast.error('Please login to add items to favorites');
      navigate('/login');
      return;
    }
    
    toggleFavorite(product);
    const isFavorited = has(product.id);
    toast.success(isFavorited ? 'Removed from favorites' : 'Added to favorites');
  };

  const handleBuyNow = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!currentUser) {
      toast.error('Please login to continue');
      navigate('/login');
      return;
    }
    addItem(product, 1);
    navigate('/checkout');
  };

  return (
    <Card to={`/product/${product.id}`}>
      <Img
        src={product.image}
        alt={product.name}
        loading="lazy"
        onError={(e) => { 
          console.log('ProductCard image failed to load:', e.currentTarget.src, 'for product:', product.name);
          if (e.currentTarget.src !== fallback) e.currentTarget.src = fallback; 
        }}
        onLoad={() => {
          console.log('ProductCard image loaded successfully:', product.image, 'for product:', product.name);
        }}
      />
      <Body>
        <Title>{product.name}</Title>
        <Price>{formatINR(product.price)}</Price>
        <Rating>
          {renderStars(product.rating)}
          <span style={{ color: '#666', marginLeft: '0.25rem' }}>({product.rating.toFixed(1)})</span>
        </Rating>
        <Desc>{product.description}</Desc>
        
        <StockStatus>
          <StockBadge inStock={product.stock > 0}>
            {product.stock > 0 ? `In Stock (${product.stock})` : 'Out of Stock'}
          </StockBadge>
        </StockStatus>
        
        {product.reseller && (
          <Reseller>
            {product.isFromAPI && (
              <ResellerBadge isFromAPI={product.isFromAPI}>
                Live
              </ResellerBadge>
            )}
            by {product.reseller}
          </Reseller>
        )}
        <Actions>
          <TextButton
            data-variant="secondary"
            onClick={(e) => { e.preventDefault(); e.stopPropagation(); navigate(`/product/${product.id}`); }}
          >
            View Details
          </TextButton>
          
          {product.stock > 0 ? (
            <TextButton
              data-variant="primary"
              onClick={handleAddToCart}
            >
              Add to Cart
            </TextButton>
          ) : (
            <NotifyButton
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                toast.info('We\'ll notify you when this item is back in stock!');
              }}
            >
              Notify Me When Available
            </NotifyButton>
          )}

          {product.stock > 0 && (
            <TextButton
              data-variant="primary"
              onClick={handleBuyNow}
            >
              Buy Now
            </TextButton>
          )}
          
          <IconRow>
            <IconButton
              data-variant="heart"
              data-active={has(product.id)}
              onClick={handleToggleFavorite}
              aria-label={has(product.id) ? 'Remove from favorites' : 'Add to favorites'}
              title={has(product.id) ? 'Remove from favorites' : 'Add to favorites'}
            >
              <FaHeart />
            </IconButton>
            {product.stock > 0 && (
              <IconButton
                onClick={handleAddToCart}
                aria-label="Add to cart"
                title="Add to cart"
              >
                <FaShoppingCart />
              </IconButton>
            )}
          </IconRow>
        </Actions>
      </Body>
    </Card>
  );
}


