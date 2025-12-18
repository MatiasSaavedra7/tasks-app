import {
  useState,
  useEffect,
  type ReactNode,
} from "react";
import { AuthContext } from "./AuthContext";
import { AuthService } from "../services/auth.service";
import type { User, LoginCredentials, RegisterCredentials} from "../types/auth";

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  // Limpiar los Errores despues de 5 segundos.
  useEffect(() => {
    if (errors.length > 0) {
      const timer = setTimeout(() => setErrors([]), 5000);
      return () => clearTimeout(timer);
    }
  }, [errors]);

  // Verificar el Token al cargar la pagina (Persistencia de la sesion)
  useEffect(() => {
    const checkLogin = async () => {
      try {
        const userFound = await AuthService.verifyToken();
        setUser(userFound);
        setIsAuthenticated(true);
      } catch (error) {
        setIsAuthenticated(false);
        setUser(null);
        if (error instanceof Error) {
          setErrors([error.message]);
        } else {
          setErrors(["An unknown error occurred"]);
        }
      } finally {
        setLoading(false);
      }
    };
    checkLogin();
  }, []);

  const signup = async (user: RegisterCredentials) => {
    try {
      const newUser = await AuthService.register(user);
      setUser(newUser);
      setIsAuthenticated(true);
    } catch (error) {
      if (error instanceof Error) {
        setErrors([error.message]);
      } else {
        setErrors(["An unknown error occurred"]);
      }
    }
  };

  const signin = async (values: LoginCredentials) => {
    try {
      const user = await AuthService.login(values);
      setUser(user);
      setIsAuthenticated(true);
    } catch (error) {
      if (error instanceof Error) {
        setErrors([error.message]);
      } else {
        setErrors(["An unknown error occurred"]);
      }
    }
  };

  const logout = async () => {
    try {
      await AuthService.logout();
    } catch (error) {
      console.error(error);
    }
    setUser(null);
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        loading,
        errors,
        signup,
        signin,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
};