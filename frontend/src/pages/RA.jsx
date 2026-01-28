import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import api from "../api/axios";

const RA = () => {
  const [posts, setPosts] = useState([]);
  const [articles, setArticles] = useState([]);

  const RA = {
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
        // Filter hanya untuk kategori RA
        setPosts(postsRes.data.filter(item => item.category === 'RA'));
        setArticles(articlesRes.data.filter(item => item.category === 'RA'));
      } catch (err) {
        console.error("Gagal memuat konten RA:", err);
      }
    };
    fetchContent();
  }, []);

  return (
    <div className="min-h-screen bg-[#FDFCF0]">
      <Navbar />
      <main className="max-w-6xl mx-auto px-6 py-16">
        {/* Header & Info Cards (Tetap sama) */}
        <div className="flex flex-col md:flex-row items-center gap-12 mb-16">
          <div className="flex-1 order-2 md:order-1">
            <h1 className="text-4xl font-extrabold text-[#006341] mb-6">RA Al-Khairiyah Kopem</h1>
            <p className="text-lg text-gray-700 leading-relaxed">
              Raudhatul Athfal (RA) Al-Khairiyah Kopem berfokus pada pendidikan anak usia dini...
            </p>
          </div>
          <div className="flex-1 order-1 md:order-2 w-full h-[350px] bg-gray-200 rounded-3xl flex items-center justify-center border-2 border-dashed border-gray-300 italic text-gray-400">Foto Kegiatan RA</div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {/* Card Program, Fasilitas, Prestasi tetap menggunakan dataRA.map */}
        </div>

        {/* --- SECTION KONTEN DINAMIS --- */}
        <hr className="border-yellow-200 mb-12" />

        <section className="mb-16">
          <h2 className="text-2xl font-black text-[#006341] mb-8">Kabar Ceria RA</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {posts.length > 0 ? posts.map(post => (
              <div key={post.id} className="bg-white p-6 rounded-3xl shadow-sm border border-yellow-100">
                <span className="text-[10px] font-bold bg-yellow-100 text-yellow-700 px-2 py-1 rounded-full uppercase">Kabar RA</span>
                <h4 className="font-bold text-gray-800 mt-2">{post.title}</h4>
                <p className="text-sm text-gray-600 mt-2 line-clamp-2">{post.content}</p>
              </div>
            )) : <p className="text-gray-400 italic">Belum ada kabar ceria dari RA.</p>}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-black text-[#006341] mb-8">Edukasi Parenting RA</h2>
          <div className="grid gap-4">
            {articles.length > 0 ? articles.map(art => (
              <div key={art.id} className="bg-white p-6 rounded-3xl shadow-sm border border-yellow-100 flex justify-between items-center">
                <h4 className="font-bold text-gray-700">{art.title}</h4>
                <button className="text-[#008F5D] text-sm font-bold">Baca →</button>
              </div>
            )) : <p className="text-gray-400 italic">Belum ada artikel parenting.</p>}
          </div>
        </section>
      </main>
    </div>
  );
};

export default RA;