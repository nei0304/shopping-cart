import { useContext } from "react";
import { ShoppingCartListContext } from "../contexts/ShoppingCartContext";

export const useShoppingList = () => {
	const context = useContext(ShoppingCartListContext);

	if (context === undefined) {
		throw new Error(
			"useShoppingList must be used within a ShoppingCartListProvider",
		);
	}

	return context;
};
