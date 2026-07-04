import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

function Formpro2_hook() {
  const initialValues = {
    name: "",
    email: "",
    password: "",
  };

  const validationSchema = Yup.object({
    name: Yup.string().required("Name is required"),
    email: Yup.string()
      .email("Invalid email format")
      .required("Email is required"),
    password: Yup.string()
      .min(6, "Password must be 6 characters")
      .required("Password is required"),
  });

  const handleSubmit = (values) => {
    console.log("Form Data:", values);
    alert("Form Submitted Successfully!");
  };

  return (
    <div style={{ width: "400px", margin: "30px auto" }}>
      <h2>Formik Form Example</h2>

      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        <Form>
          {/* Name */}
          <div style={{ marginBottom: "10px" }}>
            <label>Name:</label>
            <Field type="text" name="name" />
            <p style={{ color: "red" }}>
              <ErrorMessage name="name" />
            </p>
          </div>

          {/* Email */}
          <div style={{ marginBottom: "10px" }}>
            <label>Email:</label>
            <Field type="email" name="email" />
            <p style={{ color: "red" }}>
              <ErrorMessage name="email" />
            </p>
          </div>

          {/* Password */}
          <div style={{ marginBottom: "10px" }}>
            <label>Password:</label>
            <Field type="password" name="password" />
            <p style={{ color: "red" }}>
              <ErrorMessage name="password" />
            </p>
          </div>

          <button type="submit">Submit</button>
        </Form>
      </Formik>
    </div>
  );
}

export default Formpro2_hook;
