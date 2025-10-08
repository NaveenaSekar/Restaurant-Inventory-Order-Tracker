import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { FaStar, FaHeart, FaShoppingCart, FaArrowLeft } from 'react-icons/fa';
import styled from 'styled-components';
import { useCart } from '../contexts/CartContext';
import { useFavorites } from '../contexts/FavoritesContext';
import { useAuth } from '../contexts/AuthContext';
import { productService } from '../services/productService';
import { toast } from 'react-toastify';

const ProductDetailContainer = styled.div`
  padding: 2rem;
  max-width: 1200px;
  margin: 0 auto;
`;

const BackButton = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  color: #667eea;
  text-decoration: none;
  font-weight: 500;
  margin-bottom: 2rem;
  transition: all 0.3s ease;

  &:hover {
    color: #5a6fd8;
    transform: translateX(-5px);
  }
`;

const ProductGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  margin-bottom: 3rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
`;

const ProductImage = styled.img`
  border-radius: 20px;
  width: 100%;
  height: auto;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);

  @media (min-width: 1024px) {
    aspect-ratio: 16 / 10;
  }
`;

const ProductInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const ProductTitle = styled.h1`
  font-size: 2.5rem;
  color: #333;
  font-weight: bold;
  line-height: 1.2;
`;

const ProductPrice = styled.div`
  font-size: 2rem;
  color: #667eea;
  font-weight: bold;
`;

const ProductRating = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  color: #ffa502;
  font-size: 1.1rem;
`;

const ProductDescription = styled.p`
  color: #666;
  line-height: 1.8;
  font-size: 1.1rem;
`;

const ProductMeta = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: 1.5rem;
  background: #f8f9fa;
  border-radius: 15px;
`;

const MetaItem = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem 0;
  border-bottom: 1px solid #e9ecef;

  &:last-child {
    border-bottom: none;
  }
`;

const MetaLabel = styled.span`
  font-weight: 600;
  color: #333;
`;

const MetaValue = styled.span`
  color: #666;
`;

const ActionButtons = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: 1rem;

  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

const Button = styled.button`
  flex: 1;
  padding: 1rem 2rem;
  border: none;
  border-radius: 10px;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;

  &.primary {
    background: #667eea;
    color: white;

    &:hover {
      background: #5a6fd8;
      transform: translateY(-2px);
    }
  }

  &.secondary {
    background: #f1f2f6;
    color: #667eea;
    border: 2px solid #667eea;

    &:hover {
      background: #667eea;
      color: white;
      transform: translateY(-2px);
    }
  }
`;

const FeaturesSection = styled.div`
  background: white;
  border-radius: 20px;
  padding: 2rem;
  margin-bottom: 2rem;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
`;

const SectionTitle = styled.h2`
  color: #333;
  font-size: 1.8rem;
  margin-bottom: 1.5rem;
  font-weight: bold;
`;

const FeaturesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
`;

const FeatureCard = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  background: #f8f9fa;
  border-radius: 10px;
`;

const FeatureIcon = styled.div`
  font-size: 1.5rem;
  color: #667eea;
`;

const FeatureText = styled.div`
  color: #333;
  font-weight: 500;
`;

const ReviewsSection = styled.div`
  background: white;
  border-radius: 20px;
  padding: 2rem;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
`;

const ReviewItem = styled.div`
  border-bottom: 1px solid #e9ecef;
  padding: 1.5rem 0;

  &:last-child {
    border-bottom: none;
  }
`;

const ReviewHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
`;

const ReviewerName = styled.div`
  font-weight: 600;
  color: #333;
`;

const ReviewRating = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #ffa502;
`;

const ReviewText = styled.p`
  color: #666;
  line-height: 1.6;
`;

const ProductDetail = () => {
  const { id } = useParams();
  const { addItem } = useCart();
  const navigate = useNavigate();
  const { toggleFavorite, has } = useFavorites();
  const { currentUser } = useAuth();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  const handleAddToCart = () => {
    if (!currentUser) {
      toast.error('Please login to add items to cart');
      return;
    }
    addItem(product, 1);
    toast.success('Item added to cart!');
  };

  const handleBuyNow = () => {
    if (!currentUser) {
      toast.error('Please login to continue');
      return;
    }
    addItem(product, 1);
    navigate('/checkout');
  };

  const handleToggleFavorite = () => {
    if (!currentUser) {
      toast.error('Please login to add items to favorites');
      return;
    }
    toggleFavorite(product);
    const isFavorited = has(product.id);
    toast.success(isFavorited ? 'Removed from favorites' : 'Added to favorites');
  };

  // Mock products data (same as in ProductList)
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
      isFromAPI: true,
      features: [
        { icon: "🎨", text: "Hand-painted designs" },
        { icon: "🏺", text: "Traditional pottery techniques" },
        { icon: "✨", text: "Unique glaze patterns" },
        { icon: "🌿", text: "Eco-friendly materials" }
      ],
      reviews: [
        {
          id: 1,
          name: "Sarah Johnson",
          rating: 5,
          text: "Absolutely beautiful! The craftsmanship is incredible and it looks even better in person."
        },
        {
          id: 2,
          name: "Michael Chen",
          rating: 4,
          text: "Great quality product. The design is unique and it's perfect for my home."
        }
      ]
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
      stock: 0,
      isActive: true,
      isFromAPI: true,
      features: [
        { icon: "🧶", text: "Premium cotton yarn" },
        { icon: "🏠", text: "Perfect for any room" },
        { icon: "✨", text: "Hand-crocheted details" },
        { icon: "🌿", text: "Machine washable" }
      ],
      reviews: [
        {
          id: 1,
          name: "Emily Rodriguez",
          rating: 5,
          text: "Love this blanket! It's so soft and warm. Perfect for cold winter nights."
        },
        {
          id: 2,
          name: "David Wilson",
          rating: 5,
          text: "Excellent quality and beautiful craftsmanship. Highly recommend!"
        }
      ]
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
      isFromAPI: false,
      features: [
        { icon: "🌳", text: "Solid oak wood" },
        { icon: "🔧", text: "Hand-carved details" },
        { icon: "✨", text: "Velvet-lined interior" },
        { icon: "🔒", text: "Secure latch closure" }
      ],
      reviews: [
        {
          id: 1,
          name: "Lisa Anderson",
          rating: 4,
          text: "Beautiful craftsmanship! The wood grain is gorgeous and the carvings are intricate."
        },
        {
          id: 2,
          name: "Robert Taylor",
          rating: 5,
          text: "Perfect for storing my watches and rings. Great quality and looks elegant."
        }
      ]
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
      stock: 0,
      isActive: true,
      isFromAPI: false,
      features: [
        { icon: "🎨", text: "Original artwork" },
        { icon: "🖼️", text: "Gallery-quality canvas" },
        { icon: "✨", text: "Unique composition" },
        { icon: "🌿", text: "Acrylic paint finish" }
      ],
      reviews: [
        {
          id: 1,
          name: "Maria Garcia",
          rating: 5,
          text: "Stunning artwork! The colors are vibrant and it adds so much character to my living room."
        },
        {
          id: 2,
          name: "James Brown",
          rating: 5,
          text: "Absolutely love this painting. The artist's style is unique and captivating."
        }
      ]
    },
    {
      id: 5,
      name: "Leather Wallet",
      price: 4299,
      category: "Leather",
      rating: 4.6,
      description: "Premium leather wallet with hand-stitched details. Durable and stylish.",
      image: "/Leather Wallet.jpg",
      reseller: "Leather Craft Studio",
      stock: 8,
      isActive: true,
      isFromAPI: false,
      features: [
        { icon: "🐄", text: "Genuine leather" },
        { icon: "✂️", text: "Hand-stitched seams" },
        { icon: "💳", text: "Multiple card slots" },
        { icon: "💰", text: "Coin compartment" }
      ],
      reviews: [
        {
          id: 1,
          name: "Alex Thompson",
          rating: 4,
          text: "Great wallet! The leather is soft and the stitching is very well done."
        },
        {
          id: 2,
          name: "Jennifer Lee",
          rating: 5,
          text: "Perfect size and quality. The leather is aging beautifully with use."
        }
      ]
    }
  ];

  // Load product from API or mock data
  const loadProduct = async () => {
    try {
      setLoading(true);
      
      // Check if it's a mock product (numeric ID)
      const mockProduct = mockProducts.find(p => p.id.toString() === id);
      if (mockProduct) {
        // Add default features and reviews if not present
        const productWithDefaults = {
          ...mockProduct,
          features: mockProduct.features || [
            { icon: "🎨", text: "Handcrafted design" },
            { icon: "🏺", text: "Traditional craftsmanship" },
            { icon: "✨", text: "Unique patterns" },
            { icon: "🌿", text: "Made with care" }
          ],
          reviews: mockProduct.reviews || [
            {
              id: 1,
              name: "Sarah Johnson",
              rating: 5,
              text: "Absolutely beautiful! The craftsmanship is incredible and it looks even better in person."
            },
            {
              id: 2,
              name: "Michael Chen",
              rating: 4,
              text: "Great quality product. The design is unique and it's perfect for my home."
            }
          ]
        };
        setProduct(productWithDefaults);
        return;
      }
      
      // Try to load from API for MongoDB ObjectIds
      const productData = await productService.getProductById(id);
      
      // Transform API data to match component expectations
      const transformedProduct = {
        id: productData._id,
        name: productData.name,
        price: productData.price,
        category: productData.category,
        rating: 4.5, // Default rating since it's not in the API yet
        description: productData.description,
        image: productData.images && productData.images.length > 0 
          ? `http://localhost:4000${productData.images[0]}` 
          : '/Flower Wall Hanger.jpeg',
        reseller: productData.resellerId?.companyName || 'Unknown Artisan',
        stock: productData.stock || 0,
        isActive: productData.isActive,
        features: [
          { icon: "🎨", text: "Handcrafted design" },
          { icon: "🏺", text: "Traditional craftsmanship" },
          { icon: "✨", text: "Unique patterns" },
          { icon: "🌿", text: "Made with care" }
        ],
        reviews: [
          {
            id: 1,
            name: "Sarah Johnson",
            rating: 5,
            text: "Absolutely beautiful! The craftsmanship is incredible and it looks even better in person."
          },
          {
            id: 2,
            name: "Michael Chen",
            rating: 4,
            text: "Great quality product. The design is unique and it's perfect for my home."
          },
          {
            id: 3,
            name: "Emily Davis",
            rating: 5,
            text: "Love this item! It's become the centerpiece of my living room. Highly recommend!"
          }
        ]
      };
      
      setProduct(transformedProduct);
    } catch (error) {
      console.error('Error loading product:', error);
      toast.error('Failed to load product details. Please try again.');
      setProduct(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProduct();
  }, [id]);

  if (loading) {
    return (
      <ProductDetailContainer>
        <div style={{ textAlign: 'center', padding: '4rem', color: '#666' }}>
          Loading product details...
        </div>
      </ProductDetailContainer>
    );
  }

  if (!product) {
    return (
      <ProductDetailContainer>
        <div style={{ textAlign: 'center', padding: '4rem', color: '#666' }}>
          Product not found.
        </div>
      </ProductDetailContainer>
    );
  }

  return (
    <ProductDetailContainer>
      <BackButton to="/products">
        <FaArrowLeft />
        Back to Products
      </BackButton>

      <ProductGrid>
        <ProductImage src={product.image} alt={product.name} loading="lazy" />
        
        <ProductInfo>
          <ProductTitle>{product.name}</ProductTitle>
          <ProductPrice>{new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(product.price)}</ProductPrice>
          <ProductRating>
            <FaStar />
            <span>{product.rating}</span>
            <span>({product.reviews.length} reviews)</span>
          </ProductRating>
          <ProductDescription>{product.description}</ProductDescription>
          
          <ProductMeta>
            <MetaItem>
              <MetaLabel>Category:</MetaLabel>
              <MetaValue>{product.category}</MetaValue>
            </MetaItem>
            <MetaItem>
              <MetaLabel>Artisan:</MetaLabel>
              <MetaValue>{product.reseller}</MetaValue>
            </MetaItem>
            <MetaItem>
              <MetaLabel>Availability:</MetaLabel>
              <MetaValue>{product.stock > 0 ? `In Stock (${product.stock} available)` : 'Out of Stock'}</MetaValue>
            </MetaItem>
            <MetaItem>
              <MetaLabel>Shipping:</MetaLabel>
              <MetaValue>Free shipping on orders over ₹500</MetaValue>
            </MetaItem>
          </ProductMeta>

          <ActionButtons>
            {product.stock > 0 ? (
              <>
                <Button className="primary" onClick={handleAddToCart}>
                  <FaShoppingCart />
                  Add to Cart
                </Button>
                <Button className="secondary" onClick={handleBuyNow}>
                  Buy Now
                </Button>
              </>
            ) : (
              <Button 
                className="primary" 
                style={{ background: '#ff6b35' }}
                onClick={() => toast.info('We\'ll notify you when this item is back in stock!')}
              >
                <FaShoppingCart />
                Notify Me When Available
              </Button>
            )}
            <Button className="secondary" onClick={handleToggleFavorite}>
              <FaHeart />
              {has(product.id) ? 'Remove from Wishlist' : 'Add to Wishlist'}
            </Button>
          </ActionButtons>
        </ProductInfo>
      </ProductGrid>

      <FeaturesSection>
        <SectionTitle>Product Features</SectionTitle>
        <FeaturesGrid>
          {product.features.map((feature, index) => (
            <FeatureCard key={index}>
              <FeatureIcon>{feature.icon}</FeatureIcon>
              <FeatureText>{feature.text}</FeatureText>
            </FeatureCard>
          ))}
        </FeaturesGrid>
      </FeaturesSection>

      <ReviewsSection>
        <SectionTitle>Customer Reviews</SectionTitle>
        {product.reviews.map((review) => (
          <ReviewItem key={review.id}>
            <ReviewHeader>
              <ReviewerName>{review.name}</ReviewerName>
              <ReviewRating>
                {[...Array(5)].map((_, i) => (
                  <FaStar key={i} style={{ color: i < review.rating ? '#ffa502' : '#e9ecef' }} />
                ))}
              </ReviewRating>
            </ReviewHeader>
            <ReviewText>{review.text}</ReviewText>
          </ReviewItem>
        ))}
      </ReviewsSection>
    </ProductDetailContainer>
  );
};

export default ProductDetail;
