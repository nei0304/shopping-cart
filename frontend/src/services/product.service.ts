import { api } from "./api";
import type { ProductProps } from "../interfaces/Product";

type SortType = "asc" | "desc";

const findAll = async (sortType?: SortType): Promise<ProductProps[]> => {
	if (sortType) {
		const response = await api.get<ProductProps[]>(
			`products?_sort=price&_order=${sortType}`,
		);
		return response.data;
	}

	const response = await api.get<ProductProps[]>("products");
	return response.data;
};

const searchByName = async (name: string): Promise<ProductProps[]> => {
	const response = await api.get<ProductProps[]>(
		`products?name_like=${encodeURIComponent(name)}`,
	);
	return response.data;
};

export { findAll, searchByName };
