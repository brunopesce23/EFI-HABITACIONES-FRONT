import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function Navbar() {
  const navigate = useNavigate();
  const { user, setUser } = useContext(AuthContext);
  const isAdmin = user?.rol === "admin";

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    navigate("/inicio-sesion", { replace: true });
  };

  return (
    <nav style={{display:"flex",gap:12,padding:12,borderBottom:"1px solid #2a2a2a",alignItems:"center"}}>
      <Link to="/">Inicio</Link>

      {!user && (
        <>
          <Link to="/inicio-sesion">Login</Link>
          <Link to="/registro">Registro</Link>
        </>
      )}

      {!!user && (
        <>
          <Link to="/productos">Productos</Link>
          <Link to="/usuarios">Usuarios</Link>
          {isAdmin && <Link to="/usuarios/roles">Panel Admin</Link>}
          <button onClick={handleLogout} style={{marginLeft:"auto"}}>Logout</button>
        </>
      )}
    </nav>
  );
}
