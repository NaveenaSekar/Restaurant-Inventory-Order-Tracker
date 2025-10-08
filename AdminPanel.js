import React, { useState, useEffect } from 'react';
import { FaUsers, FaSignInAlt, FaSignOutAlt, FaEye, FaChartLine, FaClock, FaGlobe } from 'react-icons/fa';
import styled from 'styled-components';
import axios from 'axios';
import { ADMIN_CONFIG } from '../config/adminConfig';

const AdminContainer = styled.div`
  padding: 2rem;
  max-width: 1400px;
  margin: 0 auto;
`;

const Header = styled.div`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 20px;
  padding: 2rem;
  margin-bottom: 2rem;
  color: white;
  text-align: center;
`;

const Title = styled.h1`
  font-size: 2.5rem;
  margin-bottom: 0.5rem;
  font-weight: bold;
`;

const Subtitle = styled.p`
  font-size: 1.1rem;
  opacity: 0.9;
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
`;

const StatCard = styled.div`
  background: white;
  border-radius: 16px;
  padding: 1.5rem;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const StatIcon = styled.div`
  width: 60px;
  height: 60px;
  border-radius: 12px;
  background: ${props => props.color || '#667eea'};
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 1.5rem;
`;

const StatContent = styled.div`
  flex: 1;
`;

const StatValue = styled.div`
  font-size: 2rem;
  font-weight: bold;
  color: #333;
`;

const StatLabel = styled.div`
  color: #666;
  font-size: 0.9rem;
`;

const TabsContainer = styled.div`
  background: white;
  border-radius: 16px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  overflow: hidden;
`;

const TabsHeader = styled.div`
  display: flex;
  background: #f8f9fa;
  border-bottom: 1px solid #e9ecef;
`;

const Tab = styled.button`
  flex: 1;
  padding: 1rem;
  border: none;
  background: ${props => props.active ? 'white' : 'transparent'};
  color: ${props => props.active ? '#667eea' : '#666'};
  font-weight: ${props => props.active ? '600' : '400'};
  cursor: pointer;
  transition: all 0.3s ease;
  border-bottom: 3px solid ${props => props.active ? '#667eea' : 'transparent'};

  &:hover {
    background: ${props => props.active ? 'white' : '#f0f0f0'};
  }
`;

const TabContent = styled.div`
  padding: 2rem;
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  margin-top: 1rem;
`;

const TableHeader = styled.th`
  background: #f8f9fa;
  padding: 1rem;
  text-align: left;
  font-weight: 600;
  color: #333;
  border-bottom: 1px solid #e9ecef;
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

const ActivityBadge = styled.span`
  padding: 0.3rem 0.8rem;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 600;
  background: ${props => {
    switch(props.type) {
      case 'login': return '#d1ecf1';
      case 'logout': return '#f8d7da';
      case 'register': return '#d4edda';
      default: return '#e2e3e5';
    }
  }};
  color: ${props => {
    switch(props.type) {
      case 'login': return '#0c5460';
      case 'logout': return '#721c24';
      case 'register': return '#155724';
      default: return '#383d41';
    }
  }};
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
  color: #666;
`;

const AdminPanel = () => {
  const [activeTab, setActiveTab] = useState('users');
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [usersRes, activitiesRes] = await Promise.all([
        axios.get(`http://localhost:4000/api${ADMIN_CONFIG.endpoints.users}`),
        axios.get(`http://localhost:4000/api${ADMIN_CONFIG.endpoints.activities}?limit=${ADMIN_CONFIG.tables.activities.pageSize}`)
      ]);

      setUsers(usersRes.data);
      setActivities(activitiesRes.data.activities);
      
      // Calculate stats from the data
      const totalUsers = usersRes.data.length;
      const onlineUsers = usersRes.data.filter(user => user.isOnline).length;
      const totalLogins = activitiesRes.data.activities.filter(activity => activity.activityType === 'login').length;
      const todayLogins = activitiesRes.data.activities.filter(activity => {
        const today = new Date().setHours(0, 0, 0, 0);
        const activityDate = new Date(activity.createdAt).setHours(0, 0, 0, 0);
        return activity.activityType === 'login' && activityDate === today;
      }).length;

      setStats({
        totalUsers,
        onlineUsers,
        totalLogins,
        todayLogins,
        recentActivities: activitiesRes.data.activities.slice(0, 10)
      });
    } catch (error) {
      console.error('Error fetching admin data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, ADMIN_CONFIG.refreshIntervals.stats);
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
      <AdminContainer>
        <LoadingSpinner>Loading admin panel...</LoadingSpinner>
      </AdminContainer>
    );
  }

  return (
    <AdminContainer>
      <Header>
        <Title>Admin Dashboard</Title>
        <Subtitle>User Login/Logout Activity Monitoring</Subtitle>
      </Header>

      <StatsGrid>
        <StatCard>
          <StatIcon color="#667eea">
            <FaUsers />
          </StatIcon>
          <StatContent>
            <StatValue>{stats?.totalUsers || 0}</StatValue>
            <StatLabel>Total Users</StatLabel>
          </StatContent>
        </StatCard>

        <StatCard>
          <StatIcon color="#28a745">
            <FaEye />
          </StatIcon>
          <StatContent>
            <StatValue>{stats?.onlineUsers || 0}</StatValue>
            <StatLabel>Online Users</StatLabel>
          </StatContent>
        </StatCard>

        <StatCard>
          <StatIcon color="#17a2b8">
            <FaSignInAlt />
          </StatIcon>
          <StatContent>
            <StatValue>{stats?.todayLogins || 0}</StatValue>
            <StatLabel>Today's Logins</StatLabel>
          </StatContent>
        </StatCard>

        <StatCard>
          <StatIcon color="#ffc107">
            <FaChartLine />
          </StatIcon>
          <StatContent>
            <StatValue>{stats?.totalLogins || 0}</StatValue>
            <StatLabel>Total Logins</StatLabel>
          </StatContent>
        </StatCard>
      </StatsGrid>

      <TabsContainer>
        <TabsHeader>
          <Tab active={activeTab === 'users'} onClick={() => setActiveTab('users')}>
            User Login/Logout
          </Tab>
          <Tab active={activeTab === 'activities'} onClick={() => setActiveTab('activities')}>
            Activity Log
          </Tab>
          <Tab active={activeTab === 'overview'} onClick={() => setActiveTab('overview')}>
            Overview
          </Tab>
        </TabsHeader>

        <TabContent>
          <RefreshButton onClick={fetchData}>
            Refresh Data
          </RefreshButton>

          {activeTab === 'overview' && (
            <div>
              <h3>Recent Activities (Last 24 Hours)</h3>
              <Table>
                <thead>
                  <tr>
                    <TableHeader>User</TableHeader>
                    <TableHeader>Activity</TableHeader>
                    <TableHeader>Time</TableHeader>
                    <TableHeader>Method</TableHeader>
                  </tr>
                </thead>
                <tbody>
                  {stats?.recentActivities?.map((activity, index) => (
                    <TableRow key={index}>
                      <TableCell>{activity.displayName}</TableCell>
                      <TableCell>
                        <ActivityBadge type={activity.activityType}>
                          {activity.activityType}
                        </ActivityBadge>
                      </TableCell>
                      <TableCell>{formatTimeAgo(activity.createdAt)}</TableCell>
                      <TableCell>{activity.loginMethod}</TableCell>
                    </TableRow>
                  ))}
                </tbody>
              </Table>
            </div>
          )}

          {activeTab === 'users' && (
            <div>
              <h3>User Login/Logout Status</h3>
              <Table>
                <thead>
                  <tr>
                    <TableHeader>Username</TableHeader>
                    <TableHeader>Email</TableHeader>
                    <TableHeader>Status</TableHeader>
                    <TableHeader>Login Time & Date</TableHeader>
                    <TableHeader>Logout Time & Date</TableHeader>
                    <TableHeader>Total Logins</TableHeader>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user) => (
                    <TableRow key={user._id}>
                      <TableCell><strong>{user.displayName}</strong></TableCell>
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
                      <TableCell>
                        <div style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>
                          {user.loginCount || 0}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </tbody>
              </Table>
            </div>
          )}

          {activeTab === 'activities' && (
            <div>
              <h3>Login/Logout Activity Log</h3>
              <Table>
                <thead>
                  <tr>
                    <TableHeader>Username</TableHeader>
                    <TableHeader>Activity Type</TableHeader>
                    <TableHeader>Date & Time</TableHeader>
                    <TableHeader>Login Method</TableHeader>
                    <TableHeader>IP Address</TableHeader>
                  </tr>
                </thead>
                <tbody>
                  {activities.filter(activity => 
                    activity.activityType === 'login' || activity.activityType === 'logout'
                  ).map((activity) => (
                    <TableRow key={activity._id}>
                      <TableCell><strong>{activity.displayName}</strong></TableCell>
                      <TableCell>
                        <ActivityBadge type={activity.activityType}>
                          {activity.activityType === 'login' ? '🔑 Login' : '🚪 Logout'}
                        </ActivityBadge>
                      </TableCell>
                      <TableCell>
                        <div style={{ fontWeight: 'bold' }}>
                          {formatDate(activity.createdAt)}
                        </div>
                        <div style={{ fontSize: '0.8rem', color: '#666' }}>
                          {formatTimeAgo(activity.createdAt)}
                        </div>
                      </TableCell>
                      <TableCell>
                        <span style={{ 
                          padding: '0.2rem 0.5rem', 
                          borderRadius: '4px', 
                          backgroundColor: activity.loginMethod === 'google' ? '#4285f4' : '#6c757d',
                          color: 'white',
                          fontSize: '0.8rem'
                        }}>
                          {activity.loginMethod === 'google' ? '🔍 Google' : '📧 Email'}
                        </span>
                      </TableCell>
                      <TableCell>{activity.ipAddress || 'N/A'}</TableCell>
                    </TableRow>
                  ))}
                </tbody>
              </Table>
            </div>
          )}
        </TabContent>
      </TabsContainer>
    </AdminContainer>
  );
};

export default AdminPanel;