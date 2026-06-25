import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  // Fungsi untuk menutup menu saat link diklik
  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="bg-white/85 backdrop-blur-md sticky top-0 z-[100] shadow-sm border-b border-green-100/50">
      <div className="flex justify-between items-center px-6 md:px-12 py-5">
        
        {/* Brand Logo & Name */}
        <Link 
          to="/" 
          onClick={closeMenu}
          className="flex items-center gap-3 md:gap-4 group hover:opacity-90 transition-opacity"
        >
          <img 
            src="/images/yys.jpeg" 
            alt="Logo Yayasan" 
            className="w-8 h-8 md:w-10 md:h-10 object-cover rounded-full border border-green-100 shadow-sm"
          />
          <div className="text-[#006341] font-bold text-base md:text-xl tracking-tight leading-tight">
            Yayasan Hidayatul <br className="md:hidden" /> Mubtadiin
          </div>
        </Link>

        {/* Hamburger Button (Mobile Only) */}
        <div className="md:hidden">
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="text-[#006341] focus:outline-none p-2"
          >
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
              )}
            </svg>
          </button>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <Link to="/" className="text-gray-600 font-medium hover:text-[#006341] transition-colors text-sm">Beranda</Link>
          <Link to="/mi" className="text-gray-600 font-medium hover:text-[#006341] transition-colors text-sm">MI Al-Khairiyah</Link>
          <Link to="/ra" className="text-gray-600 font-medium hover:text-[#006341] transition-colors text-sm">RA Al-Khairiyah</Link>
          <Link to="/postingan" className="text-gray-600 font-medium hover:text-[#006341] transition-colors text-sm">Postingan</Link>
          <Link to="/artikel" className="text-gray-600 font-medium hover:text-[#006341] transition-colors text-sm">Artikel</Link>
          <Link to="/kontak" className="text-gray-600 font-medium hover:text-[#006341] transition-colors text-sm">Kontak</Link>
          <Link to="/login" className="bg-[#008F5D]/10 text-[#008F5D] px-5 py-2 rounded-full font-bold text-sm hover:bg-[#008F5D] hover:text-white transition-all shadow-sm">
            Admin
          </Link>
        </div>
      </div>

      {/* Mobile Navigation Menu (Overlay) */}
      <div className={`md:hidden transition-all duration-300 ease-in-out overflow-hidden ${isOpen ? 'max-h-[500px] border-t border-gray-50' : 'max-h-0'}`}>
        <div className="flex flex-col gap-4 p-6 bg-white">
          <Link to="/" onClick={closeMenu} className="text-gray-600 font-bold hover:text-[#006341]">Beranda</Link>
          <Link to="/mi" onClick={closeMenu} className="text-gray-600 font-bold hover:text-[#006341]">MI Al-Khairiyah</Link>
          <Link to="/ra" onClick={closeMenu} className="text-gray-600 font-bold hover:text-[#006341]">RA Al-Khairiyah</Link>
          <Link to="/postingan" onClick={closeMenu} className="text-gray-600 font-bold hover:text-[#006341]">Postingan</Link>
          <Link to="/artikel" onClick={closeMenu} className="text-gray-600 font-bold hover:text-[#006341]">Artikel</Link>
          <Link to="/kontak" onClick={closeMenu} className="text-gray-600 font-bold hover:text-[#006341]">Kontak</Link>
          <hr className="border-gray-50" />
          <Link to="/login" onClick={closeMenu} className="bg-[#008F5D] text-white text-center px-5 py-3 rounded-2xl font-bold shadow-lg shadow-green-100">
            Login Admin
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;