import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { toast } from 'react-toastify';
import { FaUser, FaEnvelope, FaCalendar, FaEdit, FaSave, FaTimes, FaShoppingBag, FaHeart, FaCog, FaPhone, FaCheckCircle, FaTimesCircle } from 'react-icons/fa';
import styled from 'styled-components';
import VerificationModal from './VerificationModal';

const ProfileContainer = styled.div`
  padding: 2rem;
  max-width: 1200px;
  margin: 0 auto;
`;

const Header = styled.div`
  background: white;
  border-radius: 20px;
  padding: 2rem;
  margin-bottom: 2rem;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  text-align: center;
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

const ProfileContent = styled.div`
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 2rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const ProfileSidebar = styled.div`
  background: white;
  border-radius: 20px;
  padding: 2rem;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  height: fit-content;
`;

const ProfileAvatar = styled.div`
  width: 120px;
  height: 120px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 3rem;
  color: white;
  margin: 0 auto 1.5rem;
`;

const ProfileInfo = styled.div`
  text-align: center;
  margin-bottom: 2rem;
`;

const ProfileName = styled.h2`
  color: #333;
  font-size: 1.5rem;
  margin-bottom: 0.5rem;
  font-weight: bold;
`;

const ProfileEmail = styled.p`
  color: #666;
  margin-bottom: 0.5rem;
`;

const ProfileRole = styled.span`
  background: #667eea;
  color: white;
  padding: 0.25rem 0.75rem;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 500;
`;

const ProfileMain = styled.div`
  background: white;
  border-radius: 20px;
  padding: 2rem;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
`;

const SectionTitle = styled.h2`
  color: #333;
  font-size: 1.8rem;
  margin-bottom: 1.5rem;
  font-weight: bold;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const Label = styled.label`
  color: #333;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const Input = styled.input`
  padding: 1rem;
  border: 2px solid #e1e5e9;
  border-radius: 10px;
  font-size: 1rem;
  transition: all 0.3s ease;

  &:focus {
    outline: none;
    border-color: #667eea;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
  }

  &:disabled {
    background: #f8f9fa;
    color: #666;
  }
`;

const Button = styled.button`
  background: #667eea;
  color: white;
  border: none;
  padding: 1rem 2rem;
  border-radius: 10px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  width: fit-content;

  &:hover {
    background: #5a6fd8;
    transform: translateY(-2px);
  }

  &.secondary {
    background: #f1f2f6;
    color: #667eea;
    border: 2px solid #667eea;

    &:hover {
      background: #667eea;
      color: white;
    }
  }
`;

const TabsContainer = styled.div`
  margin-bottom: 2rem;
`;

const Tabs = styled.div`
  display: flex;
  border-bottom: 2px solid #e9ecef;
  margin-bottom: 2rem;
`;

const Tab = styled.button`
  background: none;
  border: none;
  padding: 1rem 2rem;
  cursor: pointer;
  font-weight: 500;
  color: ${props => props.active ? '#667eea' : '#666'};
  border-bottom: 2px solid ${props => props.active ? '#667eea' : 'transparent'};
  transition: all 0.3s ease;

  &:hover {
    color: #667eea;
  }
`;

const OrderHistory = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const OrderCard = styled.div`
  border: 1px solid #e9ecef;
  border-radius: 10px;
  padding: 1.5rem;
  transition: all 0.3s ease;

  &:hover {
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
  }
`;

const OrderHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
`;

const OrderNumber = styled.div`
  font-weight: 600;
  color: #333;
`;

const OrderDate = styled.div`
  color: #666;
  font-size: 0.9rem;
`;

const OrderStatus = styled.span`
  padding: 0.25rem 0.75rem;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 500;
  background: ${props => {
    switch (props.status) {
      case 'delivered': return '#d4edda';
      case 'shipped': return '#fff3cd';
      case 'processing': return '#cce5ff';
      default: return '#f8d7da';
    }
  }};
  color: ${props => {
    switch (props.status) {
      case 'delivered': return '#155724';
      case 'shipped': return '#856404';
      case 'processing': return '#004085';
      default: return '#721c24';
    }
  }};
`;

const OrderItems = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
`;

const OrderItem = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  background: #f8f9fa;
  border-radius: 8px;
  font-size: 0.9rem;
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 3rem;
  color: #666;
`;

const EmptyIcon = styled.div`
  font-size: 3rem;
  margin-bottom: 1rem;
`;

const Profile = () => {
  const { currentUser, sendEmailVerification, sendPhoneVerification, verifyEmailOTP, verifyPhoneOTP, updateProfile } = useAuth();
  const [activeTab, setActiveTab] = useState('profile');
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    displayName: currentUser?.displayName || '',
    email: currentUser?.email || '',
    phone: currentUser?.phone || ''
  });
  
  // Verification modal states
  const [verificationModal, setVerificationModal] = useState({
    isOpen: false,
    type: null, // 'email' or 'phone'
    target: ''
  });
  const [isVerifying, setIsVerifying] = useState(false);

  // Mock order history
  const orderHistory = [
    {
      id: 'ORD-001',
      date: '2024-01-15',
      status: 'delivered',
      total: 145.98,
      items: [
        { name: 'Handmade Ceramic Vase', emoji: '🏺' },
        { name: 'Crochet Blanket', emoji: '🧶' }
      ]
    },
    {
      id: 'ORD-002',
      date: '2024-01-10',
      status: 'shipped',
      total: 67.50,
      items: [
        { name: 'Wooden Jewelry Box', emoji: '📦' }
      ]
    },
    {
      id: 'ORD-003',
      date: '2024-01-05',
      status: 'processing',
      total: 120.00,
      items: [
        { name: 'Hand-painted Canvas', emoji: '🎨' }
      ]
    }
  ];

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSave = async () => {
    try {
      await updateProfile(formData);
      setIsEditing(false);
      toast.success('Profile updated successfully!');
    } catch (error) {
      console.error('Failed to update profile:', error);
      toast.error('Failed to update profile. Please try again.');
    }
  };

  const handleEmailVerification = async () => {
    try {
      setIsVerifying(true);
      await sendEmailVerification();
      setVerificationModal({
        isOpen: true,
        type: 'email',
        target: currentUser?.email || formData.email
      });
      toast.success('Email verification OTP sent!');
    } catch (error) {
      console.error('Failed to send email verification:', error);
      toast.error('Failed to send email verification. Please try again.');
    } finally {
      setIsVerifying(false);
    }
  };

  const handlePhoneVerification = async () => {
    if (!formData.phone) {
      toast.error('Please enter a phone number first');
      return;
    }
    
    try {
      setIsVerifying(true);
      await sendPhoneVerification(formData.phone);
      setVerificationModal({
        isOpen: true,
        type: 'phone',
        target: formData.phone
      });
      toast.success('Phone verification OTP sent!');
    } catch (error) {
      console.error('Failed to send phone verification:', error);
      toast.error('Failed to send phone verification. Please try again.');
    } finally {
      setIsVerifying(false);
    }
  };

  const handleVerifyOTP = async (otp) => {
    try {
      if (verificationModal.type === 'email') {
        await verifyEmailOTP(otp);
        toast.success('Email verified successfully!');
      } else if (verificationModal.type === 'phone') {
        await verifyPhoneOTP(otp);
        toast.success('Phone verified successfully!');
      }
    } catch (error) {
      throw error;
    }
  };

  const handleResendOTP = async () => {
    try {
      if (verificationModal.type === 'email') {
        await sendEmailVerification();
      } else if (verificationModal.type === 'phone') {
        await sendPhoneVerification(formData.phone);
      }
    } catch (error) {
      throw error;
    }
  };

  const closeVerificationModal = () => {
    setVerificationModal({ isOpen: false, type: null, target: '' });
  };

  const handleCancel = () => {
    setFormData({
      displayName: currentUser?.displayName || '',
      email: currentUser?.email || '',
      phone: currentUser?.phone || ''
    });
    setIsEditing(false);
  };

  return (
    <ProfileContainer>
      <Header>
        <Title>My Profile</Title>
        <Subtitle>Manage your staff account and view your orders</Subtitle>
      </Header>

      <ProfileContent>
        <ProfileSidebar>
          <ProfileAvatar>
            {currentUser?.displayName?.charAt(0) || 'U'}
          </ProfileAvatar>
          
          <ProfileInfo>
            <ProfileName>{currentUser?.displayName || 'User'}</ProfileName>
            <ProfileEmail>{currentUser?.email}</ProfileEmail>
            <ProfileRole>{currentUser?.role || 'staff'}</ProfileRole>
          </ProfileInfo>
        </ProfileSidebar>

        <ProfileMain>
          <TabsContainer>
            <Tabs>
              <Tab 
                active={activeTab === 'profile'} 
                onClick={() => setActiveTab('profile')}
              >
                <FaUser />
                Profile
              </Tab>
              <Tab 
                active={activeTab === 'orders'} 
                onClick={() => setActiveTab('orders')}
              >
                <FaShoppingBag />
                Orders
              </Tab>
              <Tab 
                active={activeTab === 'wishlist'} 
                onClick={() => setActiveTab('wishlist')}
              >
                <FaHeart />
                Wishlist
              </Tab>
              <Tab 
                active={activeTab === 'settings'} 
                onClick={() => setActiveTab('settings')}
              >
                <FaCog />
                Settings
              </Tab>
            </Tabs>
          </TabsContainer>

          {activeTab === 'profile' && (
            <div>
              <SectionTitle>
                <FaUser />
                Profile Information
              </SectionTitle>
              
              <Form>
                <FormGroup>
                  <Label>
                    <FaUser />
                    Full Name
                  </Label>
                  <Input
                    type="text"
                    name="displayName"
                    value={formData.displayName}
                    onChange={handleInputChange}
                    disabled={!isEditing}
                  />
                </FormGroup>

                <FormGroup>
                  <Label>
                    <FaEnvelope />
                    Email Address
                    {currentUser?.emailVerified ? (
                      <FaCheckCircle style={{ color: '#28a745', marginLeft: '0.5rem' }} title="Email verified" />
                    ) : (
                      <FaTimesCircle style={{ color: '#dc3545', marginLeft: '0.5rem' }} title="Email not verified" />
                    )}
                  </Label>
                  <Input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    disabled={!isEditing}
                  />
                </FormGroup>

                <FormGroup>
                  <Label>
                    <FaPhone />
                    Phone Number
                    {currentUser?.phoneVerified ? (
                      <FaCheckCircle style={{ color: '#28a745', marginLeft: '0.5rem' }} title="Phone verified" />
                    ) : (
                      <FaTimesCircle style={{ color: '#dc3545', marginLeft: '0.5rem' }} title="Phone not verified" />
                    )}
                  </Label>
                  <Input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    disabled={!isEditing}
                    placeholder="Enter phone number"
                  />
                </FormGroup>

                <FormGroup>
                  <Label>
                    <FaCalendar />
                    Member Since
                  </Label>
                  <Input
                    type="text"
                    value={currentUser?.createdAt ? new Date(currentUser.createdAt).toLocaleDateString() : 'N/A'}
                    disabled
                  />
                </FormGroup>

                {isEditing ? (
                  <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                    <Button onClick={handleSave}>
                      <FaSave />
                      Save Changes
                    </Button>
                    <Button className="secondary" onClick={handleCancel}>
                      <FaTimes />
                      Cancel
                    </Button>
                  </div>
                ) : (
                  <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                    <Button onClick={() => setIsEditing(true)}>
                      <FaEdit />
                      Edit Profile
                    </Button>
                                         {!currentUser?.emailVerified && (
                       <Button className="secondary" onClick={handleEmailVerification} disabled={isVerifying}>
                         <FaEnvelope />
                         {isVerifying ? 'Sending...' : 'Verify Email'}
                       </Button>
                     )}
                     {!currentUser?.phoneVerified && formData.phone && (
                       <Button className="secondary" onClick={handlePhoneVerification} disabled={isVerifying}>
                         <FaPhone />
                         {isVerifying ? 'Sending...' : 'Verify Phone'}
                       </Button>
                     )}
                  </div>
                )}
              </Form>
            </div>
          )}

          {activeTab === 'orders' && (
            <div>
              <SectionTitle>
                <FaShoppingBag />
                Order History
              </SectionTitle>
              
              {orderHistory.length > 0 ? (
                <OrderHistory>
                  {orderHistory.map((order) => (
                    <OrderCard key={order.id}>
                      <OrderHeader>
                        <div>
                          <OrderNumber>{order.id}</OrderNumber>
                          <OrderDate>{new Date(order.date).toLocaleDateString()}</OrderDate>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                          <div style={{ fontWeight: 'bold', color: '#333', marginBottom: '0.5rem' }}>
                            ${order.total}
                          </div>
                          <OrderStatus status={order.status}>
                            {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                          </OrderStatus>
                        </div>
                      </OrderHeader>
                      <OrderItems>
                        {order.items.map((item, index) => (
                          <OrderItem key={index}>
                            <span>{item.emoji}</span>
                            <span>{item.name}</span>
                          </OrderItem>
                        ))}
                      </OrderItems>
                    </OrderCard>
                  ))}
                </OrderHistory>
              ) : (
                <EmptyState>
                  <EmptyIcon>🧾</EmptyIcon>
                  <p>No orders yet</p>
                  <p>Create orders to see your history here</p>
                </EmptyState>
              )}
            </div>
          )}

          {activeTab === 'wishlist' && (
            <div>
              <SectionTitle>
                <FaHeart />
                Favorites (disabled)
              </SectionTitle>
              <EmptyState>
                <EmptyIcon>💡</EmptyIcon>
                <p>Favorites are not used in this app</p>
                <p>Use Inventory and Orders for daily operations</p>
              </EmptyState>
            </div>
          )}

          {activeTab === 'settings' && (
            <div>
              <SectionTitle>
                <FaCog />
                Account Settings
              </SectionTitle>
              <p>Settings functionality would be implemented here.</p>
            </div>
          )}
        </ProfileMain>
      </ProfileContent>
      
      <VerificationModal
        isOpen={verificationModal.isOpen}
        onClose={closeVerificationModal}
        type={verificationModal.type}
        target={verificationModal.target}
        onVerify={handleVerifyOTP}
        onResend={handleResendOTP}
        isLoading={isVerifying}
      />
    </ProfileContainer>
  );
};

export default Profile;
