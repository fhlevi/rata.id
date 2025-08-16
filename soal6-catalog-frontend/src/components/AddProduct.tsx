import React, { useState } from "react";
import { useQuery, useMutation } from "@apollo/client";
import { CREATE_PRODUCT } from "../graphql/mutations";
import { GET_PRODUCTS } from "../graphql/queries";

const AddProduct: React.FC = () => {
  const { refetch } = useQuery(GET_PRODUCTS);
  const [createProduct] = useMutation(CREATE_PRODUCT);

  const [name, setName] = useState("");
  const [price, setPrice] = useState<number>(0);
  const [category, setCategory] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await createProduct({ variables: { name, price, category } });
    refetch();
    setName("");
    setPrice(0);
    setCategory("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add Product</h2>
      <div style={{ display: "flex", gap: "10px" }}>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(parseFloat(e.target.value))}
        />
        <input
          type="text"
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />
      </div>
      <button className="button-add" type="submit">Add Product</button>
    </form>
  );
};

export default AddProduct;