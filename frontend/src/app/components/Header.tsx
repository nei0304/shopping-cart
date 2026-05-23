import { useEffect, useRef, useState } from "react";
import { searchByName } from "../../services/product.service";
import { CiShoppingCart } from "react-icons/ci";
import Input from "./Input";
import { useQuery } from "@tanstack/react-query";
import { List } from "./List";
import { useOnClickOutside } from "../hooks/useclickOutSide";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useShoppingList } from "../hooks/useShoppingList";
import authService from "../../services/auth.service";

const Header = () => {
	const { totalQtd, clearCart } = useShoppingList();
	const navigate = useNavigate();
	const location = useLocation();
	const [searchInput, setSearchInput] = useState("");
	const [productName, setProductName] = useState("");
	const [isDropdownEnabled, setIsDropdownEnabled] = useState(false);
	const [loggedUser, setLoggedUser] = useState(() =>
		authService.getLoggedUser(),
	);
	const refDropdown = useRef<HTMLDivElement | null>(null);
	const normalizedProductName = productName.trim();
	const searchResultsId = "search-results";

	const {
		data: productsByName = [],
		error,
		isFetching,
	} = useQuery({
		queryKey: ["query-products-by-name", normalizedProductName],
		queryFn: () => searchByName(normalizedProductName),
		enabled: !!normalizedProductName,
		staleTime: 60_000,
		refetchOnWindowFocus: false,
	});

	const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const searchTerm = e.target.value;
		setSearchInput(searchTerm);
		setIsDropdownEnabled(!!searchTerm.trim());
	};

	const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
		if (e.key === "Escape") {
			setIsDropdownEnabled(false);
		}
	};

	useOnClickOutside(refDropdown, () => setIsDropdownEnabled(false));

	const hasQuery = normalizedProductName.length > 0;
	const isListOpen = isDropdownEnabled && hasQuery;
	const isHomeActive = location.pathname === "/";
	const isCartActive = location.pathname === "/shopping-cart";

	useEffect(() => {
		const timeoutId = window.setTimeout(() => {
			setProductName(searchInput);
		}, 350);

		return () => {
			window.clearTimeout(timeoutId);
		};
	}, [searchInput]);

	const handleLogout = () => {
		authService.logout();
		clearCart();
		setLoggedUser(null);
		navigate("/login", { replace: true });
	};

	const handleProductClick = (searchLabel: string) => {
		setSearchInput(searchLabel);
		setProductName(searchLabel);
		setIsDropdownEnabled(false);
	};

	return (
		<header className="fixed right-0 top-0 z-50 flex w-full justify-center border-b border-gray-100 bg-white/95 py-3 backdrop-blur">
			<div className="mx-auto flex w-11/12 flex-wrap items-center gap-3 md:flex-nowrap md:justify-between md:gap-8">
				<div className="order-1 shrink-0">
					<Link
						to="/"
						relative="path"
						className={isHomeActive ? "rounded-md ring-2 ring-blue-300" : ""}
						aria-label="Ir para pagina inicial"
					>
						<img
							src="/assets/logo.png"
							alt="Tic Trilhas"
							className="max-w-28 md:max-w-36"
						/>
					</Link>
				</div>
				<div
					ref={refDropdown}
					className="order-3 relative w-full md:order-2 md:w-auto md:flex-1"
				>
					<Input
						id="product-search"
						onChange={handleSearchChange}
						onKeyDown={handleSearchKeyDown}
						value={searchInput}
						placeholder="Buscar produto..."
						role="combobox"
						aria-label="Buscar produtos"
						aria-autocomplete="list"
						aria-expanded={isListOpen}
						aria-controls={searchResultsId}
					/>
					{isListOpen && (
						<ul
							id={searchResultsId}
							role="listbox"
							aria-label="Resultados da busca"
							className="animate-dropdown-in absolute z-50 mt-4 max-h-60 w-full overflow-auto rounded-md bg-white p-4 shadow-lg"
						>
							{isFetching && (
								<li className="px-2 py-3" role="status" aria-live="polite">
									<div className="h-3 w-24 animate-pulse rounded bg-gray-200" />
								</li>
							)}

							{error && !isFetching && (
								<li className="px-2 py-3 text-sm text-red-600" role="alert">
									Erro ao buscar produtos.
								</li>
							)}

							{!isFetching && !error && productsByName.length === 0 && (
								<li className="px-2 py-3 text-sm text-gray-500" role="status">
									Nenhum produto encontrado.
								</li>
							)}

							{!isFetching &&
								!error &&
								productsByName.map((product) => (
									<List key={product.id} className="rounded-md px-0 py-0">
										<Link
											to={{
												pathname: "/",
												hash: `#product-${product.id}`,
											}}
											role="option"
											aria-label={`Abrir produto ${product.name}`}
											className="flex items-center justify-between rounded-md px-2 py-3 transition-colors duration-150 hover:bg-gray-100"
											onClick={() => handleProductClick(product.name)}
										>
											{product.name}
											<div>
												<img
													src={product.image}
													alt={product.name}
													className="h-20 rounded-t-lg object-cover"
												/>
												<span>R$ {product.price}</span>
											</div>
										</Link>
									</List>
								))}
						</ul>
					)}
				</div>
				<div className="order-2 ml-auto flex items-center justify-center gap-2 md:order-3 md:ml-0">
					<Link
						to="/shopping-cart"
						relative="path"
						aria-label="Abrir carrinho"
						className={`flex rounded-md transition-colors ${
							isCartActive ? "bg-blue-100 text-blue-700" : ""
						}`}
					>
						<CiShoppingCart className="h-10 w-12 md:h-12 md:w-20" />
						{totalQtd > 0 && (
							<div className="relative right-5 flex size-6 justify-center rounded-3xl bg-blue-400 md:right-8">
								<span>{totalQtd}</span>
							</div>
						)}
					</Link>
					{loggedUser && (
						<button
							type="button"
							className="cursor-pointer text-sm font-medium text-gray-700 hover:text-black"
							onClick={handleLogout}
							aria-label="Encerrar sessao"
						>
							Sair
						</button>
					)}
				</div>
			</div>
		</header>
	);
};

export default Header;
