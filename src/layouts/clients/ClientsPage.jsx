import { useEffect, useState } from 'react';
import { listClients, createClient, updateClient, deleteClient } from '../../services/clients';
import {
  normalizeDNI, isValidDNI, formatDNI,
  normalizeCellAR, isValidCellAR, formatCellAR
} from '../../utils/formatters';

export default function ClientsPage() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState('');

  // guardamos NORMALIZADO (solo dígitos)
  const [documento_identidad, setDoc] = useState('');
  const [telefono, setTel] = useState('');
  const [id_usuario, setUserId] = useState('');
  const [editId, setEditId] = useState(null);

  // errores UI
  const [eDni, setEDni] = useState('');
  const [eTel, setETel] = useState('');

  const cargar = async () => {
    setLoading(true); setMsg('');
    try {
      const res = await listClients();
      setRows(res.data || []);
    } catch (e) {
      setMsg(e?.response?.data?.message || 'Error al cargar clientes');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { cargar(); }, []);

  const onDocChange = (e) => {
    const digits = normalizeDNI(e.target.value).slice(0, 8);
    setDoc(digits);
    if (digits && !isValidDNI(digits)) setEDni('DNI inválido (7 u 8 dígitos)');
    else setEDni('');
  };

  const onTelChange = (e) => {
    const digits = normalizeCellAR(e.target.value).slice(0, 13);
    setTel(digits);
    if (digits && !isValidCellAR(digits)) setETel('Teléfono inválido');
    else setETel('');
  };

  const onSubmit = async (e) => {
    e.preventDefault(); setMsg('');

    const dniOk = isValidDNI(documento_identidad);
    const telOk = !telefono || isValidCellAR(telefono);

    if (!dniOk) { setEDni('DNI inválido (7 u 8 dígitos)'); return; }
    if (!telOk) { setETel('Teléfono inválido'); return; }

    try {
      if (editId) {
        await updateClient(editId, { documento_identidad, telefono });
        setEditId(null);
      } else {
        if (!id_usuario) {
          setMsg('Ingresá ID de usuario (rol cliente)');
          return;
        }
        await createClient({ documento_identidad, telefono, id_usuario: Number(id_usuario) });
      }
      setDoc(''); setTel(''); setUserId('');
      await cargar();
      setMsg('Guardado OK');
    } catch (e) {
      setMsg(e?.response?.data?.message || 'Error al guardar');
    }
  };

  const onEdit = (c) => {
    setEditId(c.id);
    setDoc(normalizeDNI(c.documento_identidad || ''));
    setTel(normalizeCellAR(c.telefono || ''));
  };

  const onDelete = async (id) => {
    if (!confirm('¿Eliminar cliente?')) return;
    try { await deleteClient(id); await cargar(); } catch(e) { setMsg('Error al eliminar'); }
  };

  return (
    <div className="page">
      <h2 className="h2">Clientes</h2>

      <form onSubmit={onSubmit} className="form-grid">
        <div>
          <input
            className="input"
            placeholder="DNI"
            value={formatDNI(documento_identidad)}
            onChange={onDocChange}
          />
          {eDni && <div style={{ color:'#ff8a8a', fontSize:12, marginTop:6 }}>{eDni}</div>}
        </div>

        <div>
          <input
            className="input"
            placeholder="Celular (ej: +54 9 351 ...)"
            value={formatCellAR(telefono)}
            onChange={onTelChange}
          />
          {eTel && <div style={{ color:'#ff8a8a', fontSize:12, marginTop:6 }}>{eTel}</div>}
        </div>

        {!editId && (
          <input
            className="input"
            type="number"
            placeholder="ID Usuario (rol cliente)"
            value={id_usuario}
            onChange={(e)=>setUserId(e.target.value)}
          />
        )}

        <button className="btn" type="submit">{editId ? 'Actualizar' : 'Crear'}</button>
      </form>

      {msg && <div className="notice">{msg}</div>}
      {loading ? <div>Cargando...</div> : (
        rows.length === 0 ? <div className="cardDesc">No hay clientes</div> : (
          <div className="tableWrap">
            <table className="table">
              <thead>
                <tr>
                  <th>ID</th><th>DNI</th><th>Teléfono</th><th>ID Usuario</th><th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {rows.map(c => (
                  <tr key={c.id}>
                    <td>{c.id}</td>
                    <td>{formatDNI(c.documento_identidad)}</td>
                    <td>{formatCellAR(c.telefono)}</td>
                    <td>{c.id_usuario}</td>
                    <td style={{ display:'flex', gap:8 }}>
                      <button className="btn secondary" onClick={()=>onEdit(c)} type="button">Editar</button>
                      <button className="btn danger" onClick={()=>onDelete(c.id)} type="button">Eliminar</button>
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
