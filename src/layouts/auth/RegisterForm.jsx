import { useContext } from "react"
import { AuthContext } from "../../context/AuthContext"
import { Formik, Form, Field, ErrorMessage } from "formik"
import * as Yup from "yup"
import { InputText } from "primereact/inputtext"
import { InputNumber } from "primereact/inputnumber"
import { Password } from "primereact/password"
import { Card } from "primereact/card"
import { Button } from "primereact/button"

const RegisterForm = () => {
  const { register } = useContext(AuthContext)

  const initialValues = {
    nombre: "",
    email: "",
    password: "",
    edad: null,
  }

  const validationSchema = Yup.object({
    nombre: Yup.string().trim().required("Campo requerido"),
    email: Yup.string().email("Email inválido").required("Campo requerido"),
    password: Yup.string().min(6, "Mínimo 6 caracteres").required("Campo requerido"),
    edad: Yup.number()
      .typeError("Debe ser un número")
      .integer("Debe ser entero")
      .min(1, "Mínimo 1")
      .max(120, "Máximo 120")
      .required("Campo requerido"),
  })

  const onSubmit = async (values) => {
    await register(values)
  }

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <Card className="w-full max-w-md shadow-2xl login-card" title="Registrarse">
        <p className="text-muted mb-5 text-center">
          Creá tu cuenta para empezar a usar el panel
        </p>
        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={onSubmit}
        >
          {({ values, setFieldValue }) => (
            <Form className="space-y-4 text-left">
              <div className="field">
                <label htmlFor="nombre" className="field-label">Nombre</label>
                <div className="p-input-icon-left w-full">
                  <i className="pi pi-user" />
                  <Field name="nombre">
                    {({ field, meta }) => (
                      <InputText
                        id="nombre"
                        {...field}
                        placeholder="Tu nombre"
                        className={`w-full ${meta.touched && meta.error ? "p-invalid" : ""}`}
                      />
                    )}
                  </Field>
                </div>
                <ErrorMessage name="nombre" component="small" className="p-error" />
              </div>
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
              <div className="field">
                <label htmlFor="password" className="field-label">Contraseña</label>
                <div className="p-input-icon-left w-full">
                  <i className="pi pi-lock" />
                  <Field name="password">
                    {({ field, meta }) => (
                      <Password
                        id="password"
                        value={field.value}
                        onChange={(e) => setFieldValue("password", e.target.value)}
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
              <div className="field">
                <label htmlFor="edad" className="field-label">Edad</label>
                <InputNumber
                  id="edad"
                  value={values.edad}
                  onValueChange={(e) => setFieldValue("edad", e.value)}
                  placeholder="25"
                  min={1}
                  max={120}
                  className="w-full"
                  inputClassName="w-full h-[44px]"
                  useGrouping={false}
                />
                <ErrorMessage name="edad" component="small" className="p-error" />
              </div>
              <Button
                type="submit"
                label="Registrarse"
                icon="pi pi-user-plus"
                className="w-full !mt-2"
              />
            </Form>
          )}
        </Formik>
      </Card>
    </div>
  )
}

export default RegisterForm
