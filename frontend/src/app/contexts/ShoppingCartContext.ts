import { createContext } from "react";

export interface ListItem {
	id: number;
	name: string;
	quantity: number;
	unitPrice: number;
	amount: number;
}

export interface ShoppingCartListContextData {
	items: ListItem[];
	totalSumAmount: number;
	totalQtd: number;
	addProduct: (id: number, name: string, price: number) => void;
	onRemove: (id: number) => void;
	onDecrease: (id: number) => void;
	clearCart: () => void;
}

export const ShoppingCartListContext = createContext<
	ShoppingCartListContextData | undefined
>(undefined);
