import React, { useState } from "react";

const Form = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    age: "",
    address: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    let newErrors = {};

    if (form.name === "") newErrors.name = "Name cannot be empty";
    else if (form.name.length < 3)
      newErrors.name = "Name must be at least 3 characters";

    if (form.email === "") newErrors.email = "Email cannot be empty";
    else if (!form.email.includes("@") || !form.email.includes("."))
      newErrors.email = "Email must contain @ and .";

    if (form.phone === "") newErrors.phone = "Phone cannot be empty";
    else if (isNaN(Number(form.phone)))
      newErrors.phone = "Phone must contain digits only";
    else if (form.phone.length !== 10)
      newErrors.phone = "Phone must be 10 digits";

    if (form.age === "") newErrors.age = "Age cannot be empty";
    else if (isNaN(Number(form.age))) newErrors.age = "Age must be a number";
    else if (Number(form.age) < 18 || Number(form.age) > 60)
      newErrors.age = "Age must be between 18-60";

    if (form.address === "") newErrors.address = "Address cannot be empty";
    else if (form.address.length < 5)
      newErrors.address = "Address must be at least 5 characters";

    if (form.password === "") newErrors.password = "Password cannot be empty";
    else if (form.password.length < 6)
      newErrors.password = "Password must be at least 6 characters";

    if (form.password !== form.confirmPassword)
      newErrors.confirmPassword = "Passwords do not match";

    setErrors(newErrors);

    return
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validate()) {
      alert("Form Submitted Successfully!");
      console.log(form);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-200 p-5">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-lg rounded-lg p-8 w-full max-w-md"
      >
        <h2 className="text-2xl font-bold text-center mb-5">Validation Form</h2>

        <label className="font-medium">Name</label>
        <input
          name="name"
          className="w-full border p-2 rounded mt-1"
          value={form.name}
          onChange={handleChange}
        />
        {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}

        <label className="font-medium mt-4 block">Email</label>
        <input
          name="email"
          className="w-full border p-2 rounded mt-1"
          value={form.email}
          onChange={handleChange}
        />
        {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}

        <label className="font-medium mt-4 block">Phone</label>
        <input
          name="phone"
          className="w-full border p-2 rounded mt-1"
          value={form.phone}
          onChange={handleChange}
        />
        {errors.phone && <p className="text-red-500 text-sm">{errors.phone}</p>}

        <label className="font-medium mt-4 block">Age</label>
        <input
          name="age"
          className="w-full border p-2 rounded mt-1"
          value={form.age}
          onChange={handleChange}
        />
        {errors.age && <p className="text-red-500 text-sm">{errors.age}</p>}

        <label className="font-medium mt-4 block">Address</label>
        <input
          name="address"
          placeholder="Address"
          className="w-full border p-2 rounded mt-1"
          value={form.address}
          onChange={handleChange}
        />
        {errors.address && (
          <p className="text-red-500 text-sm">{errors.address}</p>
        )}

        <label className="font-medium mt-4 block">Password</label>
        <input
          name="password"
          type="password"
          className="w-full border p-2 rounded mt-1"
          value={form.password}
          onChange={handleChange}
        />
        {errors.password && (
          <p className="text-red-500 text-sm">{errors.password}</p>
        )}

        <label className="font-medium mt-4 block">Confirm Password</label>
        <input
          name="confirmPassword"
          type="password"
          className="w-full border p-2 rounded mt-1"
          value={form.confirmPassword}
          onChange={handleChange}
        />
        {errors.confirmPassword && (
          <p className="text-red-500 text-sm">{errors.confirmPassword}</p>
        )}

        <button className="w-full bg-blue-600 text-white mt-6 py-2 rounded">
          Submit
        </button>
      </form>
    </div>
  );
};

export default Form;
