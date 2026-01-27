import React, { useState, useEffect } from "react";
import api from "../api/axios";
import Navbar from "../components/Navbar";

export default function ProfilePage() {
  const [form, setForm] = useState({ name: "", email: "" });
  const [message, setMessage] = useState("");

  const fetchProfile = async () => {
    try {
      const res = await api.get("/auth/profile");
      setForm(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.put("/auth/profile", form);
      setMessage("Profil berhasil diperbarui");
    } catch (err) {
      setMessage(err.response?.data?.message || "Gagal memperbarui profil");
    }
  };

  return (
    <div>
      <Navbar />
      <div className="p-6">
        <h1 className="text-xl font-bold mb-4">Profil Saya</h1>
        <form onSubmit={handleSubmit} className="w-80">
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Nama"
            className="border p-2 mb-2 rounded w-full"
          />
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Email"
            className="border p-2 mb-2 rounded w-full"
          />
          <button type="submit" className="bg-green-600 text-white px-3 py-2 rounded">
            Update Profil
          </button>
        </form>
        {message && <p className="mt-2 text-sm text-gray-600">{message}</p>}
      </div>
    </div>
  );
}
