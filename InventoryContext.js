import React, { createContext, useState, useContext, useEffect } from 'react';
import { inventoryService } from '../services/inventoryService';
import { sampleInventory } from '../data/sampleInventory';
import { useAuth } from './AuthContext';

const InventoryContext = createContext();

export function useInventory() {
  return useContext(InventoryContext);
}

export function InventoryProvider({ children }) {
  const [inventory, setInventory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { currentUser } = useAuth();

  // Fetch all inventory items
  const fetchInventory = async () => {
    try {
      setLoading(true);
      try {
        const data = await inventoryService.list();
        // If API returns no items, use static sample data
        if (Array.isArray(data) && data.length > 0) {
          setInventory(data);
        } else {
          setInventory(sampleInventory);
        }
      } catch (e) {
        // Fall back to static sample inventory if API fails
        setInventory(sampleInventory);
      }
      setError(null);
    } catch (err) {
      console.error('Error fetching inventory:', err);
      setError('Failed to load inventory items');
    } finally {
      setLoading(false);
    }
  };

  // Get a single inventory item by ID
  const getInventoryItem = async (id) => {
    return inventory.find(i => i._id === id || i.id === id);
  };

  // Add a new inventory item
  const addInventoryItem = async (itemData) => {
    try {
      const created = await inventoryService.create(itemData);
      setInventory(prev => [created, ...prev]);
      return created;
    } catch (err) {
      console.error('Error adding inventory item:', err);
      throw err;
    }
  };

  // Update an inventory item
  const updateInventoryItem = async (id, itemData) => {
    try {
      const updated = await inventoryService.update(id, itemData);
      setInventory(prev => prev.map(item => (item._id === id || item.id === id) ? updated : item));
      return updated;
    } catch (err) {
      console.error('Error updating inventory item:', err);
      throw err;
    }
  };

  // Delete an inventory item
  const deleteInventoryItem = async (id) => {
    try {
      await inventoryService.remove(id);
      setInventory(prev => prev.filter(item => (item._id || item.id) !== id));
    } catch (err) {
      console.error('Error deleting inventory item:', err);
      throw err;
    }
  };

  // Check low stock items
  const getLowStockItems = () => {
    return inventory.filter(item => item.currentStock <= item.minStockLevel);
  };

  // Get items by category
  const getItemsByCategory = async (category) => {
    return inventory.filter(i => i.category === category);
  };

  // Load inventory on component mount
  useEffect(() => {
    fetchInventory();
  }, []);

  const value = {
    inventory,
    loading,
    error,
    fetchInventory,
    getInventoryItem,
    addInventoryItem,
    updateInventoryItem,
    deleteInventoryItem,
    getLowStockItems,
    getItemsByCategory
  };

  return (
    <InventoryContext.Provider value={value}>
      {children}
    </InventoryContext.Provider>
  );
}