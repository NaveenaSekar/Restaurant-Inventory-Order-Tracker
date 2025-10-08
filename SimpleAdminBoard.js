import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import axios from 'axios';
import { FaArrowLeft } from 'react-icons/fa';

const AdminBoardContainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 2rem;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const AdminHeader = styled.div`
  background: white;
  border-radius: 20px;
  padding: 2rem;
  margin-bottom: 2rem;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  text-align: center;
  width: 100%;
  max-width: 1200px;
`;

const Title = styled.h1`
  font-size: 2.5rem;
  margin-bottom: 0.5rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  font-weight: bold;
`;

const Subtitle = styled.p`
  font-size: 1.1rem;
  color: #666;
`;

const UserTable = styled.div`
  background: white;
  border-radius: 20px;
  padding: 2rem;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  width: 100%;
  max-width: 1200px;
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
`;

const TableHeader = styled.th`
  background: #f8f9fa;
  padding: 1rem;
  text-align: left;
  font-weight: 600;
  color: #333;
  border-bottom: 2px solid #e9ecef;
`;

const TableRow = styled.tr`
  border-bottom: 1px solid #f0f0f0;
  
  &:hover {
    background: #f8f9fa;
  }
`;

const TableCell = styled.td`
  padding: 1rem;
  color: #666;
`;

const StatusBadge = styled.span`
  padding: 0.3rem 0.8rem;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 600;
  background: ${props => props.online ? '#d4edda' : '#f8d7da'};
  color: ${props => props.online ? '#155724' : '#721c24'};
`;

const RefreshButton = styled.button`
  background: #667eea;
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-bottom: 1rem;

  &:hover {
    background: #5a6fd8;
    transform: translateY(-2px);
  }
`;

const LoadingSpinner = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 2rem;
  color: white;
  font-size: 1.2rem;
`;

const BackButton = styled.button`
  position: absolute;
  top: 2rem;
  left: 2rem;
  background: white;
  color: #667eea;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);

  &:hover {
    background: #f8f9fa;
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.15);
  }
`;

const TabsContainer = styled.div`
  display: flex;
  gap: 1rem;
  margin-bottom: 1rem;
`;

const Tab = styled.button`
  background: ${props => props.active ? 'white' : 'rgba(255, 255, 255, 0.2)'};
  color: ${props => props.active ? '#667eea' : 'white'};
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background: ${props => props.active ? 'white' : 'rgba(255, 255, 255, 0.3)'};
  }
`;

const SimpleAdminBoard = () => {
  const [users, setUsers] = useState([]);
  const [resellers, setResellers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('users');
  const navigate = useNavigate();

  const fetchUserData = async () => {
    try {
      setLoading(true);
      console.log('Fetching user data...');
      
      // First try to get users data
      try {
        const usersRes = await axios.get('http://localhost:4000/api/admin/users');
        console.log('Users data received:', usersRes.data);
        setUsers(usersRes.data || []);
      } catch (userError) {
        console.error('Error fetching users:', userError);
        setUsers([]);
      }
      
      // Then try to get resellers data
      try {
        const resellersRes = await axios.get('http://localhost:4000/api/admin/resellers');
        console.log('Resellers data received:', resellersRes.data);
        setResellers(resellersRes.data || []);
      } catch (resellerError) {
        console.error('Error fetching resellers:', resellerError);
        setResellers([]);
      }
      
    } catch (error) {
      console.error('General error fetching data:', error);
      setUsers([]);
      setResellers([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUserData();
    const interval = setInterval(fetchUserData, 30000); // Refresh every 30 seconds
    return () => clearInterval(interval);
  }, []);

  const formatDate = (date) => {
    if (!date) return 'Never';
    return new Date(date).toLocaleString();
  };

  const formatTimeAgo = (date) => {
    if (!date) return 'Never';
    const now = new Date();
    const diff = now - new Date(date);
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (days > 0) return `${days} day${days > 1 ? 's' : ''} ago`;
    if (hours > 0) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
    if (minutes > 0) return `${minutes} minute${minutes > 1 ? 's' : ''} ago`;
    return 'Just now';
  };

  if (loading) {
    return (
      <AdminBoardContainer>
        <LoadingSpinner>Loading user data...</LoadingSpinner>
      </AdminBoardContainer>
    );
  }

  return (
    <AdminBoardContainer>
      <BackButton onClick={() => navigate('/')}>
        <FaArrowLeft />
        Back to Home
      </BackButton>
      
      <AdminHeader>
        <Title>Admin Board</Title>
        <Subtitle>User Login/Logout Activity</Subtitle>
      </AdminHeader>

      <UserTable>
        <TabsContainer>
          <Tab active={activeTab === 'users'} onClick={() => setActiveTab('users')}>
            Users ({users.length})
          </Tab>
          <Tab active={activeTab === 'resellers'} onClick={() => setActiveTab('resellers')}>
            Resellers ({resellers.length})
          </Tab>
        </TabsContainer>
        
        <RefreshButton onClick={fetchUserData}>
          Refresh Data
        </RefreshButton>
        
        <Table>
          <thead>
            <tr>
              <TableHeader>{activeTab === 'users' ? 'Username' : 'Reseller Name'}</TableHeader>
              <TableHeader>Email</TableHeader>
              <TableHeader>{activeTab === 'resellers' ? 'Company' : 'Status'}</TableHeader>
              <TableHeader>Login Date & Time</TableHeader>
              <TableHeader>Logout Date & Time</TableHeader>
            </tr>
          </thead>
          <tbody>
            {activeTab === 'users' ? (
              users.length > 0 ? (
                users.map((user) => (
                  <TableRow key={user._id}>
                    <TableCell>
                      <strong style={{ fontSize: '1.1rem', color: '#333' }}>
                        {user.displayName}
                      </strong>
                    </TableCell>
                    <TableCell>{user.email}</TableCell>
                    <TableCell>
                      <StatusBadge online={user.isOnline}>
                        {user.isOnline ? '🟢 Online' : '🔴 Offline'}
                      </StatusBadge>
                    </TableCell>
                    <TableCell>
                      <div style={{ fontWeight: 'bold', color: '#28a745' }}>
                        {formatDate(user.lastLoginAt)}
                      </div>
                      <div style={{ fontSize: '0.8rem', color: '#666' }}>
                        {formatTimeAgo(user.lastLoginAt)}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div style={{ fontWeight: 'bold', color: '#dc3545' }}>
                        {formatDate(user.lastLogoutAt)}
                      </div>
                      <div style={{ fontSize: '0.8rem', color: '#666' }}>
                        {formatTimeAgo(user.lastLogoutAt)}
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan="5" style={{ textAlign: 'center', padding: '2rem', color: '#666' }}>
                    No users found. Check console for errors.
                  </TableCell>
                </TableRow>
              )
            ) : (
              resellers.length > 0 ? (
                resellers.map((reseller) => (
                  <TableRow key={reseller._id}>
                    <TableCell>
                      <strong style={{ fontSize: '1.1rem', color: '#333' }}>
                        {reseller.fullName}
                      </strong>
                    </TableCell>
                    <TableCell>{reseller.email}</TableCell>
                    <TableCell>
                      <div style={{ fontWeight: 'bold', color: '#667eea' }}>
                        {reseller.companyName}
                      </div>
                      <StatusBadge online={reseller.isOnline}>
                        {reseller.isOnline ? '🟢 Online' : '🔴 Offline'}
                      </StatusBadge>
                    </TableCell>
                    <TableCell>
                      <div style={{ fontWeight: 'bold', color: '#28a745' }}>
                        {formatDate(reseller.lastLoginAt)}
                      </div>
                      <div style={{ fontSize: '0.8rem', color: '#666' }}>
                        {formatTimeAgo(reseller.lastLoginAt)}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div style={{ fontWeight: 'bold', color: '#dc3545' }}>
                        {formatDate(reseller.lastLogoutAt)}
                      </div>
                      <div style={{ fontSize: '0.8rem', color: '#666' }}>
                        {formatTimeAgo(reseller.lastLogoutAt)}
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan="5" style={{ textAlign: 'center', padding: '2rem', color: '#666' }}>
                    No resellers found. Check console for errors.
                  </TableCell>
                </TableRow>
              )
            )}
          </tbody>
        </Table>
      </UserTable>
    </AdminBoardContainer>
  );
};

export default SimpleAdminBoard;
