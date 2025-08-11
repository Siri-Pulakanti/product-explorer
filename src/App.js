import React from "react";
import { FavoritesProvider } from "./context/FavoritesContext";
import ProductList from "./pages/ProductList";

function App() {
  return (
    <FavoritesProvider>
      <ProductList />
    </FavoritesProvider>
  );
}

export default App;
