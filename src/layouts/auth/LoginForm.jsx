import { useContext } from "react"
import { AuthContext } from "../../context/AuthContext"
import { Formik, Form, Field, ErrorMessage } from "formik"
import * as Yup from "yup"
import { InputText } from "primereact/inputtext"
import { Password } from "primereact/password"
import { Card } from "primereact/card"
import { Button } from "primereact/button"

const LoginForm = () => {
  const { login } = useContext(AuthContext)

  const initialValuesUser = { email: "", password: "" }

  const validationSchemaUser = Yup.object({
    email: Yup.string().email("Email inválido").required("Campo requerido"),
    password: Yup.string().required("Campo requerido"),
  })

  const onSubmitLogin = async (values) => {
    await login(values)
  }

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <Card className="w-full max-w-md shadow-2xl login-card">
        <div className="text-center">
          <h2 className="text-2xl font-semibold mb-1">Iniciar sesión</h2>
          <p className="text-muted mb-5">Accedé con tu cuenta para continuar</p>
        </div>

        <Formik
          initialValues={initialValuesUser}
          validationSchema={validationSchemaUser}
          onSubmit={onSubmitLogin}
        >
          <Form className="space-y-4 text-left">
            {/* EMAIL */}
            <div className="field">
              <label htmlFor="email" className="field-label">Email</label>
              <div className="p-input-icon-left w-full">
                <i className="pi pi-envelope" />
                <Field name="email">
                  {({ field, meta }) => (
                    <InputText
                      id="email"
                      {...field}
                      placeholder="tu@email.com"
                      className={`w-full ${meta.touched && meta.error ? "p-invalid" : ""}`}
                    />
                  )}
                </Field>
              </div>
              <ErrorMessage name="email" component="small" className="p-error" />
            </div>

            {/* PASSWORD */}
            <div className="field">
              <label htmlFor="password" className="field-label">Contraseña</label>
              <div className="p-input-icon-left w-full">
                <i className="pi pi-lock" />
                <Field name="password">
                  {({ field, meta }) => (
                    <Password
                      id="password"
                      {...field}
                      toggleMask
                      feedback={false}
                      placeholder="••••••••"
                      inputClassName={`w-full ${meta.touched && meta.error ? "p-invalid" : ""}`}
                      className="w-full"
                    />
                  )}
                </Field>
              </div>
              <ErrorMessage name="password" component="small" className="p-error" />
            </div>

            {/* SUBMIT */}
            <Button
              type="submit"
              label="Iniciar sesión"
              icon="pi pi-sign-in"
              className="w-full !mt-2"
            />
          </Form>
        </Formik>
      </Card>
    </div>
  )
}

export default LoginForm
