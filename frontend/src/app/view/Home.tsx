import Card from "../components/Card";
import { findAll } from "../../services/product.service";
import { useQuery } from "@tanstack/react-query";
import type { ProductProps } from "../../interfaces/Product";
import { useRef, useState } from "react";
import Button from "../components/Button";
import { List } from "../components/List";
import { tv } from "tailwind-variants";
import { twMerge } from "tailwind-merge";
import { useOnClickOutside } from "../hooks/useclickOutSide";

type SortType = "asc" | "desc";

const listOptionsFilter: Array<{
	value: SortType;
	label: string;
	class: string;
}> = [
	{
		value: "desc",
		label: "Maior preco",
		class: "flex justify-center w-full",
	},
	{ value: "asc", label: "Menor preco", class: "flex justify-center w-full" },
];

const menuListVariants = tv({
	variants: {
		variant: {
			menuList: "absolute z-10 mt-1 w-48 roundend-md bg-white py-1 shadow-lg",
		},
	},
});

const Home = () => {
	const [sortType, setSortType] = useState<SortType>("asc");
	const [isMenuOpen, setIsMenuOpen] = useState(false);
	const filterMenuId = "products-filter-menu";
	const filterButtonRef = useRef<HTMLButtonElement | null>(null);
	const filterMenuRef = useRef<HTMLUListElement | null>(null);
	const filterContainerRef = useRef<HTMLDivElement | null>(null);

	const {
		data: products,
		error,
		isLoading,
	} = useQuery<ProductProps[], Error>({
		queryKey: ["products", sortType],
		queryFn: () => findAll(sortType),
		staleTime: 60_000,
		refetchOnWindowFocus: false,
	});

	const handleFilter = (value: SortType) => setSortType(value);

	const handleFilterSelection = (value: SortType) => {
		handleFilter(value);
		setIsMenuOpen(false);
	};

	const closeFilterMenuWithFocus = () => {
		setIsMenuOpen(false);
		window.requestAnimationFrame(() => {
			filterButtonRef.current?.focus();
		});
	};

	const openFilterMenuWithFocusFirst = () => {
		setIsMenuOpen(true);
		window.requestAnimationFrame(() => {
			const firstItem =
				filterMenuRef.current?.querySelector<HTMLElement>('[role="menuitem"]');
			firstItem?.focus();
		});
	};

	useOnClickOutside(filterContainerRef, () => {
		if (isMenuOpen) {
			closeFilterMenuWithFocus();
		}
	});

	const handleFilterButtonClick = () => setIsMenuOpen((prev) => !prev);

	const menuListClasses = twMerge(
		menuListVariants(),
		isMenuOpen
			? "absolute right-40 top-62 mt-2 flex w-44 flex-col items-center rounded-md bg-white p-4 shadow-lg shadow-black"
			: "hidden",
	);

	if (isLoading) {
		return (
			<div className="mt-44 flex h-4/5 w-full flex-col items-center gap-8 px-6 md:mt-32">
				<div className="h-9 w-32 animate-pulse rounded bg-gray-300" />
				<div className="grid h-5/6 w-11/12 grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
					{Array.from({ length: 8 }).map((_, index) => (
						<div
							key={`skeleton-${index}`}
							className="flex h-80 animate-pulse flex-col rounded-2xl bg-white p-4 shadow"
						>
							<div className="h-36 w-full rounded bg-gray-200" />
							<div className="mt-5 h-4 w-3/4 rounded bg-gray-200" />
							<div className="mt-3 h-4 w-1/2 rounded bg-gray-200" />
							<div className="mt-auto h-10 w-full rounded bg-gray-200" />
						</div>
					))}
				</div>
			</div>
		);
	}

	if (error) {
		return (
			<div className="mt-44 flex w-full justify-center px-6 md:mt-32">
				<p className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 shadow">
					Nao foi possivel carregar os produtos.
				</p>
			</div>
		);
	}

	if (!products?.length) {
		return (
			<div className="mt-44 flex w-full justify-center px-6 md:mt-32">
				<p className="rounded-md border border-gray-200 bg-white px-4 py-3 text-sm text-gray-700 shadow">
					Nenhum produto encontrado.
				</p>
			</div>
		);
	}

	return (
		<div className="mt-44 flex h-4/5 w-full flex-col items-center justify-center gap-16 md:mt-32">
			<div
				ref={filterContainerRef}
				className="flex w-11/12 flex-col items-end md:w-4/5"
			>
				<Button
					ref={filterButtonRef}
					className={`w-24 transition-all ${
						isMenuOpen ? "bg-blue-700 ring-2 ring-blue-300" : ""
					}`}
					onClick={handleFilterButtonClick}
					onKeyDown={(e) => {
						if (
							(e.key === "Enter" || e.key === " " || e.key === "ArrowDown") &&
							!isMenuOpen
						) {
							e.preventDefault();
							openFilterMenuWithFocusFirst();
						}
					}}
					aria-haspopup="menu"
					aria-expanded={isMenuOpen}
					aria-controls={filterMenuId}
				>
					Filtro
				</Button>
				<ul
					ref={filterMenuRef}
					id={filterMenuId}
					role="menu"
					className={menuListClasses}
					onKeyDown={(e) => {
						if (e.key === "Escape") {
							e.preventDefault();
							e.stopPropagation();
							closeFilterMenuWithFocus();
						}
					}}
				>
					{listOptionsFilter.map((option) => (
						<List
							key={option.value}
							role="menuitem"
							tabIndex={0}
							onClick={(e) => {
								e.stopPropagation();
								handleFilterSelection(option.value);
							}}
							onKeyDown={(e) => {
								if (e.key === "Enter" || e.key === " ") {
									e.preventDefault();
									handleFilterSelection(option.value);
								}
							}}
							className={option.class}
						>
							{option.label}
						</List>
					))}
				</ul>
			</div>
			<div className="grid h-5/6 w-11/12 grid-cols-1 gap-4 overflow-x-auto sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
				{products?.map((product) => (
					<Card key={product.id} product={product} />
				))}
			</div>
		</div>
	);
};
export default Home;
