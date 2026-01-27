import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-[#006341] text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        
        {/* Kolom 1: Profil */}
        <div className="col-span-1 md:col-span-1">
          <h2 className="text-xl font-bold mb-4">Yayasan Hidayatul Mubtadiin</h2>
          <p className="text-green-100 text-sm leading-relaxed mb-4">
            Membentuk generasi yang bertaqwa, cerdas, dan berakhlaq mulia melalui pendidikan Islam terpadu di lingkungan yang asri dan kondusif.
          </p>
        </div>

        {/* Kolom 2: Navigasi */}
        <div>
          <h3 className="text-lg font-semibold mb-6 border-b border-green-700 pb-2 inline-block">Navigasi</h3>
          <ul className="space-y-3 text-sm text-green-100">
            <li><Link to="/" className="hover:text-white transition">Beranda</Link></li>
            <li><Link to="/mi" className="hover:text-white transition">MI Al-Khairiyah</Link></li>
            <li><Link to="/ra" className="hover:text-white transition">RA Al-Khairiyah</Link></li>
            <li><Link to="/artikel" className="hover:text-white transition">Artikel Terbaru</Link></li>
          </ul>
        </div>

        {/* Kolom 3: Kontak */}
        <div>
          <h3 className="text-lg font-semibold mb-6 border-b border-green-700 pb-2 inline-block">Kontak Kami</h3>
          <ul className="space-y-4 text-sm text-green-100">
            <li className="flex items-start gap-3">
              <span>📍</span> 
              <span>Jl. Suryakencana Kopem No. 60, Cianjur, Jawa Barat.</span>
            </li>
            <li className="flex items-center gap-3">
              <span>📞</span> 
              <span>+62 8xx-xxxx-xxxx</span>
            </li>
            <li className="flex items-center gap-3">
              <span>✉️</span> 
              <span>info@kopemschool.sch.id</span>
            </li>
          </ul>
        </div>

        {/* Kolom 4: Jam Operasional */}
        <div>
          <h3 className="text-lg font-semibold mb-6 border-b border-green-700 pb-2 inline-block">Jam Kerja</h3>
          <ul className="space-y-3 text-sm text-green-100 font-mono">
            <li className="flex justify-between">
              <span>Senin - Kamis:</span>
              <span>07:00 - 15:00</span>
            </li>
            <li className="flex justify-between">
              <span>Jumat:</span>
              <span>07:00 - 11:00</span>
            </li>
            <li className="flex justify-between text-green-400">
              <span>Sabtu - Minggu:</span>
              <span>Libur</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Garis Pemisah & Copyright */}
      <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-green-800 text-center text-xs text-green-300">
        <p>&copy; {new Date().getFullYear()} Yayasan Hidayatul Mubtadiin Alkhairiyah. All Rights Reserved.</p>
        <p className="mt-2">Made with ❤️ for Better Education</p>
      </div>
    </footer>
  );
};

export default Footer;