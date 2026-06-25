import React, { useState, useEffect } from "react";
import api from "../api/axios";
import Navbar from "../components/Navbar";
import Swal from "sweetalert2";

export default function ProfilePage() {
  const [form, setForm] = useState({ name: "", email: "" });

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
    Swal.fire({
      title: 'Memperbarui profil...',
      allowOutsideClick: false,
      didOpen: () => {
        Swal.showLoading();
      }
    });
    try {
      await api.put("/auth/profile", form);
      Swal.fire({
        icon: "success",
        title: "Berhasil",
        text: "Profil Anda berhasil diperbarui!",
        confirmButtonColor: "#008F5D",
        borderRadius: "2rem"
      });
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Gagal",
        text: err.response?.data?.message || "Gagal memperbarui profil",
        confirmButtonColor: "#008F5D"
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-tr from-[#E8F5F1] via-white to-[#F1FAF6] font-sans flex flex-col">
      <Navbar />
      
      <div className="flex-grow flex items-center justify-center py-12 px-6">
        <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-2xl shadow-[#006341]/5 w-full max-w-md border border-green-100 transition-all hover:shadow-3xl hover:border-[#008F5D]/20">
          <div className="text-center mb-8">
            <span className="text-[10px] font-black text-[#008F5D] bg-[#F1FAF6] border border-green-100 px-3.5 py-1.5 rounded-full uppercase tracking-widest">Pengaturan Akun</span>
            <h1 className="text-3xl font-black text-[#006341] mt-4">Profil Saya</h1>
            <p className="text-gray-400 text-sm mt-2 font-medium">Update data kredensial admin Anda.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-[10px] font-black text-[#006341] uppercase tracking-widest mb-2 ml-1">Nama Lengkap</label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Nama"
                className="w-full p-4 bg-gray-50 border border-gray-200 rounded-2xl outline-none focus:ring-2 focus:ring-[#008F5D] focus:bg-white focus:border-transparent transition-all text-gray-700 font-medium"
                required
              />
            </div>
            <div>
              <label className="block text-[10px] font-black text-[#006341] uppercase tracking-widest mb-2 ml-1">Alamat Email</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Email"
                className="w-full p-4 bg-gray-50 border border-gray-200 rounded-2xl outline-none focus:ring-2 focus:ring-[#008F5D] focus:bg-white focus:border-transparent transition-all text-gray-700 font-medium"
                required
              />
            </div>
            <button type="submit" className="w-full bg-[#008F5D] hover:bg-[#006341] text-white py-4 rounded-2xl font-black text-sm tracking-wide transition-all shadow-lg shadow-green-100 cursor-pointer">
              Simpan Perubahan
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
