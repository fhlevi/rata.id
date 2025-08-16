import axios from 'axios';

const CATALOG_BASE_URL = 'http://localhost:8080/api/products';

export const fetchProducts = async () => {
    const response = await axios.get(CATALOG_BASE_URL);
    return response.data;
}

export const fetchProductById = async (id: string) => {
    const response = await axios.get(`${CATALOG_BASE_URL}/${id}`);
    return response.data;
}

export const createProduct = async ( product: { name: string; price: number; category: string }) => {
    const response = await axios.post(CATALOG_BASE_URL, product);
    return response.data;
}

export const updateProduct = async (id: string, product: { name?: string; price?: number; category?: string }) => {
    const response = await axios.put(`${CATALOG_BASE_URL}/${id}`, product);
    return response.data;
}

export const deleteProduct = async (id: string) => {
    const response = await axios.delete(`${CATALOG_BASE_URL}/${id}`);
    return response.data;
}