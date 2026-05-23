import { api } from "./api";

interface LoginPayload {
	email: string;
	password: string;
}

interface AuthResponse {
	accessToken: string;
	user: {
		id: number;
		email: string;
		username: string;
	};
}

interface SavedAuthUser {
	accessToken: string;
	user: {
		id: number;
		email: string;
		username: string;
	};
}

interface RegisteredUser {
	id: number;
	email: string;
	username: string;
}

const STORAGE_KEY = "user";

const authService = {
	async signUp(data: {
		email: string;
		password: string;
		username: string;
	}): Promise<RegisteredUser> {
		const response = await api.post<RegisteredUser>("/users", data);
		return response.data;
	},

	async authenticate(data: LoginPayload): Promise<AuthResponse> {
		const response = await api.post<AuthResponse>("/login", data);
		return response.data;
	},

	// Keep temporary compatibility with existing call sites.
	autenticate(data: LoginPayload) {
		return this.authenticate(data);
	},

	setLoggedUser(data: AuthResponse) {
		const payload: SavedAuthUser = {
			accessToken: data.accessToken,
			user: data.user,
		};
		localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
	},

	getLoggedUser(): SavedAuthUser | null {
		const loggedUser = localStorage.getItem(STORAGE_KEY);

		if (!loggedUser) {
			return null;
		}

		try {
			return JSON.parse(loggedUser) as SavedAuthUser;
		} catch {
			localStorage.removeItem(STORAGE_KEY);
			return null;
		}
	},

	logout() {
		localStorage.removeItem(STORAGE_KEY);
	},
};

export default authService;
