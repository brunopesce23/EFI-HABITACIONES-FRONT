// src/layouts/rooms/RoomsPage.jsx
import { useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
// importá tus services de rooms si corresponde
// import { getRooms } from '../../services/rooms';

const useQuery = () => new URLSearchParams(useLocation().search);

export default function RoomsPage() {
  const q = useQuery();

  const ciudad = q.get('ciudad') || 'Río Cuarto, Córdoba, Argentina';
  const desde = q.get('desde') || '';
  const hasta = q.get('hasta') || '';
  const huespedes = Number(q.get('huespedes') || 1);

  const rango = useMemo(() => {
    if (!desde || !hasta) return 'Fechas: elegí un rango';
    return `Del ${desde} al ${hasta}`;
    // si querés, dale formato lindo con Intl.DateTimeFormat
  }, [desde, hasta]);

  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);

  // A futuro: podés pasar estos params al backend para filtrar
  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        // const res = await getRooms({ ciudad, desde, hasta, huespedes });
        // setRows(res.data || []);
        setRows([]); // placeholder si aún no integraste
      } finally {
        setLoading(false);
      }
    })();
  }, [ciudad, desde, hasta, huespedes]);

  return (
    <div className="page">
      <h2 className="h2">Habitaciones</h2>

      <div className="cardDesc" style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
        <span className="pill">{ciudad}</span>
        <span className="pill">{rango}</span>
        <span className="pill">{huespedes} huésped{huespedes > 1 ? 'es' : ''}</span>
      </div>

      {loading ? <div>Cargando...</div> : (
        rows.length === 0
          ? <div className="cardDesc">No hay resultados para este rango todavía (falta integrar filtro con backend).</div>
          : (
            <div className="gridCards">
              {rows.map(r => (
                <div key={r.id} className="card">
                  <div className="cardTitle">Hab. #{r.numero_habitacion} — {r.tipo}</div>
                  <div className="cardDesc">${Number(r.precio_noche).toFixed(2)} / noche</div>
                </div>
              ))}
            </div>
          )
      )}
    </div>
  );
}
