import axios from "axios";

export const api = axios.create({
	baseURL: import.meta.env.VITE_API,
	headers: {
		"Content-Type": "application/json",
	},
});

api.interceptors.response.use(
	(response) => response,
	(error) => {
		console.error("Erro na API:", error);
		return Promise.reject(error);
	},
);
