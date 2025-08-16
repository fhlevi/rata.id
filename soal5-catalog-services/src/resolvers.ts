import {
    fetchProducts,
    fetchProductById,
    createProduct,
    updateProduct,
    deleteProduct,
  } from './catalogService';
  
export const resolvers = {
    Query: {
      products: async () => await fetchProducts(),
      product: async (_: any, args: { id: string }) => await fetchProductById(args.id),
    },
    Mutation: {
      createProduct: async (_: any, args: { name: string; price: number; category: string }) =>
        await createProduct({ name: args.name, price: args.price, category: args.category }),
      updateProduct: async (_: any, args: { id: string; name?: string; price?: number; category?: string }) =>
        await updateProduct(args.id, { name: args.name, price: args.price, category: args.category }),
      deleteProduct: async (_: any, args: { id: string }) => {
        await deleteProduct(args.id);
        return `Product with ID ${args.id} deleted successfully.`;
      },
    },
};  