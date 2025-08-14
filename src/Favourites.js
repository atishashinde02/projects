import React, { useEffect, useState } from 'react';

const Favourites = () => {
  const [favourites, setFavourites] = useState([]);

  useEffect(() => {
    const favs = JSON.parse(localStorage.getItem('favourites')) || [];
    setFavourites(favs);
  }, []);

  const removeFromFavourites = (id) => {
    const updatedFavs = favourites.filter(meal => meal.idMeal !== id);
    setFavourites(updatedFavs);
    localStorage.setItem('favourites', JSON.stringify(updatedFavs));
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>🍽 Favourite Meals</h2>
      {favourites.length === 0 ? (
        <p style={styles.empty}>No favourite meals yet.</p>
      ) : (
        <div style={styles.grid}>
          {favourites.map(meal => (
            <div key={meal.idMeal} style={styles.card}>
              <img
                src={meal.strMealThumb}
                alt={meal.strMeal}
                style={styles.image}
              />
              <h4 style={styles.mealName}>{meal.strMeal}</h4>
              <button
                style={styles.removeBtn}
                onClick={() => removeFromFavourites(meal.idMeal)}
              >
                ❌ Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    padding: '2rem 1rem',
    maxWidth: '1000px',
    margin: '0 auto',
  },
  heading: {
    textAlign: 'center',
    marginBottom: '2rem',
    fontSize: '2rem',
    color: '#222',
  },
  empty: {
    textAlign: 'center',
    fontSize: '1.2rem',
    color: '#777',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
    gap: '1.5rem',
    justifyItems: 'center',
  },
  card: {
    border: '1px solid #ddd',
    padding: '1rem',
    borderRadius: '10px',
    backgroundColor: '#fff',
    boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
    width: '180px',
    textAlign: 'center',
    transition: 'transform 0.2s ease-in-out',
  },
  image: {
    width: '100%',
    height: '180px',
    objectFit: 'cover',
    borderRadius: '8px',
    marginBottom: '0.5rem',
  },
  mealName: {
    fontSize: '1rem',
    color: '#333',
    margin: '0.5rem 0',
  },
  removeBtn: {
    padding: '5px 10px',
    fontSize: '0.9rem',
    backgroundColor: '#ff4d4d',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    marginTop: '5px',
  },
};

export default Favourites;
