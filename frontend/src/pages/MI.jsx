import React, { useEffect, useState } from 'react';
import Navbar from "../components/Navbar";
import Card from "../components/Card";
import api from "../api/axios";
import { Link } from 'react-router-dom';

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
    <div className="min-h-screen bg-gradient-to-b from-[#f0fdf4] to-white font-sans text-slate-900">
      <Navbar />

      <main className="max-w-6xl mx-auto px-6 py-16">
        {/* --- Hero Section --- */}
        <div className="flex flex-col md:flex-row items-center gap-12 mb-20">
          <div className="flex-1 space-y-6">
            <div className="space-y-4">
              <span className="inline-block px-4 py-1.5 bg-green-100 text-green-700 text-sm font-bold rounded-full tracking-wide">
                Pendidikan Dasar Islam
              </span>
            </div>
            <h1 className="text-5xl font-black text-green-900 leading-tight">
              MI Al-Khairiyah <br />
              <span className="text-green-600 italic">Kopem</span>
            </h1>
            <p className="text-slate-600 leading-relaxed text-lg max-w-lg">
              Membentuk generasi cerdas berakhlakul karimah melalui kurikulum yang mengintegrasikan ilmu agama dan ilmu pengetahuan umum.
            </p>
/* This code snippet is rendering a flex container with a gap of 4 units between its child elements.
Inside this container, there are two buttons wrapped in a Link component from React Router. The
first button is for "Pendaftaran" (Registration) with a green background, white text color, rounded
corners, and some hover effects. The second button is for "Profil Sekolah" (School Profile) with a
green border, green text color, rounded corners, and hover effects as well. These buttons are styled
using tailwind CSS classes to achieve the desired visual appearance and interactivity. */
            <div className="flex gap-4">
            <Link
              to="/pendaftaran"
              className="mr-4"
            >
              <button className="bg-green-600 text-white px-8 py-3 rounded-2xl font-bold hover:bg-green-700 transition-all shadow-lg shadow-green-200">
                Pendaftaran
              </button>
              </Link>
              <button className="border-2 border-green-600 text-green-600 px-8 py-3 rounded-2xl font-bold hover:bg-green-50 transition-all">
                Profil Sekolah
              </button>
            </div>
          </div>

          <div className="flex-1 relative">
            <div className="absolute -top-4 -right-4 w-full h-full bg-green-200 rounded-[3rem] -z-10"></div>
                     <div className="flex-1 order-1 md:order-2 w-full relative">
        <div className="absolute -bottom-4 -left-4 w-full h-full bg-yellow-200 rounded-[3rem] -z-10"></div>
        <div className="h-[400px] bg-white rounded-[3.5rem] flex items-center justify-center border-4 border-white shadow-lg shadow-green overflow-hidden p-6">
          <img
            src="/images/mi.jpeg"
            alt="Foto MI"
            className="w-full h-full object-contain"
          />
        </div>
        </div>
        </div>
      </div>

        {/* --- Info Cards Section --- */}
        <div className="grid md:grid-cols-3 gap-8 mb-24">
          <Card title="Program Unggulan" icon="📖" items={dataMI.program} className="hover:scale-105 transition-transform" />
          <Card title="Fasilitas Sekolah" icon="🎓" items={dataMI.fasilitas} className="hover:scale-105 transition-transform" />
          <Card title="Prestasi Siswa" icon="🏆" items={dataMI.prestasi} className="hover:scale-105 transition-transform" />
        </div>

        {/* --- Dynamic Content Sections --- */}
        <div className="space-y-24">
          
          {/* Kegiatan Terbaru */}
          <section>
            <div className="flex justify-between items-end mb-10">
              <div>
                <h2 className="text-3xl font-black text-green-900">Kegiatan Terbaru</h2>
                <div className="h-1.5 w-20 bg-green-500 rounded-full mt-2"></div>
              </div>
              <button className="text-green-600 font-bold hover:underline">Lihat Semua →</button>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {posts.length > 0 ? posts.map(post => (
                <div key={post.id} className="group bg-white p-8 rounded-[2rem] shadow-xl shadow-slate-200/50 border border-slate-100 hover:border-green-200 transition-all hover:-translate-y-2">
                  <div className="w-12 h-12 bg-green-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-green-600 transition-colors">
                    <span className="text-xl group-hover:scale-110 transition-transform">📢</span>
                  </div>
                  <h4 className="font-black text-slate-800 text-xl mb-3 leading-snug">{post.title}</h4>
                  <p className="text-slate-500 text-sm leading-relaxed line-clamp-3 mb-6">{post.content}</p>
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                    {new Date(post.createdAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })}
                  </span>
                </div>
              )) : (
                <div className="col-span-3 py-16 bg-slate-50 rounded-[2rem] border-2 border-dashed border-slate-200 text-center">
                  <p className="text-slate-400 italic">Belum ada pembaruan kegiatan.</p>
                </div>
              )}
            </div>
          </section>

          {/* Artikel Terbaru */}
          <section>
            <div className="flex justify-between items-end mb-10">
              <div>
                <h2 className="text-3xl font-black text-green-900">Artikel & Wawasan</h2>
                <div className="h-1.5 w-20 bg-green-500 rounded-full mt-2"></div>
              </div>
            </div>

            <div className="grid gap-6">
              {articles.length > 0 ? articles.map(art => (
                <div key={art.id} className="group flex items-center justify-between bg-white p-6 md:p-8 rounded-[2rem] shadow-lg shadow-slate-200/40 border border-slate-50 hover:bg-green-50 transition-all">
                  <div className="flex items-center gap-6">
                    <div className="hidden md:flex flex-col items-center justify-center bg-green-600 text-white w-16 h-16 rounded-2xl shadow-lg">
                      <span className="text-xs font-bold uppercase">{new Date(art.createdAt).toLocaleDateString('id-ID', { month: 'short' })}</span>
                      <span className="text-xl font-black">{new Date(art.createdAt).toLocaleDateString('id-ID', { day: 'numeric' })}</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-800 text-xl group-hover:text-green-700 transition-colors">{art.title}</h4>
                      <p className="text-sm text-slate-500 mt-1">Edukasi MI Al-Khairiyah</p>
                    </div>
                  </div>
                  <button className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center group-hover:bg-green-600 group-hover:text-white transition-all">
                    →
                  </button>
                </div>
              )) : (
                <p className="text-slate-400 italic text-center py-10">Belum ada artikel untuk kategori ini.</p>
              )}
            </div>
          </section>

        </div>
      </main>
    </div>
  );
}