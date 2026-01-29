import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import api from '../api/axios';
import Swal from 'sweetalert2';

const Postingan = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const baseUrl = "http://localhost:5000/uploads/";

  useEffect(() => {
    const getPosts = async () => {
      try {
        const res = await api.get('/posts');
        setPosts(Array.isArray(res.data) ? res.data : []);
      } catch (err) {
        console.error("Gagal mengambil postingan:", err);
      } finally {
        setLoading(false);
      }
    };
    getPosts();
  }, []);

  const handleReadPost = (post) => {
    Swal.fire({
      title: post.title,
      html: `
        <div style="text-align: left;">
          ${post.image ? `<img src="${baseUrl}${post.image}" style="width: 100%; border-radius: 15px; margin-bottom: 20px;" />` : ''}
          <div style="line-height: 1.8; color: #444; white-space: pre-wrap;">${post.content}</div>
        </div>
      `,
      width: '700px',
      confirmButtonColor: '#008F5D',
    });
  };

  return (
    <div className="min-h-screen bg-[#F8FAFB] font-sans">
      <Navbar />
      <main className="max-w-6xl mx-auto px-6 py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <h1 className="text-4xl font-black text-[#006341]">Kabar Sekolah</h1>
            <p className="text-gray-400 mt-1">Update kegiatan terbaru di MI & RA Al-Khairiyah.</p>
          </div>
          <div className="h-1 w-20 bg-[#008F5D] rounded-full hidden md:block mb-3"></div>
        </div>
        
        {loading ? (
          <div className="flex justify-center py-20 text-[#008F5D]">
            <div className="animate-bounce font-bold">Memuat Kabar...</div>
          </div>
        ) : posts.length === 0 ? (
          <div className="bg-white p-16 rounded-4xl text-center shadow-sm border border-gray-100">
            <p className="text-gray-400 font-medium italic">Belum ada berita terbaru saat ini.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post) => (
              <div 
                key={post.id} 
                onClick={() => handleReadPost(post)}
                className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 transition-all duration-300 hover:shadow-xl hover:-translate-y-2 cursor-pointer group"
              >
                {/* Image Section */}
                <div className="h-56 w-full relative overflow-hidden bg-gray-100">
                  {post.image ? (
                    <img src={`${baseUrl}${post.image}`} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-green-50 text-green-200 font-black text-4xl">MI/RA</div>
                  )}
                  <div className="absolute top-4 left-4">
                    <span className="bg-white/90 backdrop-blur-sm text-[#006341] text-[10px] font-black px-3 py-1 rounded-lg shadow-sm uppercase tracking-widest">
                      {post.category}
                    </span>
                  </div>
                </div>

                {/* Info Section */}
                <div className="p-6">
                  <span className="text-[10px] text-gray-400 font-bold uppercase tracking-tighter">
                    {post.createdAt ? new Date(post.createdAt).toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' }) : '-'}
                  </span>
                  <h3 className="font-bold text-gray-800 mt-2 text-xl leading-tight group-hover:text-[#008F5D] transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-sm text-gray-500 line-clamp-3 mt-3 leading-relaxed">
                    {post.content}
                  </p>
                  <div className="mt-6 pt-5 border-t border-gray-50 flex items-center justify-between">
                    <span className="text-xs font-black text-[#008F5D]">BACA BERITA</span>
                    <div className="w-8 h-8 rounded-full bg-green-50 flex items-center justify-center text-[#008F5D] group-hover:bg-[#008F5D] group-hover:text-white transition-all">
                      →
                    </div>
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

export default Postingan;