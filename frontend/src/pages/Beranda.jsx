import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';

const Beranda = () => {
  return (
    <div className="min-h-screen bg-white font-sans text-slate-800">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-[500px] flex items-center justify-center text-center bg-gradient-to-br from-[#E8F5F1] via-[#F1FAF6] to-white overflow-hidden py-16">
        {/* Soft background decor blurs */}
        <div className="absolute top-10 left-10 w-72 h-72 bg-[#008F5D]/5 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#006341]/5 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 max-w-5xl px-6 animate-fade-in">
          <span className="inline-block px-4 py-1.5 bg-[#008F5D]/10 text-[#008F5D] text-xs font-black rounded-full tracking-widest uppercase mb-4">
            Yayasan Pendidikan Islam Terpadu
          </span>
          <h1 className="text-5xl md:text-6xl font-black text-[#006341] mb-6 leading-tight tracking-tight">
            Yayasan Hidayatul Mubtadiin <br />
            <span className="bg-gradient-to-r from-[#008F5D] to-[#006341] bg-clip-text text-transparent">Alkhairiyah</span>
          </h1>
          <p className="text-lg md:text-xl text-[#006341]/80 font-medium mb-10 max-w-3xl mx-auto leading-relaxed">
            Membentuk Generasi Qurani, Cerdas, dan Berakhlaq Mulia Melalui Integrasi Ilmu Agama dan Ilmu Pengetahuan Umum
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <Link to="/artikel" className="w-full sm:w-auto">
              <button className="w-full sm:w-auto bg-[#008F5D] text-white px-10 py-4 rounded-2xl font-black text-sm hover:bg-[#006341] transition-all duration-300 shadow-xl shadow-green-200 cursor-pointer">
                📖 Baca Artikel Terbaru
              </button>
            </Link>
            <Link to="/kontak" className="w-full sm:w-auto">
              <button className="w-full sm:w-auto border border-[#008F5D]/30 text-[#008F5D] bg-white px-10 py-4 rounded-2xl font-black text-sm hover:bg-green-50/50 hover:border-[#008F5D] transition-all duration-300 shadow-sm cursor-pointer">
                📞 Hubungi Kami
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Section Tentang Yayasan */}
      <section className="max-w-7xl mx-auto -mt-10 mb-24 px-6 relative z-20">
        <div className="bg-white border border-green-100/60 rounded-[3rem] shadow-2xl shadow-[#006341]/5 p-8 md:p-12 hover:shadow-3xl hover:border-[#008F5D]/20 transition-all duration-500">
          {/* Header & Image Grid */}
          <div className="flex flex-col lg:flex-row gap-12 items-center mb-12">
            <div className="flex-1 space-y-6">
              <div className="h-1 w-16 bg-[#008F5D] rounded-full"></div>
              <h2 className="text-4xl font-black text-[#006341] tracking-tight">
                Tentang Yayasan
              </h2>
              <p className="text-slate-600 leading-relaxed text-base md:text-lg">
                Yayasan Hidayatul Mubtadiin Alkhairiyah adalah lembaga pendidikan Islam yang menaungi 
                MI Al-Khairiyah Kopem dan RA Al-Khairiyah Kopem. Berlokasi di Jl. Suryakencana Kopem No. 60, 
                Cianjur, kami berkomitmen memberikan pendidikan berkualitas dengan nilai-nilai Islam.
              </p>
              <div className="pt-2">
                <Link to="/mi" className="inline-block bg-[#F1FAF6] text-[#008F5D] border border-green-100 font-extrabold px-6 py-3 rounded-xl hover:bg-[#008F5D] hover:text-white transition-all text-sm">Pelajari Lebih Lanjut →</Link>
              </div>
            </div>
            <div className="flex-1 w-full relative">
              <div className="absolute -top-3 -right-3 w-full h-full bg-[#F1FAF6] rounded-3xl -z-10 border border-green-100/50"></div>
              <img 
                src="/images/yys.jpeg" 
                alt="Profil Yayasan Hidayatul Mubtadiin" 
                className="rounded-3xl shadow-lg w-full h-[320px] object-cover border-4 border-white"
                onError={(e) => { e.target.src = "https://placehold.co/800x600?text=Yayasan+Hidayatul+Mubtadiin"; }}
              />
            </div>
          </div>

          {/* Info Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pt-12 border-t border-gray-100">
            {/* Program */}
            <div className="space-y-4">
              <h3 className="text-[#006341] font-black text-xl flex items-center gap-2">
                <span className="p-2 bg-green-50 rounded-xl text-lg">📖</span> Program Unggulan
              </h3>
              <ul className="space-y-3 text-slate-600 text-sm font-medium">
                <li className="flex items-center gap-2">✓ Pendidikan Islam Terpadu</li>
                <li className="flex items-center gap-2">✓ Pembinaan Akhlaqul Karimah</li>
                <li className="flex items-center gap-2">✓ Tahfidz Al-Quran Terprogram</li>
              </ul>
            </div>

            {/* Fasilitas */}
            <div className="space-y-4">
              <h3 className="text-[#006341] font-black text-xl flex items-center gap-2">
                <span className="p-2 bg-green-50 rounded-xl text-lg">🎓</span> Fasilitas Lengkap
              </h3>
              <ul className="space-y-3 text-slate-600 text-sm font-medium">
                <li className="flex items-center gap-2">✓ Ruang Masjid & Perpustakaan</li>
                <li className="flex items-center gap-2">✓ Laboratorium Komputer Modern</li>
                <li className="flex items-center gap-2">✓ Area Bermain (Playground) Luas</li>
              </ul>
            </div>

            {/* Prestasi */}
            <div className="space-y-4">
              <h3 className="text-[#006341] font-black text-xl flex items-center gap-2">
                <span className="p-2 bg-green-50 rounded-xl text-lg">🏆</span> Prestasi Unggul
              </h3>
              <ul className="space-y-3 text-slate-600 text-sm font-medium">
                <li className="flex items-center gap-2">✓ Penghargaan Sekolah Terfavorit</li>
                <li className="flex items-center gap-2">✓ Juara Lomba Tahfidz Tingkat Kab.</li>
                <li className="flex items-center gap-2">✓ Lulusan Berprestasi di MI & RA</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Beranda;