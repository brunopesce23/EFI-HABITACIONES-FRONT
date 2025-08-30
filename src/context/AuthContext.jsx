import { createContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { jwtDecode } from "jwt-decode";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();
  const API = import.meta.env.VITE_API_URL || "http://localhost:3000";

  const setAxiosAuth = (token) => {
    if (token) {
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    } else {
      delete axios.defaults.headers.common["Authorization"];
    }
  };

  const decodeUser = (token) => {
    try {
      const decoded = jwtDecode(token);
      if (!decoded.exp || decoded.exp * 1000 < Date.now()) return null;
      return {
        id: decoded.user.id,
        nombre: decoded.user.nombre,
        email: decoded.user.email,
        edad: decoded.user.edad,
        rol: decoded.user.rol
      };
    } catch {
      return null;
    }
  };

  useEffect(() => {
    axios.defaults.baseURL = API;
    const token = localStorage.getItem("token");
    if (!token) {
      setAxiosAuth(null);
      setUser(null);
      localStorage.removeItem("user");
      return;
    }
    const userLogued = decodeUser(token);
    if (userLogued) {
      setUser(userLogued);
      localStorage.setItem("user", JSON.stringify(userLogued));
      setAxiosAuth(token);
    } else {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      setAxiosAuth(null);
      setUser(null);
    }
  }, [API]);

  const login = async (credentials) => {
    try {
      const { data, status } = await axios.post("/auth/login", credentials, {
        headers: { "Content-Type": "application/json" }
      });
      if (status === 200 && data?.token) {
        const token = data.token;
        localStorage.setItem("token", token);
        setAxiosAuth(token);

        // si el back devuelve user, usalo; sino, decodificá
        const decodedUser = data.user ?? decodeUser(token);
        if (!decodedUser) {
          localStorage.removeItem("token");
          setAxiosAuth(null);
          alert("Token inválido o expirado");
          return;
        }
        setUser(decodedUser);
        localStorage.setItem("user", JSON.stringify(decodedUser));
        navigate("/", { replace: true });
      } else {
        alert("Credenciales incorrectas");
      }
    } catch (error) {
      const msg =
        error?.response?.data?.message ||
        "Hubo un error al iniciar sesión";
      alert(msg);
    }
  };

  const register = async (userData) => {
    try {
      const { status, data } = await axios.post("/auth/register", userData, {
        headers: { "Content-Type": "application/json" }
      });
      if (status === 201) {
        alert("Usuario creado exitosamente");
        navigate("/inicio-sesion");
      } else {
        alert(data?.message || "No se pudo crear el usuario");
      }
    } catch (error) {
      const msg =
        error?.response?.data?.message ||
        "Hubo un error al registrar el usuario";
      alert(msg);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setAxiosAuth(null);
    navigate("/inicio-sesion", { replace: true });
  };

  return (
    <AuthContext.Provider value={{ user, setUser, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
