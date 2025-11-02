import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const schema = Yup.object({
  email: Yup.string().email('Email inválido').required('Requerido'),
  password: Yup.string().min(4, 'Mínimo 4 caracteres').required('Requerido'),
});

export default function LoginForm() {
  const navigate = useNavigate();
  const { iniciarSesion } = useAuth(); // <- usamos el contexto, NO importamos services acá

  const initialValues = {
    email: 'admin@hotel.com',
    password: 'admin123',
  };

  const onSubmitLogin = async (values, { setSubmitting, setStatus }) => {
    setStatus(null);
    try {
      await iniciarSesion(values.email, values.password);
      navigate('/habitaciones'); // a donde quieras redirigir post-login
    } catch (err) {
      const msg = err?.response?.data?.message || 'Error al iniciar sesión';
      setStatus(msg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div style={{ maxWidth: 420, margin: '40px auto', padding: 16 }}>
      <h2>Ingresar</h2>
      <Formik initialValues={initialValues} validationSchema={schema} onSubmit={onSubmitLogin}>
        {({ isSubmitting, status }) => (
          <Form>
            <div style={{ marginBottom: 12 }}>
              <label>Email</label>
              <Field name="email" type="email" className="p-inputtext p-component" style={{ width: '100%', padding: 8 }} />
              <div style={{ color: 'crimson' }}><ErrorMessage name="email" /></div>
            </div>

            <div style={{ marginBottom: 12 }}>
              <label>Contraseña</label>
              <Field name="password" type="password" className="p-inputtext p-component" style={{ width: '100%', padding: 8 }} />
              <div style={{ color: 'crimson' }}><ErrorMessage name="password" /></div>
            </div>

            {status && <div style={{ color: 'crimson', marginBottom: 8 }}>{status}</div>}

            <button type="submit" className="p-button p-component" disabled={isSubmitting}>
              {isSubmitting ? 'Ingresando...' : 'Ingresar'}
            </button>
          </Form>
        )}
      </Formik>
      <p style={{ marginTop: 12, color: '#666' }}>
        Tip: admin <code>admin@hotel.com</code> / <code>admin123</code> para probar rápido.
      </p>
    </div>
  );
}
