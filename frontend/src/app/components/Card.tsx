import { tv } from "tailwind-variants";
import Button from "./Button";
import type { ProductProps } from "../../interfaces/Product";
import { useShoppingList } from "../hooks/useShoppingList";

const cardVariants = tv({
	base: "bg-white w-60 rounded-2xl p-4",
});

type CardProps = {
	product: ProductProps;
};

const Card = ({ product }: CardProps) => {
	const { addProduct } = useShoppingList();

	return (
		<div
			id={`product-${product.id}`}
			className={`${cardVariants()} scroll-mt-32`}
		>
			<div>
				<img src={product.image} alt={product.name} />
			</div>
			<div className="p-4">
				<div className="mb-2 flex items-center justify-center">
					<h3>{product.name}</h3>
				</div>
				<div className="flex items-center justify-center">
					<span>R$ {product.price}</span>
				</div>
			</div>
			<Button
				onClick={(e) => {
					e.stopPropagation();
					addProduct(product.id, product.name, product.price);
				}}
			>
				Adicionar no Carrinho
			</Button>
		</div>
	);
};

export default Card;
