import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import api from '../api/axios';

const Postingan = () => {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const getPosts = async () => {
      try {
        const res = await api.get('/posts');
        // Pastikan data yang diset adalah array
        setPosts(Array.isArray(res.data) ? res.data : []);
      } catch (err) {
        console.error("Gagal mengambil postingan:", err);
      }
    };
    getPosts();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <main className="max-w-6xl mx-auto px-6 py-16">
        <h1 className="text-3xl font-bold text-[#006341] mb-8">Kabar Sekolah</h1>
        
        {posts.length === 0 ? (
          <p className="text-center text-gray-500 italic">Belum ada berita saat ini.</p>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post) => (
              <div key={post.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 transition-all hover:shadow-md">
                <div className="h-48 bg-gray-200 uppercase flex items-center justify-center text-gray-400 font-bold">
                  {post.category} Image
                </div>
                <div className="p-5">
                  <span className="text-xs text-gray-400">
                    {post.createdAt ? new Date(post.createdAt).toLocaleDateString('id-ID') : 'Tanggal tidak tersedia'}
                  </span>
                  <h3 className="font-bold text-gray-800 mt-1 leading-snug">{post.title}</h3>
                  <p className="text-sm text-gray-600 line-clamp-2 mt-2">{post.content}</p>
                  <button className="mt-4 text-sm font-semibold text-[#008F5D] hover:underline">
                    Selengkapnya →
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default Postingan;