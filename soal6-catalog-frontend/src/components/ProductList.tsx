import React, { useState } from "react";
import { useQuery, useMutation } from "@apollo/client";
import { GET_PRODUCTS } from "../graphql/queries";
import { DELETE_PRODUCT } from "../graphql/mutations";
import UpdateProduct from "./UpdateProduct";

const ProductList: React.FC = () => {
  const { loading, error, data, refetch } = useQuery(GET_PRODUCTS);
  const [deleteProduct] = useMutation(DELETE_PRODUCT);
  const [editingProduct, setEditingProduct] = useState(null);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  const handleDelete = async (id: string) => {
    await deleteProduct({ variables: { id } });
    refetch(); // Refresh data
  };

  const handleEdit = (product: any) => {
    setEditingProduct(product);
  };

  return (
    <div className="product-list-container">
      <h2>Product List</h2>
      <table>
        <thead>
          <tr>
            <td>ID</td>
            <td>Name</td>
            <td>Price</td>
            <td>Category</td>
            <td>Actions</td>
          </tr>
        </thead>
        <tbody>
          {data.products.map((product: any) => (
          <tr key={product.id}>
            <td>{product.id}</td>
            <td>{product.name}</td>
            <td>Rp {product.price}</td>
            <td>{product.category}</td>
            <td>
              <button className="button-edit" onClick={() => handleEdit(product)}>
                Edit
              </button>
              <button className="button-delete" onClick={() => handleDelete(product.id)}>Delete</button>
            </td>
          </tr>
          ))}
        </tbody>
      </table>
      {editingProduct && (
        <div className="update-product-modal">
          <UpdateProduct
            product={editingProduct}
            onComplete={() => {
              setEditingProduct(null);
              refetch(); // Refresh data after editing
            }}
          />
        </div>
      )}
    </div>
  );
};

export default ProductList;