import { useEffect, useState } from "react";
import Input from "../components/Input";
import Button from "../components/Button";
import authService from "../../services/auth.service";
import { useNavigate } from "react-router-dom";

const Login = () => {
	const navigate = useNavigate();
	const [formData, setFormData] = useState({
		email: "",
		password: "",
	});

	const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		setFormData({ ...formData, [e.target.name]: e.target.value });
	};

	const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
		e.preventDefault();
		try {
			const res = await authService.authenticate(formData);
			authService.setLoggedUser(res);
			navigate("/");
		} catch (error) {
			console.error("Algo deu errado!", error);
		}
	};

	useEffect(() => {
		if (authService.getLoggedUser()) {
			navigate("/");
		}
	}, [navigate]);

	return (
		<div className="flex flex-col items-center justify-center">
			<h1>Login</h1>
			<form onSubmit={handleSubmit} className="flex flex-col gap-4 w-4/3">
				<Input
					name="email"
					type="email"
					variant="secondary"
					placeholder="Email"
					value={formData.email}
					onChange={handleChange}
					required
				/>
				<Input
					name="password"
					type="password"
					variant="secondary"
					placeholder="Password"
					value={formData.password}
					onChange={handleChange}
					required
				/>
				<Button type="submit">Login</Button>
			</form>
			<span className="cursor-pointer" onClick={() => navigate("/signup")}>
				Não tem uma conta? Cadastre-se
			</span>
		</div>
	);
};

export { Login };
