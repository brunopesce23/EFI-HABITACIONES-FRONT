import { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { getReservationsByUser, createReservation, cancelReservation } from '../../services/reservations';
import { getRooms } from '../../services/rooms';

export default function MyReservations() {
  const { user } = useContext(AuthContext);
  const myUserId = user?.id;

  const [rows, setRows] = useState([]);
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState('');

  const [id_habitacion, setHabitacion] = useState('');
  const [fecha_inicio, setInicio] = useState('');
  const [fecha_fin, setFin] = useState('');

  const cargar = async () => {
    if (!myUserId) return;
    setLoading(true); setMsg('');
    try {
      const res = await getReservationsByUser(myUserId);
      setRows(res.data || []);
      const r = await getRooms();
      setRooms((r.data || []).filter(x => x.disponible));
    } catch (e) {
      setMsg(e?.response?.data?.message || 'Error al cargar');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { cargar(); }, [myUserId]);

  const crear = async (e) => {
    e.preventDefault(); setMsg('');
    try {
      await createReservation({ id_habitacion: Number(id_habitacion), fecha_inicio, fecha_fin });
      setHabitacion(''); setInicio(''); setFin('');
      await cargar();
      setMsg('Reserva creada');
    } catch (e) {
      setMsg(e?.response?.data?.message || 'Error al crear reserva');
    }
  };

  const cancelar = async (id) => {
    if (!confirm('¿Cancelar reserva?')) return;
    try { await cancelReservation(id); await cargar(); } catch(e){ setMsg('Error al cancelar'); }
  };

  return (
    <div className="page">
      <h2 className="h2">Mis reservas</h2>

      <form onSubmit={crear} className="form-grid">
        <select className="select" value={id_habitacion} onChange={(e)=>setHabitacion(e.target.value)}>
          <option value="">Habitación disponible...</option>
          {rooms.map(r => (
            <option key={r.id} value={r.id}>
              #{r.numero_habitacion} - {r.tipo} (${Number(r.precio_noche).toFixed(2)}/noche)
            </option>
          ))}
        </select>
        <input className="input" type="date" value={fecha_inicio} onChange={(e)=>setInicio(e.target.value)} />
        <input className="input" type="date" value={fecha_fin} onChange={(e)=>setFin(e.target.value)} />
        <button className="btn" type="submit">Reservar</button>
      </form>

      {msg && <div className="notice">{msg}</div>}
      {loading ? <div>Cargando...</div> : (
        rows.length === 0 ? <div className="cardDesc">No tenés reservas</div> : (
          <div className="tableWrap">
            <table className="table">
              <thead>
                <tr>
                  <th>ID</th><th>Hab</th><th>Inicio</th><th>Fin</th><th>Total</th><th>Estado</th><th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {rows.map(r => (
                  <tr key={r.id}>
                    <td>{r.id}</td>
                    <td>#{r.habitacion?.numero_habitacion} ({r.habitacion?.tipo})</td>
                    <td>{r.fecha_inicio}</td>
                    <td>{r.fecha_fin}</td>
                    <td>${Number(r.total).toFixed(2)}</td>
                    <td>
                      {r.estado === 'confirmada'
                        ? <span className="badge ok">confirmada</span>
                        : <span className="badge warn">cancelada</span>}
                    </td>
                    <td>
                      {r.estado !== 'cancelada' && <button className="btn danger" onClick={()=>cancelar(r.id)} type="button">Cancelar</button>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )
      )}
    </div>
  );
}
