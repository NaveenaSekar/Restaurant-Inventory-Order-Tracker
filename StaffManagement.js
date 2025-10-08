import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { FaPlus, FaEdit, FaTrash, FaSearch, FaUserShield, FaUser } from 'react-icons/fa';
import { useAuth } from '../contexts/AuthContext';

const Container = styled.div`
  padding: 2rem;
  max-width: 1200px;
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

const ActionBar = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 2rem;
  
  @media (max-width: 768px) {
    flex-direction: column;
    gap: 1rem;
  }
`;

const SearchBar = styled.div`
  display: flex;
  align-items: center;
  background: white;
  border-radius: 4px;
  padding: 0.5rem 1rem;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  width: 100%;
  max-width: 400px;
  
  svg {
    color: #7f8c8d;
    margin-right: 0.5rem;
  }
  
  input {
    border: none;
    flex: 1;
    font-size: 1rem;
    
    &:focus {
      outline: none;
    }
  }
`;

const AddButton = styled.button`
  display: flex;
  align-items: center;
  padding: 0.5rem 1rem;
  background: #3498db;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 1rem;
  cursor: pointer;
  
  svg {
    margin-right: 0.5rem;
  }
  
  &:hover {
    background: #2980b9;
  }
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  background: white;
  border-radius: 8px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  
  th, td {
    padding: 1rem;
    text-align: left;
    border-bottom: 1px solid #ecf0f1;
  }
  
  th {
    background: #f9f9f9;
    color: #7f8c8d;
    font-weight: 600;
  }
  
  tr:last-child td {
    border-bottom: none;
  }
  
  tbody tr:hover {
    background-color: #f5f5f5;
  }
`;

const RoleBadge = styled.span`
  display: inline-flex;
  align-items: center;
  padding: 0.25rem 0.75rem;
  border-radius: 20px;
  font-size: 0.85rem;
  font-weight: 500;
  color: white;
  background-color: ${props => props.role === 'admin' ? '#e74c3c' : '#3498db'};
  
  svg {
    margin-right: 0.25rem;
  }
`;

const ActionButtons = styled.div`
  display: flex;
  gap: 0.5rem;
  
  button {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 32px;
    height: 32px;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    
    &.edit {
      background: #f39c12;
      color: white;
      
      &:hover {
        background: #e67e22;
      }
    }
    
    &.delete {
      background: #e74c3c;
      color: white;
      
      &:hover {
        background: #c0392b;
      }
    }
  }
`;

const Modal = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
`;

const ModalContent = styled.div`
  background: white;
  border-radius: 8px;
  width: 100%;
  max-width: 500px;
  padding: 2rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  
  h2 {
    margin-top: 0;
    margin-bottom: 1.5rem;
    color: #2c3e50;
  }
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  
  label {
    font-weight: 500;
    color: #7f8c8d;
  }
  
  input, select {
    padding: 0.75rem;
    border: 1px solid #ddd;
    border-radius: 4px;
    font-size: 1rem;
    
    &:focus {
      outline: none;
      border-color: #3498db;
    }
  }
`;

const FormRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  
  @media (max-width: 500px) {
    grid-template-columns: 1fr;
  }
`;

const ButtonGroup = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 1rem;
  margin-top: 1rem;
`;

const Button = styled.button`
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 4px;
  font-size: 1rem;
  cursor: pointer;
  
  &.cancel {
    background: #ecf0f1;
    color: #7f8c8d;
    
    &:hover {
      background: #bdc3c7;
    }
  }
  
  &.save {
    background: #3498db;
    color: white;
    
    &:hover {
      background: #2980b9;
    }
  }
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 3rem;
  color: #7f8c8d;
  
  p {
    margin-bottom: 1.5rem;
  }
`;

const ErrorMessage = styled.div`
  color: #e74c3c;
  background: #fadbd8;
  padding: 0.75rem;
  border-radius: 4px;
  margin-bottom: 1rem;
`;

function StaffManagement() {
  const { currentUser, users, addStaffMember, updateStaffMember, deleteStaffMember } = useAuth();
  
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentStaff, setCurrentStaff] = useState(null);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'staff',
    position: '',
    phone: ''
  });
  
  const filteredStaff = users.filter(user => 
    user.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.position?.toLowerCase().includes(searchTerm.toLowerCase())
  );
  
  const handleOpenModal = (staff = null) => {
    if (staff) {
      setCurrentStaff(staff);
      setFormData({
        name: staff.name || '',
        email: staff.email || '',
        password: '',
        role: staff.role || 'staff',
        position: staff.position || '',
        phone: staff.phone || ''
      });
    } else {
      setCurrentStaff(null);
      setFormData({
        name: '',
        email: '',
        password: '',
        role: 'staff',
        position: '',
        phone: ''
      });
    }
    setError('');
    setIsModalOpen(true);
  };
  
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setCurrentStaff(null);
    setError('');
  };
  
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    // Basic validation
    if (!formData.email || !formData.name) {
      setError('Name and email are required');
      return;
    }
    
    if (!currentStaff && !formData.password) {
      setError('Password is required for new staff members');
      return;
    }
    
    try {
      if (currentStaff) {
        // For updates, only include password if it was changed
        const updateData = { ...formData };
        if (!updateData.password) {
          delete updateData.password;
        }
        await updateStaffMember(currentStaff.id, updateData);
      } else {
        await addStaffMember(formData);
      }
      handleCloseModal();
    } catch (err) {
      console.error('Error saving staff member:', err);
      setError(err.message || 'Failed to save staff member');
    }
  };
  
  const handleDelete = async (id) => {
    // Prevent deleting yourself
    if (id === currentUser?.uid) {
      alert('You cannot delete your own account');
      return;
    }
    
    if (window.confirm('Are you sure you want to delete this staff member?')) {
      try {
        await deleteStaffMember(id);
      } catch (err) {
        console.error('Error deleting staff member:', err);
        alert(err.message || 'Failed to delete staff member');
      }
    }
  };
  
  return (
    <Container>
      <Header>
        <h1>Staff Management</h1>
      </Header>
      
      <ActionBar>
        <SearchBar>
          <FaSearch />
          <input
            type="text"
            placeholder="Search staff..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </SearchBar>
        
        <AddButton onClick={() => handleOpenModal()}>
          <FaPlus /> Add Staff Member
        </AddButton>
      </ActionBar>
      
      {filteredStaff.length > 0 ? (
        <Table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Position</th>
              <th>Phone</th>
              <th>Role</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredStaff.map(staff => (
              <tr key={staff.id}>
                <td>{staff.name}</td>
                <td>{staff.email}</td>
                <td>{staff.position}</td>
                <td>{staff.phone}</td>
                <td>
                  <RoleBadge role={staff.role}>
                    {staff.role === 'admin' ? <FaUserShield /> : <FaUser />}
                    {staff.role === 'admin' ? 'Admin' : 'Staff'}
                  </RoleBadge>
                </td>
                <td>
                  <ActionButtons>
                    <button className="edit" onClick={() => handleOpenModal(staff)}>
                      <FaEdit />
                    </button>
                    <button 
                      className="delete" 
                      onClick={() => handleDelete(staff.id)}
                      disabled={staff.id === currentUser?.uid}
                    >
                      <FaTrash />
                    </button>
                  </ActionButtons>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      ) : (
        <EmptyState>
          <p>No staff members found. Add your first staff member to get started.</p>
          <AddButton onClick={() => handleOpenModal()}>
            <FaPlus /> Add Staff Member
          </AddButton>
        </EmptyState>
      )}
      
      {isModalOpen && (
        <Modal>
          <ModalContent>
            <h2>{currentStaff ? 'Edit Staff Member' : 'Add New Staff Member'}</h2>
            
            {error && <ErrorMessage>{error}</ErrorMessage>}
            
            <Form onSubmit={handleSubmit}>
              <FormGroup>
                <label htmlFor="name">Full Name</label>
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
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
              </FormGroup>
              
              <FormGroup>
                <label htmlFor="password">
                  {currentStaff ? 'Password (leave blank to keep current)' : 'Password'}
                </label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  required={!currentStaff}
                />
              </FormGroup>
              
              <FormRow>
                <FormGroup>
                  <label htmlFor="position">Position</label>
                  <input
                    type="text"
                    id="position"
                    name="position"
                    value={formData.position}
                    onChange={handleInputChange}
                  />
                </FormGroup>
                
                <FormGroup>
                  <label htmlFor="phone">Phone</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                  />
                </FormGroup>
              </FormRow>
              
              <FormGroup>
                <label htmlFor="role">Role</label>
                <select
                  id="role"
                  name="role"
                  value={formData.role}
                  onChange={handleInputChange}
                >
                  <option value="staff">Staff</option>
                  <option value="admin">Administrator</option>
                </select>
              </FormGroup>
              
              <ButtonGroup>
                <Button type="button" className="cancel" onClick={handleCloseModal}>
                  Cancel
                </Button>
                <Button type="submit" className="save">
                  {currentStaff ? 'Update Staff Member' : 'Add Staff Member'}
                </Button>
              </ButtonGroup>
            </Form>
          </ModalContent>
        </Modal>
      )}
    </Container>
  );
}

export default StaffManagement;