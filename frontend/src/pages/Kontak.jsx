import React from 'react';
import Navbar from '../components/Navbar';

const Kontak = () => {
  return (
    <div className="min-h-screen bg-[#F1FAF6] font-sans">
      <Navbar />

      <main className="max-w-6xl mx-auto px-6 py-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-extrabold text-[#006341] mb-4">Hubungi Kami</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Punya pertanyaan mengenai pendaftaran siswa baru atau program pendidikan di MI & RA Al-Khairiyah? Silakan hubungi kami melalui formulir di bawah ini atau kontak yang tersedia.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 bg-white p-8 md:p-12 rounded-[2.5rem] shadow-xl border border-green-50">
          
          {/* Kolom Kiri: Informasi Kontak */}
          <div className="space-y-10">
            <div>
              <h3 className="text-2xl font-bold text-[#006341] mb-6">Informasi Kontak</h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4 text-gray-700">
                  <span className="bg-green-100 p-3 rounded-xl text-xl">📍</span>
                  <div>
                    <p className="font-bold text-[#008F5D]">Alamat</p>
                    <p className="text-sm">Jl. Suryakencana Kopem No. 60, Cianjur, Jawa Barat.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 text-gray-700">
                  <span className="bg-green-100 p-3 rounded-xl text-xl">📞</span>
                  <div>
                    <p className="font-bold text-[#008F5D]">Telepon / WhatsApp</p>
                    <p className="text-sm">+62 8xx-xxxx-xxxx</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 text-gray-700">
                  <span className="bg-green-100 p-3 rounded-xl text-xl">✉️</span>
                  <div>
                    <p className="font-bold text-[#008F5D]">Email</p>
                    <p className="text-sm">info@kopemschool.sch.id</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Jam Operasional */}
            <div className="bg-green-50 p-6 rounded-2xl">
              <h4 className="font-bold text-[#006341] mb-3">Jam Layanan Admin</h4>
              <ul className="text-sm text-green-900 space-y-2">
                <li className="flex justify-between"><span>Senin - Kamis:</span> <span>07.00 - 15.00</span></li>
                <li className="flex justify-between"><span>Jumat:</span> <span>07.00 - 11.00</span></li>
              </ul>
            </div>
          </div>

          {/* Kolom Kanan: Formulir Pesan */}
          <div className="bg-slate-50 p-8 rounded-3xl border border-slate-200">
            <h3 className="text-xl font-bold text-[#006341] mb-6">Kirim Pesan</h3>
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nama Lengkap</label>
                <input type="text" className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#008F5D] focus:border-transparent outline-none transition" placeholder="Masukkan nama Anda" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nomor WhatsApp</label>
                <input type="tel" className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#008F5D] focus:border-transparent outline-none transition" placeholder="08xxxxxxxxxx" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Pesan</label>
                <textarea className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#008F5D] focus:border-transparent outline-none transition h-32" placeholder="Apa yang ingin Anda tanyakan?"></textarea>
              </div>
              <button type="submit" className="w-full bg-[#008F5D] text-white py-3 rounded-lg font-bold hover:bg-[#006341] transition shadow-lg shadow-green-100">
                Kirim Pesan Sekarang
              </button>
            </form>
          </div>

        </div>
      </main>
    </div>
  );
};

export default Kontak;