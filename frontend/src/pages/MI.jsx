import React, { useEffect, useState } from 'react';
import Navbar from "../components/Navbar";
import Card from "../components/Card";
import api from "../api/axios";

export default function MIPage() {
  const [posts, setPosts] = useState([]);
  const [articles, setArticles] = useState([]);

  const dataMI = {
    program: ["Kurikulum Merdeka", "Program Tahfidz", "Kegiatan Ekstrakurikuler", "Bimbingan Belajar"],
    fasilitas: ["Ruang Kelas Ber-AC", "Perpustakaan Digital", "Lab Komputer", "Kantin Sehat"],
    prestasi: ["Juara 1 Olimpiade Matematika", "Juara 2 Lomba Pidato Bahasa Arab"]
  };

  useEffect(() => {
    const fetchContent = async () => {
      try {
        const [postsRes, articlesRes] = await Promise.all([
          api.get('/posts'),
          api.get('/articles')
        ]);
        // Filter hanya untuk kategori MI
        setPosts(postsRes.data.filter(item => item.category === 'MI'));
        setArticles(articlesRes.data.filter(item => item.category === 'MI'));
      } catch (err) {
        console.error("Gagal memuat konten MI:", err);
      }
    };
    fetchContent();
  }, []);

  return (
    <div className="min-h-screen bg-[#f0fdf4]">
      <Navbar />
      <main className="max-w-6xl mx-auto px-6 py-12">
        {/* Hero & Cards Section (Tetap sama) */}
        <div className="flex flex-col md:flex-row items-center gap-10 mb-16">
          <div className="flex-1 text-left">
            <h1 className="text-4xl font-bold text-green-900 mb-6">MI Al-Khairiyah Kopem</h1>
            <p className="text-green-800 leading-relaxed text-lg">
              Madrasah Ibtidaiyah Al-Khairiyah Kopem menyediakan pendidikan dasar Islam yang berkualitas...
            </p>
          </div>
          <div className="flex-1">
            <div className="bg-gray-200 rounded-3xl h-[300px] flex items-center justify-center italic text-gray-500">Foto MI</div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-6 mb-20">
          <Card title="Program" icon="📖" items={dataMI.program} />
          <Card title="Fasilitas" icon="🎓" items={dataMI.fasilitas} />
          <Card title="Prestasi" icon="👥" items={dataMI.prestasi} />
        </div>

        {/* --- SECTION KONTEN DINAMIS --- */}
        <hr className="border-green-200 mb-12" />
        
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-green-900 mb-8">Kegiatan Terbaru MI</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {posts.length > 0 ? posts.map(post => (
              <div key={post.id} className="bg-white p-5 rounded-2xl shadow-sm border border-green-100">
                <h4 className="font-bold text-gray-800 mb-2">{post.title}</h4>
                <p className="text-sm text-gray-600 line-clamp-3">{post.content}</p>
              </div>
            )) : <p className="text-gray-500 italic">Belum ada kegiatan MI terbaru.</p>}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-green-900 mb-8">Artikel MI</h2>
          <div className="space-y-4">
            {articles.length > 0 ? articles.map(art => (
              <div key={art.id} className="bg-white p-6 rounded-2xl shadow-sm border-l-4 border-green-500">
                <h4 className="font-bold text-gray-800">{art.title}</h4>
                <p className="text-sm text-gray-500 mt-1">Diterbitkan pada: {new Date(art.createdAt).toLocaleDateString('id-ID')}</p>
              </div>
            )) : <p className="text-gray-500 italic">Belum ada artikel MI.</p>}
          </div>
        </section>
      </main>
    </div>
  );
}