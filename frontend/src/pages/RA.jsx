import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import api from "../api/axios";
import { Link } from 'react-router-dom';

const RA = () => {
  const [posts, setPosts] = useState([]);
  const [articles, setArticles] = useState([]);

  // Data statis RA (Pastikan penamaan variabel tidak bentrok dengan nama Komponen)
  const infoRA = {
    program: ["Pembiasaan Akhlaqul Karimah", "Bermain Sambil Belajar", "Pengenalan Huruf Hijaiyah", "Kegiatan Seni & Kreativitas"],
    fasilitas: ["Area Bermain (Playground)", "Ruang Kelas Ceria", "Alat Peraga Edukatif", "Perpustakaan Mini"],
    prestasi: ["Juara Lomba Mewarnai Tingkat Kecamatan", "Penghargaan Sekolah Ramah Anak"]
  };

  useEffect(() => {
    const fetchContent = async () => {
      try {
        const [postsRes, articlesRes] = await Promise.all([
          api.get('/posts'),
          api.get('/articles')
        ]);
        // Filter konten khusus kategori RA
        setPosts(postsRes.data.filter(item => item.category === 'RA'));
        setArticles(articlesRes.data.filter(item => item.category === 'RA'));
      } catch (err) {
        console.error("Gagal memuat konten RA:", err);
      }
    };
    fetchContent();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FFFDF0] to-white font-sans text-slate-800">
      <Navbar />
      
      <main className="max-w-6xl mx-auto px-6 py-16">
        {/* --- Hero Section --- */}
        <div className="flex flex-col md:flex-row items-center gap-12 mb-20">
          <div className="flex-1 order-2 md:order-1 space-y-6 text-center md:text-left">
            <span className="inline-block px-4 py-1.5 bg-yellow-100 text-yellow-700 text-xs font-black uppercase tracking-[0.2em] rounded-full">
              Pendidikan Anak Usia Dini
            </span>
            <h1 className="text-5xl font-black text-[#006341] leading-tight">
              RA Al-Khairiyah <br />
              <span className="text-yellow-500 font-serif italic">Ceria & Beradab</span>
            </h1>
              <div className="flex items-center gap-4">
                <img 
                  src="/images/ra.jpeg" 
                  alt="Logo RA" 
                  className="w-20 h-20 object-contain rounded-2xl shadow-sm border border-white"
                  onError={(e) => { e.target.style.display = 'none'; }}
                />
                </div> 
            <p className="text-lg text-slate-600 leading-relaxed max-w-lg mx-auto md:mx-0">
              Membentuk karakter islami sejak dini melalui metode bermain yang menyenangkan, 
              kreatif, dan penuh kasih sayang.
            </p>
            <div className="flex gap-4">
            <Link
              to="/pendaftaran">
            <button className="bg-green-600 text-white px-8 py-3 rounded-2xl font-bold hover:bg-green-700 transition-all shadow-lg shadow-green-200">
                Pendaftaran
              </button>
              </Link>
              <Link
              to="/ra/id"
            >
              <button className="border-2 border-green-600 text-green-600 px-8 py-3 rounded-2xl font-bold hover:bg-green-50 transition-all">
                Profil Sekolah
              </button>
              </Link>
            </div>
          </div>
          
         <div className="flex-1 order-1 md:order-2 w-full relative">
        <div className="absolute -bottom-4 -left-4 w-full h-full bg-yellow-200 rounded-[3rem] -z-10"></div>
        <div className="h-[400px] bg-white rounded-[3.5rem] flex items-center justify-center border-4 border-white shadow-lg shadow-yellow-100 overflow-hidden p-6">
          <img
            src="/images/ra.jpeg"
            alt="Foto RA"
            className="w-full h-full object-contain"
          />
        </div>
        </div>
      </div>


        {/* --- Info Cards Section --- */}
        <div className="grid md:grid-cols-3 gap-8 mb-24">
          {[
            { title: "Program", icon: "🎨", items: infoRA.program, color: "border-yellow-200" },
            { title: "Fasilitas", icon: "🧸", items: infoRA.fasilitas, color: "border-green-200" },
            { title: "Prestasi", icon: "🌟", items: infoRA.prestasi, color: "border-orange-200" }
          ].map((card, idx) => (
            <div key={idx} className={`bg-white p-8 rounded-[2.5rem] border-b-8 ${card.color} shadow-xl shadow-slate-100 transition-all hover:-translate-y-2`}>
              <div className="text-3xl mb-4">{card.icon}</div>
              <h3 className="text-[#006341] font-black text-xl mb-6">{card.title}</h3>
              <ul className="space-y-4">
                {card.items.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm font-medium text-slate-500">
                    <span className="text-yellow-500">✔</span> {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* --- Dynamic Content Sections --- */}
        <div className="space-y-24">
          
          {/* Kabar Ceria (Postingan) */}
          <section>
            <div className="text-center mb-12">
              <h2 className="text-3xl font-black text-[#006341]">Kabar Ceria RA</h2>
              <p className="text-slate-400 mt-2 font-medium">Dokumentasi kegiatan harian adik-adik RA</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {posts.length > 0 ? posts.map(post => (
                <div key={post.id} className="group bg-white p-2 rounded-[2.5rem] shadow-lg border border-slate-50 flex flex-col md:flex-row overflow-hidden hover:shadow-2xl transition-all">
                  <div className="md:w-40 h-40 bg-slate-100 rounded-[2rem] flex items-center justify-center text-2xl group-hover:bg-yellow-100 transition-colors">
                    🎈
                  </div>
                  <div className="p-6 flex-1">
                    <span className="text-[10px] font-black text-yellow-600 bg-yellow-50 px-3 py-1 rounded-full uppercase">Update RA</span>
                    <h4 className="font-bold text-slate-800 text-lg mt-3 group-hover:text-[#008F5D] transition-colors">{post.title}</h4>
                    <p className="text-sm text-slate-500 mt-2 line-clamp-2 leading-relaxed">{post.content}</p>
                  </div>
                </div>
              )) : (
                <div className="col-span-2 py-16 bg-white/50 rounded-[2.5rem] border-2 border-dashed border-yellow-200 text-center text-slate-400">
                  Belum ada kabar terbaru hari ini.
                </div>
              )}
            </div>
          </section>

          {/* Parenting Corner (Artikel) */}
          <section className="bg-white p-8 md:p-16 rounded-[4rem] shadow-2xl shadow-yellow-900/5 border border-yellow-50">
            <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-4">
              <h2 className="text-3xl font-black text-[#006341]">Parenting Corner</h2>
              <button className="text-yellow-600 font-bold hover:bg-yellow-50 px-6 py-2 rounded-full transition-all">Lihat Semua Artikel →</button>
            </div>

            <div className="grid gap-6">
              {articles.length > 0 ? articles.map(art => (
                <div key={art.id} className="group bg-slate-50 p-6 rounded-[2rem] flex justify-between items-center hover:bg-white hover:shadow-xl transition-all border border-transparent hover:border-yellow-100">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center text-xl group-hover:rotate-12 transition-transform">
                      📚
                    </div>
                    <h4 className="font-bold text-slate-700 text-lg">{art.title}</h4>
                  </div>
                  <button className="bg-white text-[#008F5D] w-12 h-12 rounded-2xl flex items-center justify-center shadow-sm font-black group-hover:bg-[#008F5D] group-hover:text-white transition-all">
                    →
                  </button>
                </div>
              )) : (
                <p className="text-slate-400 italic text-center">Artikel edukasi orang tua segera hadir.</p>
              )}
            </div>
          </section>

        </div>
      </main>
    </div>
  );
};

export default RA;