import { useEffect } from "react";
import Button from "../components/Button";
import { useShoppingList } from "../hooks/useShoppingList";
import authService from "../../services/auth.service";
import { useNavigate } from "react-router-dom";

const ShoppingCart = () => {
	const navigate = useNavigate();
	const { items, addProduct, onDecrease, onRemove, totalSumAmount } =
		useShoppingList();

	useEffect(() => {
		if (!authService.getLoggedUser()) {
			navigate("/login", { replace: true });
		}
	}, [navigate]);

	return (
		<div className="flex h-full flex-col gap-10">
			<div className="mt-25 h-full flex justify-center overflow-x-auto">
				{items.length > 0 ? (
					<div className="flex w-11/12 flex-col items-center gap-4">
						<div className="flex w-3/6 flex-col gap-8">
							{items.map((item) => (
								<div
									key={item.id}
									className="flex justify-between rounded-3xl bg-white p-8"
								>
									<div className="flex flex-col gap-4">
										<p>
											<span className="text-center capitalize">
												{item.name}
											</span>
										</p>
										<span>Quantidde: {item.quantity}</span>
										<span>Valor Total: R$ {item.amount.toFixed(2)}</span>
									</div>
									<div className="flex flex-col gap-5">
										<Button
											onClick={(e) => {
												e.stopPropagation();
												addProduct(item.id, item.name, item.unitPrice);
											}}
										>
											+
										</Button>
										<Button
											onClick={(e) => {
												e.stopPropagation();
												onDecrease(item.id);
											}}
										>
											-
										</Button>
										<Button
											variant="secondary"
											onClick={(e) => {
												e.stopPropagation();
												onRemove(item.id);
											}}
										>
											remover
										</Button>
									</div>
								</div>
							))}
						</div>
					</div>
				) : (
					<p>Seu carrinho está vazio.</p>
				)}
			</div>
			<div>
				<span className="ml-16">
					<b>Total: </b> R$ {totalSumAmount.toFixed(2)}
				</span>
			</div>
		</div>
	);
};

export { ShoppingCart };
