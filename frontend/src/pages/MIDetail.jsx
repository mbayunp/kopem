import React from 'react';
import Navbar from '../components/Navbar';

const MIDetail = () => {
  const ekstrakurikuler = [
    { nama: "Pramuka", ikon: "🏕️", ket: "Membentuk karakter disiplin dan mandiri." },
    { nama: "Tahfidz Qur'an", ikon: "📖", ket: "Program unggulan menghafal Juz 30." },
    { nama: "Seni Kaligrafi", ikon: "🖋️", ket: "Melatih ketelatenan dan seni islami." },
    { nama: "Olahraga/Futsal", ikon: "⚽", ket: "Mengembangkan bakat dan kesehatan jasmani." }
  ];

  return (
    <div className="min-h-screen bg-white font-sans">
      <Navbar />
      
      {/* Hero Section */}
      <section className="bg-[#008F5D] pt-32 pb-20 px-6 rounded-b-[4rem]">
        <div className="max-w-5xl mx-auto text-center text-white">
          <h1 className="text-4xl md:text-5xl font-black mb-4">MI Al-Khairiyah</h1>
          <p className="text-green-50 text-lg max-w-2xl mx-auto opacity-90">
            MI Al-Khairiyah Kopem hadir dengan nuansa yang berbeda dan berupaya memberikan pola pendidikan dengan sistem yang sesuai dengan perkembangan dunia pendidikan dengan tanpa menghilangkan visi lembaga sebagai wadah untuk membina generasi muda indonesia yang mampu bersaing dalam mencapai prestasi akademik dan non akademik serta pemahaman nilai-nilai agama sebagai penuntun dalam kehidupan sehari-hari          </p>
        </div>
      </section>

      {/* Visi & Misi */}
      <section className="max-w-5xl mx-auto px-6 -mt-10">
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white p-8 rounded-[2.5rem] shadow-xl shadow-green-900/5 border border-green-50">
            <h2 className="text-2xl font-black text-[#006341] mb-4 flex items-center gap-3">
              <span className="bg-green-100 p-2 rounded-xl text-xl">👁️</span> Visi
            </h2>
            <p className="text-gray-600 leading-relaxed italic">
              "Menjadi Madrasah Ibtidaiyah teladan dalam mencetak generasi hafidz yang berwawasan luas dan berakhlakul karimah pada tahun 2030."
            </p>
          </div>
          <div className="bg-white p-8 rounded-[2.5rem] shadow-xl shadow-green-900/5 border border-green-50">
            <h2 className="text-2xl font-black text-[#006341] mb-4 flex items-center gap-3">
              <span className="bg-green-100 p-2 rounded-xl text-xl">🚀</span> Misi
            </h2>
            <ul className="space-y-3 text-gray-600">
              <li className="flex gap-2"><span>1.</span> Menyelenggarakan pendidikan berbasis nilai-nilai Al-Qur'an.</li>
              <li className="flex gap-2"><span>2.</span> Mengembangkan kurikulum yang integratif antara IMTAK dan IPTEK.</li>
              <li className="flex gap-2"><span>3.</span> Membiasakan adab islami dalam lingkungan sekolah.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Program Unggulan */}
      <section className="max-w-5xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-black text-[#006341]">Program Unggulan</h2>
          <div className="w-20 h-1.5 bg-yellow-400 mx-auto mt-2 rounded-full"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 bg-green-50 rounded-3xl border border-green-100 text-center">
            <div className="text-4xl mb-4">🕌</div>
            <h4 className="font-bold text-gray-800">Tahfidz & Tilawah</h4>
            <p className="text-sm text-gray-500 mt-2">Target hafalan juz 30 dan makharijul huruf yang fasih.</p>
          </div>
          <div className="p-6 bg-green-50 rounded-3xl border border-green-100 text-center">
            <div className="text-4xl mb-4">💻</div>
            <h4 className="font-bold text-gray-800">Literasi Digital</h4>
            <p className="text-sm text-gray-500 mt-2">Pengenalan dasar teknologi informasi sejak dini.</p>
          </div>
          <div className="p-6 bg-green-50 rounded-3xl border border-green-100 text-center">
            <div className="text-4xl mb-4">🗣️</div>
            <h4 className="font-bold text-gray-800">Bahasa Arab & Inggris</h4>
            <p className="text-sm text-gray-500 mt-2">Pembiasaan kosa kata harian melalui percakapan ringan.</p>
          </div>
        </div>
      </section>

      {/* Ekstrakurikuler */}
      <section className="bg-gray-50 py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-black text-[#006341]">Ekstrakurikuler</h2>
              <p className="text-gray-400">Wadah pengembangan minat dan bakat santri.</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ekstrakurikuler.map((item, index) => (
              <div key={index} className="bg-white p-6 rounded-[2rem] shadow-sm hover:shadow-md transition-all border border-green-50">
                <div className="text-3xl mb-4 bg-green-50 w-12 h-12 flex items-center justify-center rounded-2xl">{item.ikon}</div>
                <h4 className="font-bold text-gray-800">{item.nama}</h4>
                <p className="text-xs text-gray-400 mt-2 leading-relaxed">{item.ket}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-5xl mx-auto px-6 py-20 text-center">
        <div className="bg-[#008F5D] p-10 md:p-16 rounded-[3.5rem] relative overflow-hidden shadow-2xl shadow-green-900/20">
          <h2 className="text-3xl md:text-4xl font-black text-white mb-6 relative z-10">Siap Bergabung Bersama Kami?</h2>
          <p className="text-green-50 mb-10 opacity-80 relative z-10 max-w-xl mx-auto">
            Daftarkan putra-putri Anda sekarang dan jadilah bagian dari keluarga besar MI Al-Khairiyah.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 relative z-10">
            <button onClick={() => window.location.href='/pendaftaran'} className="bg-yellow-400 text-[#006341] px-10 py-4 rounded-2xl font-bold hover:bg-yellow-300 transition-all">Daftar Sekarang</button>
            <button onClick={() => window.location.href='/kontak'} className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-10 py-4 rounded-2xl font-bold hover:bg-white/20 transition-all">Hubungi Kami</button>
          </div>
          {/* Hiasan background bulat */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-green-400/20 rounded-full blur-3xl"></div>
        </div>
      </section>
    </div>
  );
};

export default MIDetail;