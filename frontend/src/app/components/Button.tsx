import { forwardRef, type ComponentProps } from "react";
import { twMerge } from "tailwind-merge";
import { tv, type VariantProps } from "tailwind-variants";

const buttonVariants = tv({
	base: "w-full rounded px-2 py-4 text-sm font-bold text-white transition-colors ease-in-out",
	variants: {
		variant: {
			primary: "bg-blue-500 hover:bg-blue-700 hover:text-black",
			secondary: "bg-red-500 hover:bg-red-700",
		},
	},
	defaultVariants: {
		variant: "primary",
	},
});

type PropsButton = ComponentProps<"button"> &
	VariantProps<typeof buttonVariants>;

const Button = forwardRef<HTMLButtonElement, PropsButton>(
	({ className, children, variant, ...props }, ref) => {
		const classButton = twMerge(buttonVariants({ variant }), className);

		return (
			<button ref={ref} className={classButton} {...props}>
				{children}
			</button>
		);
	},
);

Button.displayName = "Button";

export default Button;
