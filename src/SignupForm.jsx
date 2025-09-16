import React, { useState } from "react";

export default function SignupForm() {
  const [formData, setFormData] = useState({
    username: "",
    password: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const response = await fetch("https://flask-backend-cep1.onrender.com", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData)
    });

    const data = await response.json();
    alert(data.message);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-4 w-64 mx-auto mt-10"
    >
      <div className="relative">
  <input
    type="text"
    name="username"
    placeholder=" "
    value={formData.username}
    onChange={handleChange}
    className="peer border p-2 rounded w-full placeholder-transparent focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
    required
  />
  <label
    htmlFor="username"
    className="absolute left-2 top-2 text-gray-500 text-sm transition-all peer-placeholder-shown:top-2 peer-placeholder-shown:text-black-400 peer-placeholder-shown:text-base peer-focus:top-[-8px] peer-focus:text-blue-500 peer-focus:text-sm bg-white px-1"
  >
    Username
  </label>
</div>


      <input
        type="password"
        name="password"
        placeholder="Password"
        value={formData.password}
        onChange={handleChange}
        className="border p-2 rounded"
      />

      <button
        type="submit"
        className="bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
      >
        Register
      </button>
    </form>
  );
}
