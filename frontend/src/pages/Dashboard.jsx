import React, { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import Swal from 'sweetalert2';

// Import Komponen Modular
import DashboardMenu from '../components/dashboard/DashboardMenu';
import RegistrationTable from '../components/dashboard/RegistrationTable';
import PaymentConfig from '../components/dashboard/PaymentConfig';
import PostList from '../components/dashboard/PostList';
import ArticleList from '../components/dashboard/ArticleList';
import StudentTable from '../components/dashboard/StudentTable';

// Fungsi download global
window.downloadFile = async (fileName, type, studentName) => {
  try {
    const mockContent = `BERKAS VERIFIKASI PPDB YAYASAN HIDAYATUL MUBTADIIN\n==================================================\n\nNama Calon Murid : ${studentName}\nTipe Dokumen     : ${type.toUpperCase().replace('_', ' ')}\nNama File Mock   : ${fileName}\n\nDokumen ini merupakan simulasi dokumen terunggah pada sistem demo.`;
    const blob = new Blob([mockContent], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    
    const formattedName = `${studentName.replace(/\s+/g, '_')}_${type}.txt`;
    link.setAttribute('download', formattedName);
    
    document.body.appendChild(link);
    link.click();
    link.parentNode.removeChild(link);
    window.URL.revokeObjectURL(url);

    Swal.fire({
      icon: 'success',
      title: 'Unduhan Berhasil',
      text: `Berkas ${type.toUpperCase().replace('_', ' ')} berhasil diunduh (Simulasi Offline).`,
      confirmButtonColor: '#008F5D',
      timer: 2000,
      showConfirmButton: false
    });
  } catch (error) {
    console.error("Download error:", error);
    Swal.fire('Gagal', 'File tidak dapat diunduh.', 'error');
  }
};

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('pendaftaran');
  
  // Data States
  const [posts, setPosts] = useState([]);
  const [articles, setArticles] = useState([]);
  const [registrations, setRegistrations] = useState([]); 

  // Form States
  const [newData, setNewData] = useState({ 
    title: "", 
    content: "", 
    category: "Umum",
    image_file: null
  });
  
  const [payConfig, setPayConfig] = useState({
    bank_name: '',
    account_number: '',
    account_name: '',
    whatsapp_number: '',
    instruction_text: '',
    qris_file: null,
    qris_image: '' 
  });

  const navigate = useNavigate();

  // --- LOGIKA PENGAMBILAN DATA ---
  const fetchData = useCallback(async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) return navigate('/login');

      const [profileRes, postsRes, articlesRes, regRes, payRes] = await Promise.all([
        api.get('/auth/profile'),
        api.get('/posts'),
        api.get('/articles'),
        api.get('/registrations'),
        api.get('/payment-config')
      ]);
      
      setUser(profileRes.data);
      setPosts(Array.isArray(postsRes.data) ? postsRes.data : []);
      setArticles(Array.isArray(articlesRes.data) ? articlesRes.data : []);
      setRegistrations(Array.isArray(regRes.data) ? regRes.data : []);
      
      if (payRes.data) {
        setPayConfig(prev => ({ ...prev, ...payRes.data, qris_file: null }));
      }
    } catch (error) {
      if (error.response?.status === 401) {
        localStorage.removeItem('token');
        navigate('/login');
      }
    } finally {
      setLoading(false);
    }
  }, [navigate]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // --- LOGIKA HANDLER ---
  const handleLogout = () => {
    Swal.fire({
      title: 'Keluar?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#008F5D',
      confirmButtonText: 'Ya, Keluar'
    }).then((result) => { 
      if (result.isConfirmed) {
        localStorage.removeItem('token');
        navigate('/login');
      } 
    });
  };

  const handleUpdatePayment = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('bank_name', payConfig.bank_name);
    formData.append('account_number', payConfig.account_number);
    formData.append('account_name', payConfig.account_name);
    formData.append('whatsapp_number', payConfig.whatsapp_number);
    formData.append('instruction_text', payConfig.instruction_text);
    if (payConfig.qris_file) formData.append('qris', payConfig.qris_file);

    try {
      await api.post('/payment-config', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      Swal.fire('Berhasil', 'Konfigurasi pembayaran diperbarui!', 'success');
      fetchData();
    } catch (error) {
      Swal.fire('Gagal', error.response?.data?.msg || 'Terjadi kesalahan.', 'error');
    }
  };

  const handleSubmitPost = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('title', newData.title);
    formData.append('category', newData.category);
    formData.append('content', newData.content);
    if (newData.image_file) formData.append('image', newData.image_file);

    try {
      const endpoint = activeTab === 'postingan' ? '/posts' : '/articles';
      await api.post(endpoint, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      Swal.fire('Berhasil', `${activeTab} berhasil diterbitkan!`, 'success');
      setNewData({ title: "", content: "", category: "Umum", image_file: null });
      fetchData();
    } catch (error) {
      Swal.fire('Gagal', error.response?.data?.message || 'Gagal menerbitkan konten.', 'error');
    }
  };

  const handleDelete = async (id, type) => {
    let endpoint = type === 'postingan' ? `/posts/${id}` : type === 'artikel' ? `/articles/${id}` : `/registrations/${id}`;
    Swal.fire({
      title: 'Hapus data?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      confirmButtonText: 'Ya, Hapus!'
    }).then(async (result) => {
      if (result.isConfirmed) {
        try { 
          await api.delete(endpoint); 
          fetchData(); 
          Swal.fire('Terhapus!', 'Data berhasil dihapus.', 'success'); 
        } catch (error) { 
          Swal.fire('Gagal', error.message, 'error'); 
        }
      }
    });
  };

  const handleUpdateStatus = async (id, newStatus) => {
    try {
      await api.patch(`/registrations/${id}`, { status: newStatus });
      Swal.fire({ icon: 'success', title: 'Berhasil', text: `Status diperbarui`, timer: 1500, showConfirmButton: false });
      fetchData();
    } catch (error) { 
      Swal.fire('Gagal', error.message, 'error'); 
    }
  };

  const handleViewDocs = (reg) => {
    Swal.fire({
      title: `Berkas Pendaftaran: ${reg.nama_anak}`,
      width: '1100px',
      html: `
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 20px; text-align: center; margin-top: 20px; font-family: sans-serif;">
          ${['foto_anak', 'ktp_orang_tua', 'akta_kelahiran', 'kartu_keluarga'].map(key => `
            <div style="background: #f1faf6; padding: 20px; border-radius: 24px; border: 1px solid #d1fae5; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);">
              <p style="font-weight: 800; margin-bottom: 12px; color: #006341; text-transform: uppercase; font-size: 11px; letter-spacing: 0.05em;">
                ${key.replace('_', ' ')}
              </p>
              ${reg[key] 
                ? `
                  <img src="https://placehold.co/400x500/008f5d/ffffff?text=${key.toUpperCase().replace('_', '+')}" style="width: 100%; height: 160px; object-fit: contain; border-radius: 12px; border: 2px solid #fff; box-shadow: 0 2px 4px rgba(0,0,0,0.05);" />
                  <button onclick="window.downloadFile('${reg[key]}', '${key.split('_')[0]}', '${reg.nama_anak}')" 
                          style="margin-top: 15px; background: #008F5D; color: white; border: none; padding: 12px; cursor: pointer; font-weight: bold; width: 100%; border-radius: 14px; transition: all 0.2s; box-shadow: 0 4px 6px rgba(0, 143, 93, 0.15);">
                    📥 Unduh Berkas
                  </button>
                `
                : `<div style="height:160px; display:flex; align-items:center; justify-content:center; color:#9ca3af; font-style: italic; background:#f9fafb; border: 2px dashed #e5e7eb; border-radius: 12px;">Belum Diunggah</div>`
              }
            </div>
          `).join('')}
        </div>
      `,
      showConfirmButton: true,
      confirmButtonColor: '#008F5D',
      confirmButtonText: 'Tutup'
    });
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-[#F1FAF6]">
      <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-[#008F5D]"></div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F1FAF6] font-sans pt-10 pb-20">
      <div className="max-w-7xl mx-auto px-6 py-12">
        
        {/* SECTION: HEADER */}
        <div className="bg-white p-8 rounded-4xl shadow-xl border border-green-50 mb-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-[#008F5D] rounded-2xl flex items-center justify-center text-white font-bold text-xl uppercase">
              {user?.name?.charAt(0)}
            </div>
            <h1 className="text-3xl font-black text-[#006341]">Halo, {user?.name}! 👋</h1>
          </div>
          <button onClick={handleLogout} className="bg-red-50 text-red-600 px-6 py-3 rounded-2xl font-bold hover:bg-red-600 hover:text-white transition-all">🚪 Keluar</button>
        </div>

        {/* SECTION: MENU TABS */}
        <DashboardMenu activeTab={activeTab} setActiveTab={setActiveTab} />

        <div className="grid lg:grid-cols-12 gap-10">
          
          {/* SECTION: FORM SIDEBAR (Hanya tampil saat tab postingan atau artikel) */}
          {(activeTab === 'postingan' || activeTab === 'artikel') && (
            <div className="lg:col-span-4">
              <div className="bg-white p-8 rounded-4xl shadow-xl border border-green-50 sticky top-24">
                <h2 className="text-xl font-black text-[#006341] mb-6 uppercase tracking-tight">➕ Buat {activeTab}</h2>
                <form onSubmit={handleSubmitPost} className="space-y-4">
                  <input type="text" placeholder="Judul..." required className="w-full p-4 bg-gray-50 rounded-2xl border border-gray-100 outline-none" 
                    value={newData.title} onChange={(e) => setNewData({...newData, title: e.target.value})} />
                  <select className="w-full p-4 bg-gray-50 rounded-2xl border border-gray-100 outline-none" 
                    value={newData.category} onChange={(e) => setNewData({...newData, category: e.target.value})}>
                    <option value="Umum">Kategori: Umum</option>
                    <option value="MI">MI Al-Khairiyah</option>
                    <option value="RA">RA Al-Khairiyah</option>
                  </select>
                  <textarea placeholder="Konten..." required className="w-full p-4 bg-gray-50 rounded-2xl border border-gray-100 outline-none h-32" 
                    value={newData.content} onChange={(e) => setNewData({...newData, content: e.target.value})}></textarea>
                  <input type="file" accept="image/*" className="w-full text-sm file:bg-green-50 file:text-green-700 file:border-0 file:rounded-full file:px-4 file:py-2" 
                    onChange={(e) => setNewData({...newData, image_file: e.target.files[0]})} />
                  <button type="submit" className="w-full bg-[#008F5D] text-white py-4 rounded-2xl font-bold shadow-lg hover:bg-[#006341] transition-all">Publish {activeTab}</button>
                </form>
              </div>
            </div>
          )}

          {/* SECTION: MAIN CONTENT AREA */}
          <div className={activeTab === 'pembayaran' || activeTab === 'pendaftaran' || activeTab === 'murid' ? 'lg:col-span-12' : 'lg:col-span-8'}>
            
            {activeTab === 'pendaftaran' && (
              <RegistrationTable 
                registrations={registrations} 
                handleViewDocs={handleViewDocs} 
                handleUpdateStatus={handleUpdateStatus} 
                handleDelete={handleDelete} 
              />
            )}

            {activeTab === 'murid' && (
              <StudentTable />
            )}

            {activeTab === 'postingan' && (
              <PostList posts={posts} handleDelete={handleDelete} />
            )}

            {activeTab === 'artikel' && (
              <ArticleList articles={articles} handleDelete={handleDelete} />
            )}

            {activeTab === 'pembayaran' && (
              <PaymentConfig 
                payConfig={payConfig} 
                setPayConfig={setPayConfig} 
                handleUpdatePayment={handleUpdatePayment} 
              />
            )}

          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;