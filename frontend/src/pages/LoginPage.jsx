import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import InputField from "../components/InputField";
import Navbar from "../components/Navbar";

export default function LoginPage() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/auth/login", form);
      localStorage.setItem("token", res.data.token);
      setMessage("Login berhasil!");
      navigate("/dashboard");
    } catch (err) {
      setMessage(err.response?.data?.message || "Email atau password salah");
    }
  };

  return (
    <div className="min-h-screen bg-[#F1FAF6] font-sans">
      <Navbar />
      <div className="flex flex-col items-center justify-center py-20 px-6">
        <div className="bg-white p-10 rounded-[2rem] shadow-xl w-full max-w-md border border-green-50">
          <div className="text-center mb-8">
            <img src="/images/yys.jpeg" alt="Logo" className="w-16 h-16 mx-auto rounded-full mb-4 shadow-sm" />
            <h1 className="text-2xl font-bold text-[#006341]">Admin Login</h1>
            <p className="text-sm text-gray-500">Silakan masuk ke dashboard yayasan</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <InputField label="Email" type="email" name="email" value={form.email} onChange={handleChange} />
            <InputField label="Password" type="password" name="password" value={form.password} onChange={handleChange} />
            
            <button className="w-full bg-[#008F5D] text-white py-3 rounded-xl font-bold hover:bg-[#006341] transition-all shadow-lg shadow-green-100 mt-4">
              Masuk Sekarang
            </button>
          </form>

          {message && (
            <div className={`mt-6 text-center text-sm p-3 rounded-lg ${message.includes('berhasil') ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-600'}`}>
              {message}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}