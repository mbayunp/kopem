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

  const handleDemoLogin = async () => {
    setLoading(true);
    const demoCreds = { email: "admin@alkhairiyah.com", password: "admin123" };
    setForm(demoCreds);
    try {
      const res = await api.post("/auth/login", demoCreds);
      localStorage.setItem("token", res.data.token);

      Swal.fire({
        icon: "success",
        title: "Login Demo Berhasil",
        text: "Masuk otomatis sebagai Admin Demo!",
        timer: 1500,
        showConfirmButton: false,
      });

      setTimeout(() => navigate("/dashboard"), 1200);
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Login Gagal",
        text: err.response?.data?.message || "Terjadi kesalahan.",
        confirmButtonColor: "#008F5D",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-tr from-[#E8F5F1] via-white to-[#F1FAF6] font-sans flex flex-col">
      <Navbar />
      
      <div className="flex-grow flex flex-col items-center justify-center py-12 px-6">
        <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-2xl shadow-[#006341]/5 w-full max-w-md border border-green-100 transition-all duration-300 hover:shadow-3xl hover:border-[#008F5D]/25">
          
          <div className="text-center mb-8">
            <div className="inline-block p-1.5 bg-gradient-to-br from-[#008F5D] to-[#006341] rounded-full shadow-lg mb-4">
              <img 
                src="/images/yys.jpeg" 
                alt="Logo Yayasan" 
                className="w-20 h-20 rounded-full object-cover border-2 border-white" 
                onError={(e) => { e.target.src = "https://placehold.co/100x100?text=YYS"; }}
              />
            </div>
            <h1 className="text-3xl font-black text-[#006341] tracking-tight">Admin Login</h1>
            <p className="text-gray-400 mt-2 text-sm font-medium">
              Panel Kendali Yayasan Hidayatul Mubtadiin
            </p>
          </div>

          {/* Tombol Demo Akun - Menonjol */}
          <button 
            type="button"
            onClick={handleDemoLogin}
            disabled={loading}
            className="w-full mb-6 bg-amber-400 hover:bg-amber-500 text-[#006341] py-4 rounded-2xl font-extrabold text-sm tracking-wide transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 cursor-pointer border border-amber-300"
          >
            🔑 Masuk Akun Demo (Otomatis)
          </button>

          <div className="flex items-center gap-3 mb-6">
            <div className="h-px grow bg-gray-200"></div>
            <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Atau Manual</span>
            <div className="h-px grow bg-gray-200"></div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-[10px] font-black text-[#006341] uppercase tracking-widest mb-2 ml-1">
                Alamat Email
              </label>
              <input 
                type="email" 
                name="email"
                required
                placeholder="admin@alkhairiyah.com"
                className="w-full p-4 bg-gray-50 border border-gray-200 rounded-2xl outline-none focus:ring-2 focus:ring-[#008F5D] focus:bg-white focus:border-transparent transition-all text-gray-700 font-medium"
                value={form.email}
                onChange={handleChange}
              />
            </div>

            <div>
              <label className="block text-[10px] font-black text-[#006341] uppercase tracking-widest mb-2 ml-1">
                Kata Sandi
              </label>
              <input 
                type="password" 
                name="password"
                required
                placeholder="••••••••"
                className="w-full p-4 bg-gray-50 border border-gray-200 rounded-2xl outline-none focus:ring-2 focus:ring-[#008F5D] focus:bg-white focus:border-transparent transition-all text-gray-700 font-medium"
                value={form.password}
                onChange={handleChange}
              />
            </div>
            
            <button 
              disabled={loading}
              className={`w-full bg-[#008F5D] text-white py-4 rounded-2xl font-bold text-lg hover:bg-[#006341] transition-all shadow-xl shadow-green-100 flex items-center justify-center gap-2 cursor-pointer ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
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