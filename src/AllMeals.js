import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const AllMeals = () => {
  const [meals, setMeals] = useState([]);

  useEffect(() => {
    // Fetch meals from just one category to keep it simple
    fetch("https://www.themealdb.com/api/json/v1/1/filter.php?c=Seafood")
      .then(res => res.json())
      .then(data => setMeals(data.meals.slice(0, 12))) // Limit to 12 meals
      .catch(err => console.error("Error fetching meals:", err));
  }, []);

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>🍲 Meals (Seafood)</h2>
      <div style={styles.grid}>
        {meals.map(meal => (
          <div key={meal.idMeal} style={styles.card}>
            <img src={meal.strMealThumb} alt={meal.strMeal} style={styles.image} />
            <h4>{meal.strMeal}</h4>
            <Link to={`/meals/${meal.idMeal}`} style={styles.link}>View Details</Link>
          </div>
        ))}
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: "2rem",
    fontFamily: "Arial, sans-serif"
  },
  heading: {
    fontSize: "1.5rem",
    marginBottom: "1rem",
    color: "#333"
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
    gap: "1rem"
  },
  card: {
    border: "1px solid #ccc",
    borderRadius: "8px",
    padding: "1rem",
    backgroundColor: "#f8f8f8",
    textAlign: "center"
  },
  image: {
    width: "100%",
    height: "150px",
    objectFit: "cover",
    borderRadius: "5px"
  },
  link: {
    marginTop: "0.5rem",
    display: "inline-block",
    textDecoration: "none",
    color: "#007bff",
    fontWeight: "bold"
  }
};

export default AllMeals;
