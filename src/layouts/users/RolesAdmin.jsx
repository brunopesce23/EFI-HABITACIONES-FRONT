import { useEffect, useState, useContext } from "react";
import { AuthContext } from "../../context/AuthContext";

const API = import.meta.env.VITE_API_URL || "http://localhost:3000";

export default function RolesAdmin() {
  const { user } = useContext(AuthContext);
  const isAdmin = user?.rol === "admin";
  const token = localStorage.getItem("token");
  const [usuarios, setUsuarios] = useState([]);
  const [edit, setEdit] = useState({}); // id -> rol nuevo

  useEffect(() => {
    if (!token) return;
    fetch(`${API}/usuarios`, { headers: { Authorization: `Bearer ${token}` } })
      .then(r => r.json())
      .then(d => setUsuarios(d.data || []))
      .catch(() => {});
  }, [token]);

  if (!isAdmin) return <p style={{padding:16}}>No autorizado</p>;

  const onSelect = (id, rol) => setEdit(prev => ({ ...prev, [id]: rol }));

  const guardar = async (id) => {
    const rol = edit[id];
    if (!rol) return;
    const res = await fetch(`${API}/usuarios/${id}/rol`, {
      method: "PUT",
      headers: {
        "Content-Type":"application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ rol })
    });
    const data = await res.json();
    if (res.ok) {
      setUsuarios(u => u.map(x => x.id === id ? { ...x, rol } : x));
      const { [id]:_, ...rest } = edit;
      setEdit(rest);
      alert("Rol actualizado");
    } else {
      alert(data.message || "Error al actualizar rol");
    }
  };

  return (
    <div style={{padding:16}}>
      <h2>Gestión de Roles</h2>
      <table border="1" cellPadding="6" style={{borderCollapse:"collapse", width:"100%"}}>
        <thead>
          <tr>
            <th>ID</th><th>Nombre</th><th>Email</th><th>Rol actual</th><th>Cambiar a</th><th>Acción</th>
          </tr>
        </thead>
        <tbody>
          {usuarios.map(u => (
            <tr key={u.id}>
              <td>{u.id}</td>
              <td>{u.nombre}</td>
              <td>{u.email}</td>
              <td>{u.rol}</td>
              <td>
                <select
                  value={edit[u.id] ?? u.rol}
                  onChange={(e)=>onSelect(u.id, e.target.value)}
                >
                  <option value="cliente">cliente</option>
                  <option value="moderador">moderador</option>
                  <option value="admin">admin</option>
                </select>
              </td>
              <td>
                <button
                  onClick={()=>guardar(u.id)}
                  disabled={(edit[u.id] ?? u.rol) === u.rol}
                >
                  Guardar
                </button>
              </td>
            </tr>
          ))}
          {usuarios.length === 0 && (
            <tr><td colSpan="6">Sin usuarios</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
