export type Category = 'Furniture' | 'Electronics'

export enum Categories {
    electronics = 'Electronics',
    furniture = 'Furniture',
    all = 'All categories',
}

export interface Product {
    id: number;
    name: string;
    price: number;
    category: Category;
}
