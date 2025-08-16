import React, { useState, useEffect } from "react";
import { useMutation } from "@apollo/client";
import { UPDATE_PRODUCT } from "../graphql/mutations";
import { GET_PRODUCTS } from "../graphql/queries";

interface UpdateProductFormProps {
  product: {
    id: string;
    name: string;
    price: number;
    category: string;
  } | null;
  onComplete: () => void;
}

const UpdateProductForm: React.FC<UpdateProductFormProps> = ({ product, onComplete }) => {
  const [formData, setFormData] = useState({
    name: "",
    price: 0,
    category: "",
  });

  const [updateProduct] = useMutation(UPDATE_PRODUCT, {
    refetchQueries: [{ query: GET_PRODUCTS }],
  });

  useEffect(() => {
    if (product) {
      setFormData({
        name: product.name,
        price: product.price,
        category: product.category,
      });
    }
  }, [product]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: name === "price" ? parseFloat(value) : value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (product) {
      await updateProduct({
        variables: { id: product.id, ...formData },
      });
      onComplete();
    }
  };

  if (!product) return null; // Don't render form if no product is selected

  return (
    <form className="update-product-form" onSubmit={handleSubmit}>
      <h3>Update Product</h3>
      <div>
        <label>Name:</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleInputChange}
          required
        />
      </div>
      <div>
        <label>Price:</label>
        <input
          type="number"
          name="price"
          value={formData.price}
          onChange={handleInputChange}
          required
        />
      </div>
      <div>
        <label>Category:</label>
        <input
          type="text"
          name="category"
          value={formData.category}
          onChange={handleInputChange}
          required
        />
      </div>
      <button className="button-add" type="submit">Update</button>
      <button className="button-delete" type="button" onClick={onComplete}>Cancel</button>
    </form>
  );
};

export default UpdateProductForm;
