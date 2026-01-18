import React, { useState } from "react";

function useForm({ initialValues, validate }) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const handleChange = (e) => {
    setValues({ ...values, [e.target.name]: e.target.value });
  };

  const handleBlur = async (e) => {
    setTouched({ ...touched, [e.target.name]: true });
    const validationErrors = await validate(values);
    setErrors(validationErrors);
  };

  const reset = () => {
    setValues(initialValues);
    setErrors({});
    setTouched({});
  };

  return { values, errors, touched, handleChange, handleBlur, reset };
}

export default function AdvancedFormHook() {
  const form = useForm({
    initialValues: { email: "" },
    validate: async (values) => {
      await new Promise((r) => setTimeout(r, 300));
      const errors = {};
      if (!values.email.includes("@")) {
        errors.email = "Invalid email";
      }
      return errors;
    },
  });

  return (
    <div>
      <input
        name="email"
        value={form.values.email}
        onChange={form.handleChange}
        onBlur={form.handleBlur}
        placeholder="Email"
      />
      {form.touched.email && form.errors.email && (
        <div style={{ color: "red" }}>{form.errors.email}</div>
      )}
      <br />
      <button onClick={form.reset}>Reset</button>
    </div>
  );
}
