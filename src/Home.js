import React, { useEffect, useState } from "react";

const Home = () => {
  const [meal, setMeal] = useState(null);
  const [showFullInstructions, setShowFullInstructions] = useState(false);

  useEffect(() => {
    fetch("https://www.themealdb.com/api/json/v1/1/random.php")
      .then((res) => res.json())
      .then((data) => setMeal(data.meals[0]))
      .catch((err) => console.error("Failed to fetch random meal", err));
  }, []);

  if (!meal) {
    return <p style={styles.loading}>Loading a delicious meal...</p>;
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.welcome}>👋 Welcome to the Meal Explorer!</h1>
      <h2 style={styles.heading}>🍽️ Today's Featured Meal</h2>
      <div style={styles.card}>
        <img
          src={meal.strMealThumb}
          alt={meal.strMeal}
          style={styles.image}
        />
        <div style={styles.content}>
          <h3>{meal.strMeal}</h3>
          <p><strong>Category:</strong> {meal.strCategory}</p>
          <p><strong>Area:</strong> {meal.strArea}</p>
          {meal.strTags && (
            <p><strong>Tags:</strong> {meal.strTags.split(',').join(', ')}</p>
          )}
          <p>
            <strong>Instructions:</strong>{" "}
            {showFullInstructions
              ? meal.strInstructions
              : `${meal.strInstructions.substring(0, 150)}...`}
            <button
              onClick={() => setShowFullInstructions(!showFullInstructions)}
              style={styles.toggleBtn}
            >
              {showFullInstructions ? " Show Less" : " Read More"}
            </button>
          </p>

          <div style={styles.buttonGroup}>
            {meal.strYoutube && (
              <a
                href={meal.strYoutube}
                target="_blank"
                rel="noreferrer"
                style={styles.button}
              >
                📺 Watch Tutorial
              </a>
            )}
            {meal.strSource && (
              <a
                href={meal.strSource}
                target="_blank"
                rel="noreferrer"
                style={styles.button}
              >
                🔗 View Recipe Source
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: "100vh",
    padding: "2rem",
    background: "linear-gradient(135deg, #ffe6f0 0%, #fff 100%)",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    textAlign: "center",
  },
  welcome: {
    fontSize: "1.8rem",
    color: "#cc0066",
    marginBottom: "1rem",
  },
  heading: {
    fontSize: "2.2rem",
    color: "#d6336c",
    marginBottom: "2rem",
  },
  card: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    maxWidth: "700px",
    margin: "0 auto",
    backgroundColor: "#fff0f5",
    border: "1px solid #f8d7da",
    borderRadius: "12px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
    padding: "1.5rem",
  },
  image: {
    width: "280px",
    height: "280px",
    objectFit: "cover",
    borderRadius: "10px",
    marginBottom: "1rem",
    transition: "transform 0.3s ease-in-out",
  },
  content: {
    textAlign: "left",
    width: "100%",
  },
  loading: {
    textAlign: "center",
    padding: "2rem",
    fontSize: "1.2rem",
    color: "#555",
  },
  toggleBtn: {
    background: "none",
    border: "none",
    color: "#d6336c",
    cursor: "pointer",
    fontWeight: "bold",
    marginLeft: "8px",
  },
  buttonGroup: {
    marginTop: "1.5rem",
    display: "flex",
    gap: "1rem",
    flexWrap: "wrap",
  },
  button: {
    backgroundColor: "#d6336c",
    color: "#fff",
    padding: "0.6rem 1.2rem",
    borderRadius: "8px",
    textDecoration: "none",
    fontWeight: "bold",
    transition: "background-color 0.3s ease",
  },
};

export default Home;
