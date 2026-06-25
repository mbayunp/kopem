import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api/axios";

export default function RegisterPage() {
  // State untuk PIN Gate
  const [pin, setPin] = useState("");
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [pinError, setPinError] = useState("");

  // State untuk Form Registrasi
  const [form, setForm] = useState({ 
    name: "", 
    email: "", 
    password: "", 
    confPassword: "" 
  });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // Konfigurasi PIN Rahasia (Bisa Anda ganti sendiri)
  const SECRET_PIN = "1234"; 

  const handleVerifyPin = (e) => {
    e.preventDefault();
    if (pin === SECRET_PIN) {
      setIsUnlocked(true);
    } else {
      setPinError("PIN Rahasia Salah!");
      setPin("");
    }
  };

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
      setMessage("Registrasi berhasil! Mengalihkan...");
      setTimeout(() => navigate("/login"), 2000);
    } catch (err) {
      setError(err.response?.data?.message || "Terjadi kesalahan pada server");
    }
  };

  // --- TAMPILAN 1: PIN GATE (Jika terkunci) ---
  if (!isUnlocked) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-tr from-[#E8F5F1] via-white to-[#F1FAF6] px-4 font-sans">
        <div className="bg-white p-10 rounded-[2.5rem] shadow-2xl shadow-[#006341]/5 w-full max-w-sm text-center border border-green-100 transition-all hover:shadow-3xl hover:border-[#008F5D]/20">
          <div className="bg-[#F1FAF6] border border-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
            <span className="text-2xl">🔒</span>
          </div>
          <h2 className="text-2xl font-black text-[#006341] mb-2">Halaman Terkunci</h2>
          <p className="text-gray-500 text-sm mb-8 leading-relaxed">Masukkan PIN khusus pengurus untuk membuka akses pendaftaran.</p>
          
          <form onSubmit={handleVerifyPin} className="space-y-4">
            <input 
              type="password"
              placeholder="PIN"
              className="w-full p-4 bg-gray-50 border border-gray-200 rounded-2xl text-center text-2xl tracking-[0.5em] outline-none focus:ring-2 focus:ring-[#008F5D] focus:bg-white transition-all text-gray-700"
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              maxLength={4}
              required
            />
            {pinError && <p className="text-red-500 text-xs font-bold animate-shake">{pinError}</p>}
            <button className="w-full bg-[#008F5D] hover:bg-[#006341] text-white py-4 rounded-2xl font-bold transition-all shadow-lg shadow-green-100 cursor-pointer">
              Buka Akses
            </button>
          </form>
          <Link to="/login" className="inline-block mt-6 text-sm text-gray-400 hover:text-[#008F5D] font-bold">Kembali ke Login</Link>
        </div>
      </div>
    );
  }

  // --- TAMPILAN 2: FORM REGISTER (Jika sudah terbuka) ---
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-tr from-[#E8F5F1] via-white to-[#F1FAF6] px-4 font-sans">
      <div className="bg-white p-8 md:p-12 rounded-[3rem] shadow-2xl shadow-[#006341]/5 w-full max-w-md border border-green-100 animate-in fade-in zoom-in duration-300">
        <div className="text-center mb-8">
          <span className="text-[10px] font-black text-[#008F5D] bg-[#F1FAF6] border border-green-100 px-3 py-1 rounded-full uppercase tracking-widest">Akses Admin Terbuka</span>
          <h1 className="text-3xl font-black text-[#006341] mt-4">Buat Akun Baru</h1>
          <p className="text-gray-400 text-sm mt-2">Yayasan Hidayatul Mubtadiin Alkhairiyah</p>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-[10px] font-black text-[#006341] uppercase tracking-widest mb-2 ml-1">Nama Lengkap</label>
            <input 
              type="text" name="name" placeholder="Nama asli Anda"
              className="w-full p-4 bg-gray-50 border border-gray-200 rounded-2xl outline-none focus:ring-2 focus:ring-[#008F5D] focus:bg-white transition-all text-gray-700"
              value={form.name} onChange={handleChange} required 
            />
          </div>
          <div>
            <label className="block text-[10px] font-black text-[#006341] uppercase tracking-widest mb-2 ml-1">Email Resmi</label>
            <input 
              type="email" name="email" placeholder="admin@alkhairiyah.com"
              className="w-full p-4 bg-gray-50 border border-gray-200 rounded-2xl outline-none focus:ring-2 focus:ring-[#008F5D] focus:bg-white transition-all text-gray-700"
              value={form.email} onChange={handleChange} required 
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] font-black text-[#006341] uppercase tracking-widest mb-2 ml-1">Password</label>
              <input 
                type="password" name="password" placeholder="••••"
                className="w-full p-4 bg-gray-50 border border-gray-200 rounded-2xl outline-none focus:ring-2 focus:ring-[#008F5D] focus:bg-white transition-all text-gray-700"
                value={form.password} onChange={handleChange} required 
              />
            </div>
            <div>
              <label className="block text-[10px] font-black text-[#006341] uppercase tracking-widest mb-2 ml-1">Konfirmasi</label>
              <input 
                type="password" name="confPassword" placeholder="••••"
                className="w-full p-4 bg-gray-50 border border-gray-200 rounded-2xl outline-none focus:ring-2 focus:ring-[#008F5D] focus:bg-white transition-all text-gray-700"
                value={form.confPassword} onChange={handleChange} required 
              />
            </div>
          </div>

          {error && <p className="text-red-500 text-xs font-bold text-center">{error}</p>}
          {message && <p className="text-[#008F5D] text-xs font-bold text-center animate-pulse">{message}</p>}

          <button className="w-full bg-[#008F5D] hover:bg-[#006341] text-white py-4 rounded-2xl mt-4 font-bold text-lg transition-all shadow-xl shadow-green-100 cursor-pointer">
            Daftar Sekarang
          </button>
        </form>

        <p className="mt-8 text-center text-sm text-gray-500 font-medium">
          Sudah terdaftar? <Link to="/login" className="text-[#008F5D] font-extrabold hover:underline">Masuk di sini</Link>
        </p>
      </div>
    </div>
  );
}