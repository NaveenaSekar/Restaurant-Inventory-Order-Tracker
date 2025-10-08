import React from 'react';
import styled from 'styled-components';
import { useFavorites } from '../contexts/FavoritesContext';
import { Link } from 'react-router-dom';

const Container = styled.div`
  max-width: 1100px;
  margin: 0 auto;
  padding: 1rem 1.25rem 2rem;
`;

const Title = styled.h2`
  margin-bottom: 1rem;
  font-weight: 800;
  background: linear-gradient(90deg, #ff6b81, #ffa8d1);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 1rem;
`;

const Card = styled(Link)`
  background: linear-gradient(180deg, #ffffff 0%, #fff2f6 100%);
  border-radius: 14px;
  text-decoration: none;
  color: inherit;
  overflow: hidden;
  box-shadow: 0 10px 24px rgba(255, 107, 129, 0.18);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  border: 1px solid rgba(255, 107, 129, 0.18);
  &:hover { transform: translateY(-4px); box-shadow: 0 14px 28px rgba(255, 107, 129, 0.26); }
`;

const Img = styled.img`
  width: 100%;
  height: 150px;
  object-fit: cover;
`;

const Info = styled.div`
  padding: 0.9rem;
`;

const Price = styled.div`
  color: #e64980;
  font-weight: 800;
`;

const Empty = styled.div`
  padding: 3rem 1rem;
  text-align: center;
  color: #555;
  background: linear-gradient(180deg, #fff, #fff2f6);
  border-radius: 16px;
`;

export default function Favorites() {
  const { items } = useFavorites();

  if (items.length === 0) {
    return (
      <Container>
        <Title>Your Favorites</Title>
        <Empty>No favorites yet.</Empty>
      </Container>
    );
  }

  return (
    <Container>
      <Title>Your Favorites</Title>
      <Grid>
        {items.map((p) => (
          <Card key={p.id} to={`/product/${p.id}`}>
            <Img src={p.image} alt={p.name} />
            <Info>
              <div>{p.name}</div>
              <Price>
                {new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(p.price)}
              </Price>
            </Info>
          </Card>
        ))}
      </Grid>
    </Container>
  );
}


