import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import api from '../api/axios';
import Swal from 'sweetalert2';

const Artikel = () => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const baseUrl = "http://localhost:5000/uploads/";

  useEffect(() => {
    const fetchArticles = async () => {
      try {
        const res = await api.get('/articles');
        setArticles(Array.isArray(res.data) ? res.data : []);
      } catch (err) {
        console.error("Gagal mengambil artikel:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchArticles();
  }, []);

  const handleReadMore = (art) => {
    Swal.fire({
      title: art.title,
      html: `
        <div style="text-align: left;">
          ${art.image ? `<img src="${baseUrl}${art.image}" style="width: 100%; border-radius: 15px; margin-bottom: 20px;" />` : ''}
          <div style="color: #666; font-size: 14px; margin-bottom: 10px;">
            ${art.category} • ${new Date(art.createdAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
          </div>
          <div style="line-height: 1.8; color: #333; white-space: pre-wrap;">${art.content}</div>
        </div>
      `,
      width: '800px',
      confirmButtonColor: '#008F5D',
      confirmButtonText: 'Selesai Membaca'
    });
  };

  return (
    <div className="min-h-screen bg-white font-sans">
      <Navbar />
      <main className="max-w-5xl mx-auto px-6 py-16">
        <div className="mb-12">
          <h1 className="text-4xl font-black text-[#006341]">Artikel Edukasi</h1>
          <p className="text-gray-500 mt-2">Wawasan dan ilmu bermanfaat untuk keluarga besar Alkhairiyah.</p>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-[#008F5D]"></div>
          </div>
        ) : articles.length === 0 ? (
          <div className="text-center py-20 bg-gray-50 rounded-4xl border-2 border-dashed border-gray-200">
            <p className="text-gray-400 italic">Belum ada artikel yang diterbitkan.</p>
          </div>
        ) : (
          <div className="grid gap-10">
            {articles.map((art) => (
              <div 
                key={art.id} 
                onClick={() => handleReadMore(art)}
                className="group cursor-pointer flex flex-col md:flex-row gap-6 p-4 rounded-3xl hover:bg-green-50/50 transition-all duration-300 border border-transparent hover:border-green-100"
              >
                <div className="w-full md:w-64 h-44 shrink-0 overflow-hidden rounded-2xl bg-gray-100 border border-gray-100">
                {art.image ? (
                  <img 
                    src={`${baseUrl}${art.image}`} 
                    alt={art.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    onError={(e) => {
                      // Jika URL gambar salah/error, ubah ke gambar placeholder
                      e.target.onerror = null; 
                      e.target.src = "https://placehold.co/600x400?text=Gambar+Tidak+Ditemukan";
                    }}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-300 font-bold bg-gray-50">NO IMAGE</div>
                )}
              </div>

                {/* Content Section */}
                <div className="flex flex-col justify-center">
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] font-black bg-[#008F5D] text-white px-3 py-1 rounded-full uppercase tracking-widest">
                      {art.category}
                    </span>
                    <span className="text-xs text-gray-400 font-medium">
                      {new Date(art.createdAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}
                    </span>
                  </div>
                  <h2 className="text-2xl font-bold text-gray-800 mt-3 group-hover:text-[#006341] transition-colors line-clamp-2 leading-tight">
                    {art.title}
                  </h2>
                  <p className="text-gray-500 mt-3 line-clamp-2 leading-relaxed text-sm">
                    {art.content}
                  </p>
                  <div className="mt-4 flex items-center text-sm font-bold text-[#008F5D]">
                    Baca Selengkapnya <span className="ml-2 group-hover:ml-4 transition-all">→</span>
                  </div>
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