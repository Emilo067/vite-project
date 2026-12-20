export type Category = 'Furniture' | 'Electronics'

export const Categories = {
    electronics : 'Electronics',
    furniture :'Furniture',
    all :'All categories',
} as const



export interface Product {
    id: number;
    name: string;
    price: number;
    category: Category;
}
