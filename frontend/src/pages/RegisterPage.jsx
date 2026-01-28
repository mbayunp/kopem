import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api/axios";

export default function RegisterPage() {
  const [form, setForm] = useState({ 
    name: "", 
    email: "", 
    password: "", 
    confPassword: "" // Tambahkan konfirmasi password sesuai controller backend
  });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError(""); 
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confPassword) {
      return setError("Konfirmasi password tidak cocok!");
    }

    try {
      await api.post("/auth/register", form);
      setMessage("Register berhasil! Mengalihkan ke login...");
      setTimeout(() => navigate("/login"), 2000);
    } catch (err) {
      setError(err.response?.data?.message || "Terjadi kesalahan");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#F1FAF6] px-4">
      <div className="bg-white p-8 rounded-3xl shadow-sm border border-green-50 w-full max-w-md">
        <h1 className="text-2xl font-bold text-[#006341] mb-2 text-center">Daftar Akun</h1>
        <p className="text-gray-500 text-sm text-center mb-6">Yayasan Hidayatul Mubtadiin Alkhairiyah</p>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nama Lengkap</label>
            <input 
              type="text" name="name" 
              className="w-full p-3 border rounded-xl outline-none focus:ring-2 focus:ring-[#008F5D]"
              value={form.name} onChange={handleChange} required 
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input 
              type="email" name="email" 
              className="w-full p-3 border rounded-xl outline-none focus:ring-2 focus:ring-[#008F5D]"
              value={form.email} onChange={handleChange} required 
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input 
              type="password" name="password" 
              className="w-full p-3 border rounded-xl outline-none focus:ring-2 focus:ring-[#008F5D]"
              value={form.password} onChange={handleChange} required 
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Konfirmasi Password</label>
            <input 
              type="password" name="confPassword" 
              className="w-full p-3 border rounded-xl outline-none focus:ring-2 focus:ring-[#008F5D]"
              value={form.confPassword} onChange={handleChange} required 
            />
          </div>

          {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
          {message && <p className="text-green-600 text-xs mt-1">{message}</p>}

          <button className="bg-[#008F5D] text-white py-3 w-full rounded-xl mt-4 font-bold hover:bg-[#006341] transition-all">
            Daftar Sekarang
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-600">
          Sudah punya akun? <Link to="/login" className="text-[#008F5D] font-bold">Login</Link>
        </p>
      </div>
    </div>
  );
}
  