import { products, users, orders } from './dummy';

export const resolvers = {
  Query: {
    // Resolver untuk query 'products'
    products: () => products,

    // Resolver untuk query 'product'
    product: (_: any, args: { id: string }) => products.find((product) => product.id === args.id),
    
    // Resolver untuk query 'users'
    users: () => users,
    
    // Resolver untuk query 'order'
    order: (_: any, args: { id: string }) => {
      const order = orders.find((order) => order.id === args.id);
      if (!order) return null;

      return {
        ...order,
        user: users.find((user) => user.id === order.userId),
        products: order.productIds.map((id) => products.find((product) => product.id === id)),
      };
    },
  },
};