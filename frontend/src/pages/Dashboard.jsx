import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import api from '../api/axios';

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('postingan'); // State sub-menu
  
  // State untuk Postingan & Artikel
  const [posts, setPosts] = useState([]);
  const [articles, setArticles] = useState([]); // State khusus artikel
  
  const [newData, setNewData] = useState({ title: "", content: "", category: "Umum" });
  const navigate = useNavigate();

  const fetchData = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) return navigate('/login');

      const profileRes = await api.get('/auth/profile');
      setUser(profileRes.data);

      // Ambil data Postingan & Artikel secara terpisah
      try {
        const [postsRes, articlesRes] = await Promise.all([
          api.get('/posts'),
          api.get('/articles') // Pastikan backend rute /articles sudah ada
        ]);
        setPosts(Array.isArray(postsRes.data) ? postsRes.data : []);
        setArticles(Array.isArray(articlesRes.data) ? articlesRes.data : []);
      } catch (error) {
        console.error("Gagal mengambil postingan atau artikel:", error);
      }
    } catch (error) {
      if (error.response?.status === 401) {
        localStorage.removeItem('token');
        navigate('/login');
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [navigate]);
  const handleAddData = async (e) => {
  e.preventDefault();
  const endpoint = activeTab === 'postingan' ? '/posts' : '/articles';
  try {
    const response = await api.post(endpoint, newData);
    if (response.status === 201 || response.status === 200) {
      setNewData({ title: "", content: "", category: "Umum" });
      setTimeout(() => {
        fetchData();
      }, 500);
      alert("Berhasil diterbitkan!");
    }
  } catch (error) {
    alert("Gagal: " + error.message);
  }
};

  // Handler Hapus (Dinamis)
  const handleDelete = async (id) => {
    const endpoint = activeTab === 'postingan' ? `/posts/${id}` : `/articles/${id}`;
    if (window.confirm(`Hapus ${activeTab} ini?`)) {
      try {
        await api.delete(endpoint);
        fetchData();
      } catch (error) {
        alert("Gagal menghapus: " + error.message);
      }
    }
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;

  // Tentukan data mana yang ditampilkan berdasarkan tab
  const currentData = activeTab === 'postingan' ? posts : articles;

  return (
    <div className="min-h-screen bg-[#F1FAF6]">
      <Navbar />
      <div className="max-w-7xl mx-auto px-6 py-12">
        
        {/* Header Dashboard */}
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-green-50 mb-8">
          <h1 className="text-3xl font-bold text-[#006341]">
            Selamat Datang, <span className="text-[#008F5D]">{user?.name}</span>!
          </h1>
          
          {/* Sub-Menu Navigation */}
          <div className="flex gap-4 mt-8 border-b">
            <button 
              onClick={() => setActiveTab('postingan')}
              className={`pb-4 px-4 font-bold transition-all ${activeTab === 'postingan' ? 'border-b-4 border-[#008F5D] text-[#008F5D]' : 'text-gray-400'}`}
            >
              Kelola Postingan
            </button>
            <button 
              onClick={() => setActiveTab('artikel')}
              className={`pb-4 px-4 font-bold transition-all ${activeTab === 'artikel' ? 'border-b-4 border-[#008F5D] text-[#008F5D]' : 'text-gray-400'}`}
            >
              Kelola Artikel
            </button>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* FORM INPUT DINAMIS */}
          <div className="lg:col-span-1 bg-white p-6 rounded-3xl shadow-sm border border-green-50 h-fit">
            <h2 className="text-xl font-bold text-[#006341] mb-4">Buat {activeTab === 'postingan' ? 'Postingan' : 'Artikel'} Baru</h2>
            <form onSubmit={handleAddData} className="space-y-4">
              <input 
                type="text" placeholder={`Judul ${activeTab}...`}
                className="w-full p-3 border rounded-xl outline-none focus:ring-2 focus:ring-[#008F5D]"
                value={newData.title}
                onChange={(e) => setNewData({...newData, title: e.target.value})}
                required
              />
              <select 
                className="w-full p-3 border rounded-xl bg-white outline-none"
                value={newData.category}
                onChange={(e) => setNewData({...newData, category: e.target.value})}
              >
                <option value="MI">MI Al-Khairiyah</option>
                <option value="RA">RA Al-Khairiyah</option>
                <option value="Umum">Umum / Yayasan</option>
              </select>
              <textarea 
                placeholder={`Isi ${activeTab} lengkap...`}
                className="w-full p-3 border rounded-xl h-32 outline-none"
                value={newData.content}
                onChange={(e) => setNewData({...newData, content: e.target.value})}
                required
              ></textarea>
              <button className="w-full bg-[#008F5D] hover:bg-[#006341] text-white py-3 rounded-xl font-bold transition-all">
                Publish {activeTab === 'postingan' ? 'Postingan' : 'Artikel'}
              </button>
            </form>
          </div>

          {/* LIST DATA DINAMIS */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-xl font-bold text-[#006341] capitalize">Daftar {activeTab}</h2>
            {currentData.length === 0 ? (
              <div className="bg-white p-10 rounded-2xl border border-dashed text-center text-gray-400 italic">
                Belum ada {activeTab} yang ditemukan.
              </div>
            ) : (
              currentData.map((item) => (
                <div key={item.id} className="bg-white p-5 rounded-2xl shadow-sm border flex justify-between items-center hover:border-green-200 transition-all">
                  <div>
                    <span className="text-[10px] font-bold bg-green-100 text-[#008F5D] px-2 py-1 rounded-full uppercase">
                      {item.category}
                    </span>
                    <h4 className="font-bold text-gray-800 mt-1">{item.title}</h4>
                    <p className="text-xs text-gray-500 line-clamp-1">{item.content}</p>
                  </div>
                  <button 
                    onClick={() => handleDelete(item.id)}
                    className="text-red-500 hover:bg-red-50 px-4 py-2 rounded-lg font-bold text-sm"
                  >
                    Hapus
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;