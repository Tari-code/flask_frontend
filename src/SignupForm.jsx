import React, { useState } from "react";

export default function SignupForm() {
  const [formData, setFormData] = useState({
    username: "",
    password: ""
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");
    setLoading(true);

    try {
      const response = await fetch(
        "https://flask-backend-cep1.onrender.com/register",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData)
        }
      );

      // If backend didn’t respond with 200 OK
      if (!response.ok) {
        let errData = {};
        try {
          errData = await response.json();
        } catch {
          errData = { message: "Unknown server error ❌" };
        }
        throw new Error(errData.message || "Request failed");
      }

      const data = await response.json();
      setMessage(data.message); // ✅ Success
    } catch (err) {
      // Catch network/CORS/other errors
      setError(
        err.message.includes("Failed to fetch")
          ? "⚠️ Could not reach backend. Check CORS or server status."
          : err.message
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-4 w-64 mx-auto mt-10"
    >
      <input
        type="text"
        name="username"
        placeholder="Username"
        value={formData.username}
        onChange={handleChange}
        className="border p-2 rounded"
        required
      />

      <input
        type="password"
        name="password"
        placeholder="Password"
        value={formData.password}
        onChange={handleChange}
        className="border p-2 rounded"
        required
      />

      <button
        type="submit"
        disabled={loading}
        className={`p-2 rounded text-white ${
          loading ? "bg-gray-400" : "bg-blue-500 hover:bg-blue-600"
        }`}
      >
        {loading ? "Registering..." : "Register"}
      </button>

      {message && <p className="text-green-600">{message}</p>}
      {error && <p className="text-red-600">{error}</p>}
    </form>
  );
}
