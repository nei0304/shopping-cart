import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";
import { tv, type VariantProps } from "tailwind-variants";

const inputVariants = tv({
	base: "rounded w-full p-2 outline-none",
	variants: {
		variant: {
			primary: "bg-gray-200",
			secondary: "bg-white",
		},
	},
	defaultVariants: {
		variant: "primary",
	},
});

type InputProps = ComponentProps<"input"> & VariantProps<typeof inputVariants>;

const Input = ({ onChange, variant, className, ...props }: InputProps) => {
	const classInput = twMerge(inputVariants({ variant }), className);

	return (
		<div className="w-full">
			<input className={classInput} onChange={onChange} {...props} />
		</div>
	);
};

export default Input;
