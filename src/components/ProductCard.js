import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { FavoritesContext } from "../context/FavoritesContext";

function ProductCard({ product }) {
  const { favorites, toggleFavorite } = useContext(FavoritesContext);
  const isFavorite = favorites.some((fav) => fav.id === product.id);

  return (
    <div style={styles.card}>
      <img src={product.thumbnail} alt={product.title} style={styles.image} />
      <h3>{product.title}</h3>
      <p>${product.price}</p>
      <div style={styles.actions}>
        <Link to={`/product/${product.id}`}>View Details</Link>
        <button onClick={() => toggleFavorite(product)}>
          {isFavorite ? "💙" : "🤍"}
        </button>
      </div>
    </div>
  );
}

const styles = {
  card: { border: "1px solid blue", padding: "10px", borderRadius: "5px" },
  image: { width: "100%", height: "150px", objectFit: "cover" },
  actions: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: "10px",
  },
};

export default ProductCard;
