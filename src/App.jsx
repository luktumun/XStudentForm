import React,{ useState } from "react";

const initialValues = {
  name: "",
  username: "",
  email: "",
  password: "",
  college: "",
  address: "",
};

function validateField(field, value) {
  switch (field) {
    case "name":
    case "college":
    case "address":
      return value.trim() ? "" : `${field[0].toUpperCase()}${field.slice(1)} is required`;
    case "username":
      return value && !/^[a-z]+$/.test(value)
        ? "Username must be lowercase only"
        : "";
    case "email":
      return value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
        ? "Enter a valid email address"
        : "";
    case "password":
      return value && value.length < 8
        ? "Password must be at least 8 characters"
        : "";
    default:
      return "";
  }
}

const fields = [
  { name: "name", label: "Name", type: "text" },
  { name: "username", label: "Username", type: "text" },
  { name: "email", label: "Email", type: "email" },
  { name: "password", label: "Password", type: "password" },
  { name: "college", label: "College", type: "text" },
  { name: "address", label: "Address", type: "text" },
];

export default function App() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    if (submitted || errors[name]) {
      setErrors((current) => ({ ...current, [name]: validateField(name, value) }));
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
    const nextErrors = Object.fromEntries(
      fields.map(({ name }) => [name, validateField(name, values[name])]),
    );
    setErrors(nextErrors);
    if (Object.values(nextErrors).every((error) => !error)) {
      window.alert("Form submitted successfully.");
    }
  }

  return (
    <main className="form-card">
      <h1>Student Registration Form</h1>
      <form onSubmit={handleSubmit} noValidate>
        {fields.map(({ name, label, type }) => (
          <div className="form-field" key={name}>
            <label htmlFor={name}>{label}</label>
            <input
              id={name}
              name={name}
              type={type}
              value={values[name]}
              onChange={handleChange}
              aria-invalid={Boolean(errors[name])}
              aria-describedby={errors[name] ? `${name}-error` : undefined}
            />
            {errors[name] && (
              <p className="error" id={`${name}-error`} role="alert">
                {errors[name]}
              </p>
            )}
          </div>
        ))}
        <button type="submit">Register</button>
      </form>
    </main>
  );
}
