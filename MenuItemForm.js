import React, { useState } from 'react';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';
import { menuService } from '../services/menuService';

const Container = styled.div`
  max-width: 720px;
  margin: 0 auto;
  padding: 2rem;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 4px 6px rgba(0,0,0,0.08);
`;

const Title = styled.h2`
  margin: 0 0 1rem;
  color: #2c3e50;
`;

const Row = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
`;

const Field = styled.div`
  margin-bottom: 1rem;
`;

const Label = styled.label`
  display: block;
  font-weight: 600;
  margin-bottom: 0.375rem;
`;

const Input = styled.input`
  width: 100%;
  padding: 0.625rem 0.75rem;
  border: 1px solid #dfe6e9;
  border-radius: 6px;
`;

const Textarea = styled.textarea`
  width: 100%;
  padding: 0.625rem 0.75rem;
  border: 1px solid #dfe6e9;
  border-radius: 6px;
  min-height: 96px;
`;

const Actions = styled.div`
  display: flex;
  gap: 0.75rem;
  justify-content: flex-end;
`;

const Button = styled.button`
  padding: 0.625rem 1rem;
  border-radius: 6px;
  border: none;
  cursor: pointer;
  color: #fff;
  background: ${props => props.variant === 'secondary' ? '#95a5a6' : '#2ecc71'};
`;

function MenuItemForm() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '',
    category: '',
    price: '',
    description: '',
    imageUrl: ''
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  const onChange = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      const token = localStorage.getItem('token');
      const payload = {
        name: form.name.trim(),
        category: form.category.trim() || 'mains',
        price: Number(form.price) || 0,
        description: form.description.trim(),
        imageUrl: form.imageUrl.trim()
      };
      await menuService.create(payload, token);
      navigate('/menu-items');
    } catch (err) {
      setError(err?.response?.data?.error || 'Failed to save');
    } finally {
      setSaving(false);
    }
  };

  return (
    <Container>
      <Title>Add Menu Item</Title>
      <form onSubmit={onSubmit}>
        <Row>
          <Field>
            <Label>Name</Label>
            <Input name="name" value={form.name} onChange={onChange} required />
          </Field>
          <Field>
            <Label>Category</Label>
            <Input name="category" value={form.category} onChange={onChange} placeholder="mains / starters / beverages" />
          </Field>
        </Row>
        <Row>
          <Field>
            <Label>Price (₹)</Label>
            <Input type="number" name="price" value={form.price} onChange={onChange} required />
          </Field>
          <Field>
            <Label>Image URL</Label>
            <Input name="imageUrl" value={form.imageUrl} onChange={onChange} placeholder="https://..." />
          </Field>
        </Row>
        <Field>
          <Label>Description</Label>
          <Textarea name="description" value={form.description} onChange={onChange} />
        </Field>
        {error && <div style={{ color: '#e74c3c', marginBottom: '0.75rem' }}>{error}</div>}
        <Actions>
          <Button type="button" variant="secondary" onClick={() => navigate('/menu-items')}>Cancel</Button>
          <Button type="submit" disabled={saving}>{saving ? 'Saving...' : 'Save Item'}</Button>
        </Actions>
      </form>
    </Container>
  );
}

export default MenuItemForm;


