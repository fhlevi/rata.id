export interface Product {
    id: string;
    name: string;
    price: number;
    description: string;
    category: string;
}

export interface User {
    id: string;
    name: string;
    email: string;
}

export interface Order {
    id: string;
    userId: string;
    productIds: string[];
    totalPrice: number;
}
