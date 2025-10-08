import React, { createContext, useState, useContext, useEffect } from 'react';
import { suppliersService } from '../services/suppliersService';
import { useAuth } from './AuthContext';

const SuppliersContext = createContext();

export function useSuppliers() {
  return useContext(SuppliersContext);
}

export function SuppliersProvider({ children }) {
  const [suppliers, setSuppliers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { currentUser } = useAuth();

  // Fetch all suppliers
  const fetchSuppliers = async () => {
    try {
      setLoading(true);
      const data = await suppliersService.list();
      setSuppliers(data);
      setError(null);
    } catch (err) {
      console.error('Error fetching suppliers:', err);
      setError('Failed to load suppliers');
    } finally {
      setLoading(false);
    }
  };

  // Get a single supplier by ID
  const getSupplier = async (id) => {
    return suppliers.find(s => s._id === id || s.id === id);
  };

  // Add a new supplier
  const addSupplier = async (supplierData) => {
    try {
      const created = await suppliersService.create(supplierData);
      setSuppliers(prev => [created, ...prev]);
      return created;
    } catch (err) {
      console.error('Error adding supplier:', err);
      throw err;
    }
  };

  // Update a supplier
  const updateSupplier = async (id, supplierData) => {
    try {
      const updated = await suppliersService.update(id, supplierData);
      setSuppliers(prev => prev.map(s => (s._id === id || s.id === id) ? updated : s));
      return updated;
    } catch (err) {
      console.error('Error updating supplier:', err);
      throw err;
    }
  };

  // Delete a supplier
  const deleteSupplier = async (id) => {
    try {
      await suppliersService.remove(id);
      setSuppliers(prev => prev.filter(s => (s._id || s.id) !== id));
    } catch (err) {
      console.error('Error deleting supplier:', err);
      throw err;
    }
  };

  // Load suppliers on component mount
  useEffect(() => {
    if (currentUser) {
      fetchSuppliers();
    }
  }, [currentUser]);

  const value = {
    suppliers,
    loading,
    error,
    fetchSuppliers,
    getSupplier,
    addSupplier,
    updateSupplier,
    deleteSupplier
  };

  return (
    <SuppliersContext.Provider value={value}>
      {children}
    </SuppliersContext.Provider>
  );
}