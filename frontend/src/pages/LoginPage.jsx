import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api/axios";
import Navbar from "../components/Navbar";
import Swal from "sweetalert2"; // Import SweetAlert2

export default function LoginPage() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await api.post("/auth/login", form);
      localStorage.setItem("token", res.data.token);

      // Pop-up Berhasil
      Swal.fire({
        icon: "success",
        title: "Login Berhasil",
        text: "Selamat datang kembali, Admin!",
        timer: 2000,
        showConfirmButton: false,
        borderRadius: "2rem",
      });

      setTimeout(() => navigate("/dashboard"), 1500);
    } catch (err) {
      // Pop-up Gagal
      Swal.fire({
        icon: "error",
        title: "Login Gagal",
        text: err.response?.data?.message || "Email atau password salah. Silakan coba lagi.",
        confirmButtonColor: "#008F5D",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F1FAF6] font-sans flex flex-col">
      <Navbar />
      
      <div className="flex-grow flex flex-col items-center justify-center py-12 px-6">
        <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-2xl shadow-green-900/5 w-full max-w-md border border-green-50">
          
          <div className="text-center mb-10">
            <div className="inline-block p-1 bg-white rounded-full shadow-md mb-4">
              <img 
                src="/images/yys.jpeg" 
                alt="Logo Yayasan" 
                className="w-20 h-20 rounded-full object-cover" 
                onError={(e) => { e.target.src = "https://via.placeholder.com/80?text=YYS"; }}
              />
            </div>
            <h1 className="text-3xl font-black text-[#006341] tracking-tight">Admin Login</h1>
            <p className="text-gray-400 mt-2 text-sm font-medium">
              Panel Kendali Sistem Informasi Yayasan
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 ml-1">
                Alamat Email
              </label>
              <input 
                type="email" 
                name="email"
                required
                placeholder="admin@alkhairiyah.com"
                className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:ring-2 focus:ring-[#008F5D] focus:bg-white transition-all text-gray-700"
                value={form.email}
                onChange={handleChange}
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 ml-1">
                Kata Sandi
              </label>
              <input 
                type="password" 
                name="password"
                required
                placeholder="••••••••"
                className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:ring-2 focus:ring-[#008F5D] focus:bg-white transition-all text-gray-700"
                value={form.password}
                onChange={handleChange}
              />
            </div>
            
            <button 
              disabled={loading}
              className={`w-full bg-[#008F5D] text-white py-4 rounded-2xl font-bold text-lg hover:bg-[#006341] transition-all shadow-xl shadow-green-100 flex items-center justify-center gap-2 ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
            >
              {loading ? (
                <div className="h-5 w-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : "Masuk ke Dashboard"}
            </button>
          </form>

          <div className="mt-10 pt-6 border-t border-gray-50 text-center">
            <p className="text-gray-500 text-sm">
              Belum memiliki akses admin? <br />
              <Link to="/register" className="text-[#008F5D] font-black hover:underline inline-block mt-2">
                Daftar Akun Baru
              </Link>
            </p>
          </div>
        </div>
        
        <p className="mt-8 text-gray-400 text-xs">
          © 2026 Yayasan Hidayatul Mubtadiin Alkhairiyah. All rights reserved.
        </p>
      </div>
    </div>
  );
}