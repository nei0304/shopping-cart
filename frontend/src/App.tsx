import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./app/view/Home";
import { Layout } from "./app/components/Layout";
import { ShoppingCart } from "./app/view/ShoppingCart";
import { ShoppingCartListProvider } from "./app/contexts/ShoppingCart";
import { Login } from "./app/view/Login";
import { SignUp } from "./app/view/SignUp";

const router = createBrowserRouter([
	{
		path: "/login",
		element: <Login />,
		errorElement: <div>Ops! Página não encontrada.</div>,
	},
	{
		path: "/signup",
		element: <SignUp />,
		errorElement: <div>Ops! Página não encontrada.</div>,
	},
	{
		element: <Layout />,
		children: [
			{ path: "/", element: <Home /> },
			{ path: "/shopping-cart", element: <ShoppingCart /> },
		],
	},
]);

function App() {
	return (
		<div className="flex h-screen items-center justify-center bg-gray-200 ">
			<ShoppingCartListProvider>
				<RouterProvider router={router} />
			</ShoppingCartListProvider>
		</div>
	);
}

export default App;
