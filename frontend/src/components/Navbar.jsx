import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="flex justify-between items-center px-12 py-6 bg-white sticky top-0 z-50 shadow-sm">
      {/* Brand Logo & Name as Trigger to Home */}
      <Link 
        to="/" 
        className="flex items-center gap-4 group hover:opacity-90 transition-opacity"
      >
        <img 
          src="/images/yys.jpeg" 
          alt="Logo Yayasan" 
          className="w-10 h-10 object-cover rounded-full border border-green-100 shadow-sm"
        />
        <div className="text-[#006341] font-bold text-xl tracking-tight">
          Yayasan Hidayatul Mubtadiin
        </div>
      </Link>

      {/* Navigation Links */}
      <div className="hidden md:flex items-center gap-8">
        <Link to="/" className="text-gray-600 font-medium hover:text-[#006341] transition-colors text-sm">Beranda</Link>
        <Link to="/mi" className="text-gray-600 font-medium hover:text-[#006341] transition-colors text-sm">MI Al-Khairiyah</Link>
        <Link to="/ra" className="text-gray-600 font-medium hover:text-[#006341] transition-colors text-sm">RA Al-Khairiyah</Link>
        <Link to="/postingan" className="text-gray-600 font-medium hover:text-[#006341] transition-colors text-sm">Postingan</Link>
        <Link to="/artikel" className="text-gray-600 font-medium hover:text-[#006341] transition-colors text-sm">Artikel</Link>
        <Link to="/kontak" className="text-gray-600 font-medium hover:text-[#006341] transition-colors text-sm">Kontak</Link>
        <Link to="/login" className="bg-[#008F5D]/10 text-[#008F5D] px-5 py-2 rounded-full font-bold text-sm hover:bg-[#008F5D] hover:text-white transition-all">
          Admin
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;