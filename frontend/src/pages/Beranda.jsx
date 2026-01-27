import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';

const Beranda = () => {
  return (
    <div className="min-h-screen bg-white font-sans text-slate-800">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-[450px] flex items-center justify-center text-center bg-[#E8F5F1]">
        <div className="relative z-10 max-w-5xl px-6">
          <h1 className="text-5xl md:text-6xl font-extrabold text-[#006341] mb-6 leading-tight">
            Yayasan Hidayatul Mubtadiin <br /> Alkhairiyah
          </h1>
          <p className="text-xl md:text-2xl text-[#006341] font-medium mb-10 max-w-3xl mx-auto">
            Lembaga Pendidikan Islam Terpadu yang Membentuk Generasi Qurani dan Berakhlaq Mulia
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-5">
            <Link to="/artikel">
              <button className="w-full sm:w-auto bg-[#008F5D] text-white px-10 py-3.5 rounded-lg font-bold hover:bg-[#006341] transition-all shadow-lg shadow-green-200">
                Baca Artikel Terbaru
              </button>
            </Link>
            <Link to="/kontak">
              <button className="w-full sm:w-auto border-2 border-[#008F5D] text-[#008F5D] bg-white px-10 py-3.5 rounded-lg font-bold hover:bg-green-50 transition-all">
                Hubungi Kami
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Section Tentang Yayasan */}
      <section className="max-w-7xl mx-auto -mt-12 mb-24 px-6 relative z-20">
        <div className="bg-white border border-slate-100 rounded-[2.5rem] shadow-xl p-8 md:p-12">
          {/* Header & Image Grid */}
          <div className="flex flex-col lg:flex-row gap-12 items-center mb-12">
            <div className="flex-1">
              <h2 className="text-4xl font-bold text-[#006341] mb-6 tracking-tight">
                Tentang Yayasan
              </h2>
              <p className="text-slate-600 leading-relaxed text-lg">
                Yayasan Hidayatul Mubtadiin Alkhairiyah adalah lembaga pendidikan Islam yang menaungi 
                MI Al-Khairiyah Kopem dan RA Al-Khairiyah Kopem. Berlokasi di Jl. Suryakencana Kopem No. 60, 
                Cianjur, kami berkomitmen memberikan pendidikan berkualitas dengan nilai-nilai Islam.
              </p>
            </div>
            <div className="flex-1 w-full">
              <img 
                src="/images/yys.jpeg" 
                alt="Profil Yayasan Hidayatul Mubtadiin" 
                className="rounded-3xl shadow-lg w-full h-[350px] object-cover border-4 border-[#F1FAF6]"
              />
            </div>
          </div>

          {/* Info Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pt-12 border-t border-slate-100">
            {/* Program */}
            <div className="space-y-4">
              <h3 className="text-[#008F5D] font-bold text-xl flex items-center gap-2">
                Program Unggulan
              </h3>
              <ul className="space-y-3 text-slate-600">
                <li className="flex items-center gap-2">📖 Pendidikan Islam Terpadu</li>
                <li className="flex items-center gap-2">📖 Pembinaan Akhlaq</li>
                <li className="flex items-center gap-2">📖 Tahfidz Al-Quran</li>
              </ul>
            </div>

            {/* Fasilitas */}
            <div className="space-y-4">
              <h3 className="text-[#008F5D] font-bold text-xl flex items-center gap-2">
                Fasilitas
              </h3>
              <ul className="space-y-3 text-slate-600">
                <li className="flex items-center gap-2">🎓 Masjid & Perpustakaan</li>
                <li className="flex items-center gap-2">🎓 Laboratorium Komputer</li>
                <li className="flex items-center gap-2">🎓 Area Playground</li>
              </ul>
            </div>

            {/* Prestasi */}
            <div className="space-y-4">
              <h3 className="text-[#008F5D] font-bold text-xl flex items-center gap-2">
                Prestasi
              </h3>
              <ul className="space-y-3 text-slate-600">
                <li className="flex items-center gap-2">👥 Sekolah Terfavorit 2023</li>
                <li className="flex items-center gap-2">👥 Juara Lomba Tahfidz Kabupaten</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Beranda;