import React, { useCallback, useMemo, useState } from "react";
import { ShoppingCartListContext, type ListItem } from "./ShoppingCartContext";

interface ShoppingCartListProviderProps {
	children: React.ReactNode;
}

export const ShoppingCartListProvider = ({
	children,
}: ShoppingCartListProviderProps) => {
	const [items, setItems] = useState<ListItem[]>([]);

	const addProduct = useCallback((id: number, name: string, price: number) => {
		setItems((prevItems) => {
			const existingItem = prevItems.find((item) => item.id === id);

			if (!existingItem) {
				const newItem: ListItem = {
					id,
					name,
					amount: price,
					unitPrice: price,
					quantity: 1,
				};

				return [...prevItems, newItem];
			}

			return prevItems.map((item) => {
				if (item.id !== id) {
					return item;
				}

				const updatedQuantity = item.quantity + 1;
				return {
					...item,
					quantity: updatedQuantity,
					amount: updatedQuantity * item.unitPrice,
				};
			});
		});
	}, []);

	const onRemove = useCallback((id: number) => {
		setItems((prevItems) => prevItems.filter((item) => item.id !== id));
	}, []);

	const onDecrease = useCallback((id: number) => {
		setItems((prevItems) => {
			const existingItem = prevItems.find((item) => item.id === id);

			if (!existingItem) {
				return prevItems;
			}

			if (existingItem.quantity <= 1) {
				return prevItems.filter((item) => item.id !== id);
			}

			return prevItems.map((item) => {
				if (item.id !== id) {
					return item;
				}

				const updatedQuantity = item.quantity - 1;
				return {
					...item,
					quantity: updatedQuantity,
					amount: updatedQuantity * item.unitPrice,
				};
			});
		});
	}, []);

	const clearCart = useCallback(() => {
		setItems([]);
	}, []);

	const totalSumAmount = items.reduce((sum, item) => sum + item.amount, 0);
	const totalQtd = items.reduce((sum, item) => sum + item.quantity, 0);

	const value = useMemo(
		() => ({
			items,
			totalSumAmount,
			totalQtd,
			addProduct,
			onRemove,
			onDecrease,
			clearCart,
		}),
		[
			items,
			totalSumAmount,
			totalQtd,
			addProduct,
			onRemove,
			onDecrease,
			clearCart,
		],
	);

	return (
		<ShoppingCartListContext.Provider value={value}>
			{children}
		</ShoppingCartListContext.Provider>
	);
};
