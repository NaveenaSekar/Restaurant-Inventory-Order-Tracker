import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { InventoryProvider } from './contexts/InventoryContext';
import { OrdersProvider } from './contexts/OrdersContext';
import { SuppliersProvider } from './contexts/SuppliersContext';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { useLocation } from 'react-router-dom';
import Dashboard from './components/Dashboard';
import Login from './components/Login';
import Signup from './components/Signup';
import Auth from './components/Auth';
// Import existing components
import InventoryList from './components/InventoryList';
import InventoryDetail from './components/InventoryDetail';
import MenuItems from './components/MenuItems';
import OrderSuccess from './components/OrderSuccess';
import AdminPanel from './components/AdminPanel';
import Profile from './components/Profile';
import NotFound from './components/NotFound';
import Reports from './components/Reports';
import SupplierManagement from './components/SupplierManagement';
import StaffManagement from './components/StaffManagement';

// Styled Components
import styled from 'styled-components';
import { ThemeProvider } from 'styled-components';
import GlobalStyle from './styles/GlobalStyle';
import theme from './styles/theme';

// Restaurant components
import MenuItemDetail from './components/MenuItemDetail';
import Orders from './components/Orders';
import OrderDetail from './components/OrderDetail';
import CreateOrder from './components/CreateOrder';
import MenuItemForm from './components/MenuItemForm';
import InventoryForm from './components/InventoryForm';
import QuickCheckout from './components/QuickCheckout';
import Analytics from './components/Analytics';

const AppContainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #34495e 0%, #2c3e50 100%);
  display: flex;
  flex-direction: column;
`;

const MainContent = styled.main`
  padding-top: 96px; /* more space under navbar */
  flex: 1;
  background: #ffffff; /* ensure the space below navbar is white */
`;

// Protected Route Component
const ProtectedRoute = ({ children, adminOnly = false, managerOnly = false }) => {
  const { currentUser } = useAuth();
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;

  // Try to extract role from JWT if context not ready
  let tokenRole = null;
  if (!currentUser && token) {
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      tokenRole = payload.role || null;
    } catch (_) {
      tokenRole = null;
    }
  }

  if (!currentUser && !token) {
    return <Navigate to="/login" />;
  }

  const role = (currentUser && currentUser.role) || tokenRole;

  if (adminOnly && role !== 'admin') {
    return <Navigate to="/" />;
  }

  if (managerOnly && role !== 'manager' && role !== 'admin') {
    return <Navigate to="/" />;
  }

  return children;
};

function AppContent() {
  const location = useLocation();
  const hideFooter = ['/login','/signup','/inventory','/inventory/new','/menu-items','/menu-items/new','/orders','/create-order','/checkout','/order/success','/reports','/analytics','/admin','/suppliers','/staff','/profile'].includes(location.pathname);
  const hideNavbar = ['/admin'].includes(location.pathname);
  return (
    <AppContainer>
      {!hideNavbar && <Navbar />}
      <MainContent>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          {/* Authentication Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          
          {/* Inventory Routes - public */}
          <Route path="/inventory" element={<InventoryList />} />
          <Route path="/inventory/new" element={<InventoryForm />} />
          <Route path="/inventory/:id" element={<InventoryDetail />} />
          
          {/* Menu Routes - public */}
          <Route path="/menu-items" element={<MenuItems />} />
          <Route path="/menu-items/new" element={<MenuItemForm />} />
          <Route path="/menu-items/:id" element={<MenuItemDetail />} />
          
          {/* Order Routes - public browse; creation remains protected if needed */}
          <Route path="/orders" element={<Orders />} />
          <Route path="/orders/:id" element={<OrderDetail />} />
          <Route path="/create-order" element={<CreateOrder />} />
          <Route path="/checkout" element={<QuickCheckout />} />
          <Route path="/order/success" element={<OrderSuccess />} />
          
          {/* Reports Route - public */}
          <Route path="/reports" element={<Reports />} />
          <Route path="/analytics" element={<Analytics />} />
          
          {/* Profile Route */}
          <Route 
            path="/profile" 
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            } 
          />
          
          {/* Admin Routes */}
          <Route 
            path="/admin" 
            element={
              <ProtectedRoute adminOnly={true}>
                <AdminPanel />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/suppliers" 
            element={
              <ProtectedRoute managerOnly={true}>
                <SupplierManagement />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/staff" 
            element={
              <ProtectedRoute adminOnly={true}>
                <StaffManagement />
              </ProtectedRoute>
            } 
          />
          
          <Route path="*" element={<NotFound />} />
        </Routes>
      </MainContent>
      {!hideFooter && <Footer />}
      <ToastContainer 
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
    </AppContainer>
  );
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <InventoryProvider>
          <OrdersProvider>
            <SuppliersProvider>
              <ThemeProvider theme={theme}>
                <a href="#main" className="skip-link">Skip to main content</a>
                <GlobalStyle />
                <AppContent />
              </ThemeProvider>
            </SuppliersProvider>
          </OrdersProvider>
        </InventoryProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
