import React from "react";
import ProductList from "./components/ProductList";
import AddProduct from "./components/AddProduct";

const App = () => {
  return (
    <div className="app-container">
      <h1>Catalog Product</h1>
      <AddProduct />
      <ProductList />
    </div>
  );
};

export default App;
