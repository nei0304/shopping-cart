import { useNavigate } from "react-router-dom";
import authService from "../../services/auth.service";
import { useEffect, useState } from "react";
import Input from "../components/Input";
import Button from "../components/Button";

const SignUp = () => {
	const navigate = useNavigate();
	const [formData, setFormData] = useState({
		email: "",
		password: "",
		username: "",
	});

	const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		setFormData({ ...formData, [e.target.name]: e.target.value });
	};

	const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
		e.preventDefault();
		try {
			await authService.signUp(formData);
			navigate("/login");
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
			<h1>Sign Up</h1>
			<form onSubmit={handleSubmit} className="flex flex-col gap-4 w-4/3">
				<Input
					name="username"
					type="text"
					variant="secondary"
					placeholder="Username"
					value={formData.username}
					onChange={handleChange}
					required
				/>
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
				<Button type="submit">Sign Up</Button>
			</form>
		</div>
	);
};

export { SignUp };
