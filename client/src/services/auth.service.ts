import { fetchClient } from "../api/fetchClient";
import type {
  User,
  RegisterCredentials,
  LoginCredentials,
} from "../types/auth";

export const AuthService = {
  register: (user: RegisterCredentials) => {
    return fetchClient<User>("/auth/register", {
      method: "POST",
      body: user,
    });
  },

  login: (user: LoginCredentials) => {
    return fetchClient<User>("/auth/login", {
      method: "POST",
      body: user,
    });
  },

  logout: () => {
    return fetchClient<void>("/auth/logout", {
      method: "POST",
    });
  },

  // Metodo verifyToken sirve para recuperar la sesion al recargar la pagina
  verifyToken: () => {
    return fetchClient<User>("/auth/verify", {
      method: "GET",
    });
  },
};
