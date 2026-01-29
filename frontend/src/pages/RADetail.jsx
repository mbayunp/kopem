import React from 'react';
import Navbar from '../components/Navbar';

const RADetail = () => {
  const kegiatanTahunan = [
    { nama: "Manasik Haji Cilik", bulan: "Dzulhijjah", deskripsi: "Mengenalkan rukun Islam kelima dengan praktik langsung yang berkesan." },
    { nama: "Pentas Seni & Akhirussanah", bulan: "Juni", deskripsi: "Wadah keberanian anak untuk tampil percaya diri di atas panggung." },
    { nama: "Outbound & Eduwisata", bulan: "Oktober", deskripsi: "Belajar di alam terbuka untuk mengenal ciptaan Allah secara langsung." },
    { nama: "Market Day", bulan: "Februari", deskripsi: "Melatih kemandirian dan jiwa kewirausahaan sejak dini melalui jual beli." }
  ];

  return (
    <div className="min-h-screen bg-white font-sans text-gray-800">
      <Navbar />
      
      {/* Hero Section */}
      <section className="bg-[#FFD600] pt-32 pb-40 px-6 rounded-b-[4rem] md:rounded-b-[6rem] relative overflow-hidden">
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <span className="bg-white/60 text-[#006341] px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest shadow-sm">
            Taman Bermain Islami
          </span>
          <h1 className="text-5xl md:text-7xl font-black text-[#006341] mt-6 mb-6 tracking-tight">
            RA Al-Khairiyah
          </h1>
          <p className="text-[#006341]/80 text-lg md:text-xl max-w-2xl mx-auto font-medium leading-relaxed">
            Tempat terbaik untuk tumbuh kembang anak dengan balutan adab dan kegembiraan belajar yang tiada henti.
          </p>
        </div>
        
        {/* Dekorasi Lingkaran */}
        <div className="absolute top-20 left-10 w-32 h-32 bg-white/20 rounded-full blur-2xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-48 h-48 bg-green-500/10 rounded-full blur-3xl"></div>
      </section>

      {/* Visi & Misi - Perbaikan Posisi Menimpa BG Kuning */}
      <section className="relative z-20 max-w-6xl mx-auto px-6 -mt-24">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Card Visi */}
          <div className="bg-white p-10 rounded-[3rem] shadow-2xl shadow-yellow-900/10 border-b-8 border-yellow-400 transform hover:-translate-y-2 transition-all duration-300">
            <div className="flex items-center gap-4 mb-6">
              <span className="text-3xl bg-yellow-100 p-3 rounded-2xl">🌟</span>
              <h2 className="text-2xl font-black text-[#006341]">Visi RA</h2>
            </div>
            <p className="text-gray-600 leading-relaxed text-lg italic">
              "Terwujudnya anak usia dini yang ceria, cerdas, kreatif, dan memiliki pondasi tauhid yang kuat sejak usia dini."
            </p>
          </div>

          {/* Card Misi */}
          <div className="bg-white p-10 rounded-[3rem] shadow-2xl shadow-green-900/10 border-b-8 border-green-500 transform hover:-translate-y-2 transition-all duration-300">
            <div className="flex items-center gap-4 mb-6">
              <span className="text-3xl bg-green-100 p-3 rounded-2xl">🌈</span>
              <h2 className="text-2xl font-black text-[#006341]">Misi RA</h2>
            </div>
            <ul className="space-y-4 text-gray-600 font-medium">
              <li className="flex items-start gap-3">
                <span className="text-yellow-500 mt-1">●</span>
                <span>Mengembangkan potensi fitrah anak secara optimal.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-yellow-500 mt-1">●</span>
                <span>Menanamkan kecintaan kepada Allah dan Rasul-Nya.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-yellow-500 mt-1">●</span>
                <span>Menciptakan lingkungan belajar yang aman dan menyenangkan.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Program Pendidikan */}
      <section className="max-w-6xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black text-[#006341]">Program Pendidikan</h2>
          <p className="text-gray-400 mt-3 text-lg">Kurikulum Merdeka yang dipadukan dengan nilai keislaman.</p>
          <div className="w-24 h-2 bg-yellow-400 mx-auto mt-4 rounded-full"></div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { t: "Kalam Ilahi", d: "Hafalan surat pendek & doa harian.", c: "bg-blue-50 text-blue-700 border-blue-100", i: "📖" },
            { t: "Adab Kidz", d: "Pembiasaan 5 kata ajaib & etika islami.", c: "bg-pink-50 text-pink-700 border-pink-100", i: "🤝" },
            { t: "Fun Science", d: "Eksperimen sederhana untuk logika.", c: "bg-purple-50 text-purple-700 border-purple-100", i: "🧪" },
            { t: "Art & Craft", d: "Mengasah motorik halus lewat karya.", c: "bg-orange-50 text-orange-700 border-orange-100", i: "🎨" }
          ].map((item, i) => (
            <div key={i} className={`p-8 rounded-[3rem] border-2 ${item.c} text-center hover:shadow-lg transition-all`}>
              <div className="text-4xl mb-4">{item.i}</div>
              <h4 className="font-black text-xl mb-2">{item.t}</h4>
              <p className="text-sm opacity-90">{item.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Kegiatan Tahunan */}
      <section className="bg-gray-50 py-24 px-6 rounded-[4rem]">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-black text-[#006341] text-center mb-16 uppercase tracking-widest">Kalender Ceria</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {kegiatanTahunan.map((item, index) => (
              <div key={index} className="flex gap-6 bg-white p-8 rounded-[2.5rem] shadow-sm hover:shadow-md transition-all border border-gray-100">
                <div className="bg-yellow-400 h-fit px-5 py-3 rounded-2xl font-black text-[#006341] text-center shadow-md shadow-yellow-200">
                  <span className="block text-[10px] uppercase opacity-70">Bulan</span>
                  {item.bulan.split(' ')[0]}
                </div>
                <div>
                  <h4 className="font-bold text-gray-800 text-lg">{item.nama}</h4>
                  <p className="text-sm text-gray-500 mt-2 leading-relaxed">{item.deskripsi}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-5xl mx-auto px-6 py-24 text-center">
        <div className="bg-[#008F5D] p-12 md:p-20 rounded-[4rem] shadow-2xl shadow-green-900/20 relative overflow-hidden">
          <h2 className="text-3xl md:text-5xl font-black text-white mb-6">Yuk, Bermain Sambil Belajar!</h2>
          <p className="text-green-50 mb-10 text-lg opacity-90 max-w-xl mx-auto">
            Daftarkan putra-putri Anda sekarang dan dapatkan pengalaman belajar yang tak terlupakan.
          </p>
          <button 
            onClick={() => window.location.href='/pendaftaran'} 
            className="bg-yellow-400 text-[#006341] px-12 py-5 rounded-3xl font-black text-xl hover:bg-yellow-300 shadow-xl shadow-yellow-600/20 transition-all"
          >
            Daftar Sekarang
          </button>
        </div>
      </section>
    </div>
  );
};

export default RADetail;