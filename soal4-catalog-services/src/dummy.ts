import { Order, Product, User } from "./types/dummy";

export const products: Product[] = [
  { id: "1", name: "Smartphone", price: 20000000, description: "Samsung Galaxy S23", category: "Electronics" },
  { id: "2", name: "Smartphone", price: 25000000, description: "Iphone 16 Pro", category: "Electronics" },
  { id: "3", name: "Shoes", price: 1600000, description: "Vans Skate Pro", category: "Apparel" },
];

export const users: User[] = [
  { id: "1", name: "Morgan Housel", email: "morgan.housel12@soneta.id" },
  { id: "2", name: "James Clear", email: "james.clear@soneta.id" },
];

export const orders: Order[] = [
  { id: "1", userId: "1", productIds: ["1", "3"], totalPrice: 21600000 },
  { id: "2", userId: "2", productIds: ["3"], totalPrice: 1600000 },
];
