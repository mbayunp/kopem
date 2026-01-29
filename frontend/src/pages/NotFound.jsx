import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';

const NotFound = () => {
  return (
    <div className="min-h-screen bg-[#F1FAF6] font-sans flex flex-col">
      <Navbar />
      
      <main className="grow flex flex-col items-center justify-center px-6 py-20 text-center">
        {/* Ilustrasi Angka 404 */}
        <div className="relative mb-8">
          <h1 className="text-[10rem] md:text-[15rem] font-black text-[#008F5D] opacity-10 leading-none">
            404
          </h1>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-6xl md:text-8xl">🕌</span>
          </div>
        </div>

        {/* Pesan Kesalahan */}
        <h2 className="text-3xl md:text-4xl font-black text-[#006341] mb-4">
          Waduh, Halaman Tidak Ditemukan!
        </h2>
        <p className="text-gray-500 max-w-md mx-auto mb-10 leading-relaxed">
          Maaf, sepertinya halaman yang Anda cari tidak ada atau telah dipindahkan. Mari kembali ke jalan yang benar.
        </p>

        {/* Tombol Navigasi */}
        <div className="flex flex-col sm:flex-row gap-4">
          <Link 
            to="/" 
            className="bg-[#008F5D] text-white px-10 py-4 rounded-2xl font-bold shadow-lg shadow-green-100 hover:bg-[#006341] transition-all"
          >
            Kembali ke Beranda
          </Link>
          <button 
            onClick={() => window.history.back()} 
            className="bg-white text-[#008F5D] border border-green-100 px-10 py-4 rounded-2xl font-bold hover:bg-green-50 transition-all"
          >
            Halaman Sebelumnya
          </button>
        </div>
      </main>

      {/* Footer minimalis khusus 404 */}
      <footer className="py-8 text-center text-gray-400 text-sm">
        &copy; 2026 Yayasan Hidayatul Mubtadiin. Semua Hak Dilindungi.
      </footer>
    </div>
  );
};

export default NotFound;