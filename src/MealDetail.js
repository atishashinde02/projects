import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

const MealDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [meal, setMeal] = useState(null);

  useEffect(() => {
    const fetchMeal = async () => {
      try {
        const res = await fetch(
          `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
        );
        const data = await res.json();
        setMeal(data.meals[0]);
      } catch (error) {
        console.error("Error fetching meal:", error);
      }
    };

    fetchMeal();
  }, [id]);

  const saveToFavourites = () => {
    const favourites = JSON.parse(localStorage.getItem("favourites")) || [];
    const exists = favourites.find((item) => item.idMeal === meal.idMeal);
    if (!exists) {
      favourites.push(meal);
      localStorage.setItem("favourites", JSON.stringify(favourites));
      alert("Meal saved to favourites!");
      navigate("/favourites");
    } else {
      alert("Meal already in favourites.");
      navigate("/favourites");
    }
  };

  if (!meal) return <div className="loading">Loading...</div>;

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>{meal.strMeal}</h2>
        <img
          src={meal.strMealThumb}
          alt={meal.strMeal}
          style={styles.image}
        />
        <p><strong>Category:</strong> {meal.strCategory}</p>
        <p><strong>Area:</strong> {meal.strArea}</p>
        <p style={styles.instructions}>
          <strong>Instructions:</strong> <br />
          {meal.strInstructions}
        </p>
        <button onClick={saveToFavourites} style={styles.button}>
          ❤️ Save to Favourites
        </button>
      </div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#f8f8ff",
    padding: "20px",
  },
  card: {
    background: "#ffffff",
    borderRadius: "15px",
    padding: "30px",
    maxWidth: "600px",
    width: "100%",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    textAlign: "center",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },
  title: {
    marginBottom: "20px",
    fontSize: "28px",
    fontWeight: "bold",
    color: "#333",
  },
  image: {
    width: "100%",
    maxWidth: "400px",
    borderRadius: "10px",
    marginBottom: "20px",
  },
  instructions: {
    textAlign: "left",
    marginTop: "15px",
    color: "#555",
    lineHeight: "1.5",
  },
  button: {
    marginTop: "20px",
    backgroundColor: "#ff5eaa",
    color: "#fff",
    border: "none",
    padding: "12px 25px",
    borderRadius: "8px",
    fontSize: "16px",
    cursor: "pointer",
    transition: "background 0.3s ease",
  },
};

export default MealDetail;
