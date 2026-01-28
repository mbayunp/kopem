import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import api from '../api/axios';

const Artikel = () => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchArticles = async () => {
      try {
        // Mengambil data artikel dari backend
        const res = await api.get('/articles');
        // Pastikan data yang diset adalah array
        setArticles(Array.isArray(res.data) ? res.data : []);
      } catch (err) {
        console.error("Gagal mengambil artikel:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchArticles();
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main className="max-w-5xl mx-auto px-6 py-16">
        <h1 className="text-4xl font-bold text-[#006341] mb-2">Artikel Edukasi</h1>
        <p className="text-gray-500 mb-10">Wawasan dan ilmu bermanfaat untuk keluarga besar Alkhairiyah.</p>

        {loading ? (
          <div className="flex justify-center py-10">
            <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-[#008F5D]"></div>
          </div>
        ) : articles.length === 0 ? (
          <div className="text-center py-20 bg-gray-50 rounded-3xl border border-dashed">
            <p className="text-gray-500 italic">Belum ada artikel yang diterbitkan.</p>
          </div>
        ) : (
          <div className="space-y-8">
            {articles.map((art) => (
              <div key={art.id} className="group cursor-pointer border-b border-gray-100 pb-8 hover:bg-gray-50 transition-all px-4 rounded-xl">
                <div className="flex items-center gap-3 mt-4">
                  <span className="text-[10px] font-bold bg-green-100 text-[#008F5D] px-2 py-1 rounded-full uppercase tracking-wider">
                    {art.category}
                  </span>
                  <span className="text-xs text-gray-400">
                    {new Date(art.createdAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                  </span>
                </div>
                
                <h2 className="text-2xl font-bold text-gray-800 mt-3 group-hover:text-[#006341] transition">
                  {art.title}
                </h2>
                
                <p className="text-gray-600 mt-3 line-clamp-2 leading-relaxed">
                  {art.content}
                </p>
                
                <div className="mt-4 flex items-center text-sm font-semibold text-[#008F5D]">
                  Baca Selengkapnya 
                  <span className="ml-1 group-hover:ml-3 transition-all">→</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default Artikel;