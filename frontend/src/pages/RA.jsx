import React from 'react';
import Navbar from '../components/Navbar';

const RA = () => {
  const dataRA = {
    program: [
      "Pembiasaan Akhlaqul Karimah",
      "Bermain Sambil Belajar",
      "Pengenalan Huruf Hijaiyah",
      "Kegiatan Seni & Kreativitas"
    ],
    fasilitas: [
      "Area Bermain (Playground)",
      "Ruang Kelas Ceria",
      "Alat Peraga Edukatif",
      "Perpustakaan Mini"
    ],
    prestasi: [
      "Juara Lomba Mewarnai Tingkat Kecamatan",
      "Penghargaan Sekolah Ramah Anak"
    ]
  };

  return (
    <div className="min-h-screen bg-[#FDFCF0]"> {/* Warna background sedikit berbeda agar fresh */}
      <Navbar />
      
      <main className="max-w-6xl mx-auto px-6 py-16">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row items-center gap-12 mb-16">
          <div className="flex-1 order-2 md:order-1">
            <h1 className="text-4xl font-extrabold text-[#006341] mb-6">RA Al-Khairiyah Kopem</h1>
            <p className="text-lg text-gray-700 leading-relaxed">
              Raudhatul Athfal (RA) Al-Khairiyah Kopem berfokus pada pendidikan anak usia dini 
              dengan pendekatan yang menyenangkan, membentuk karakter islami sejak dini melalui 
              metode bermain sambil belajar.
            </p>
          </div>
          
          {/* Komponen Gambar Kosong */}
          <div className="flex-1 order-1 md:order-2 w-full h-[350px] bg-gray-200 rounded-3xl flex items-center justify-center border-2 border-dashed border-gray-300">
            <span className="text-gray-400 font-medium italic">Foto Kegiatan RA</span>
          </div>
        </div>

        {/* Info Cards Section */}
        <div className="grid md:grid-cols-3 gap-8">
          {/* Card Program */}
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-yellow-100 hover:shadow-md transition-shadow">
            <h3 className="text-[#008F5D] font-bold text-xl mb-6 flex items-center gap-2">
              <span className="bg-green-100 p-2 rounded-lg text-sm">📖</span> Program
            </h3>
            <ul className="space-y-4 text-gray-600">
              {dataRA.program.map((item, i) => (
                <li key={i} className="flex items-start gap-2 leading-tight">
                  <span className="text-green-500">•</span> {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Card Fasilitas */}
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-yellow-100 hover:shadow-md transition-shadow">
            <h3 className="text-[#008F5D] font-bold text-xl mb-6 flex items-center gap-2">
              <span className="bg-green-100 p-2 rounded-lg text-sm">🎓</span> Fasilitas
            </h3>
            <ul className="space-y-4 text-gray-600">
              {dataRA.fasilitas.map((item, i) => (
                <li key={i} className="flex items-start gap-2 leading-tight">
                  <span className="text-green-500">•</span> {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Card Prestasi */}
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-yellow-100 hover:shadow-md transition-shadow">
            <h3 className="text-[#008F5D] font-bold text-xl mb-6 flex items-center gap-2">
              <span className="bg-green-100 p-2 rounded-lg text-sm">👥</span> Prestasi
            </h3>
            <ul className="space-y-4 text-gray-600">
              {dataRA.prestasi.map((item, i) => (
                <li key={i} className="flex items-start gap-2 leading-tight">
                  <span className="text-green-500">•</span> {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
};

export default RA;
