import React, { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import Swal from 'sweetalert2';

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('pendaftaran');
  
  const [posts, setPosts] = useState([]);
  const [articles, setArticles] = useState([]);
  const [registrations, setRegistrations] = useState([]); 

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

  const fetchData = useCallback(async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) return navigate('/login');

      const profileRes = await api.get('/auth/profile');
      setUser(profileRes.data);

      const [postsRes, articlesRes, regRes, payRes] = await Promise.all([
        api.get('/posts'),
        api.get('/articles'),
        api.get('/registrations'),
        api.get('/payment-config')
      ]);
      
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

  useEffect(() => {
    window.downloadFile = async (fileName, type, studentName) => {
      const baseUrl = "http://localhost:5000/uploads/";
      const fileUrl = `${baseUrl}${fileName}`;
        const response = await fetch(fileUrl);
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', `${studentName.replace(/\s+/g, '_')}_${type}`);
        document.body.appendChild(link);
        link.click();
        link.parentNode.removeChild(link);
        window.URL.revokeObjectURL(url);
    };
  }, []);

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
      Swal.fire('Berhasil', 'Informasi pembayaran diperbarui!', 'success');
      fetchData();
    } catch (error) {
      Swal.fire('Gagal', error.response?.data?.msg || 'Terjadi kesalahan.', 'error');
    }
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
      Swal.fire('Berhasil', `${activeTab} berhasil dibuat!`, 'success');
      setNewData({ title: "", content: "", category: "Umum", image_file: null });
      fetchData();
    } catch (error) {
      Swal.fire('Gagal', error.response?.data?.message || 'Terjadi kesalahan', 'error');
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

  const handleViewDocs = (reg) => {
    const baseUrl = "http://localhost:5000/uploads/";
    if (!reg.akta_kelahiran && !reg.kartu_keluarga && !reg.ktp_orang_tua && !reg.foto_anak) {
      return Swal.fire('Info', 'Belum ada berkas yang diunggah.', 'info');
    }
    Swal.fire({
      title: `Detail Berkas: ${reg.nama_anak}`,
      width: '1100px',
      html: `
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 20px; text-align: center; margin-top: 20px;">
          ${['foto_anak', 'ktp_orang_tua', 'akta_kelahiran', 'kartu_keluarga'].map(key => `
            <div style="background: #f9f9f9; padding: 15px; border-radius: 20px; border: 1px solid #eee;">
              <p style="font-weight: bold; margin-bottom: 10px; color: #006341;">${key.replace('_', ' ').toUpperCase()}</p>
              ${reg[key] 
                ? `<img src="${baseUrl}${reg[key]}" style="width: 100%; height: 160px; object-fit: contain; border-radius: 8px; border: 2px solid #fff;" />
                   <button onclick="window.downloadFile('${reg[key]}', '${key}', '${reg.nama_anak}')" style="margin-top: 15px; background: #008F5D; color: white; border: none; padding: 10px; cursor: pointer; font-weight: bold; width: 100%; border-radius: 10px;">📥 Download</button>`
                : `<div style="height:160px; display:flex; align-items:center; justify-content:center; color:#ccc;">Belum Upload</div>`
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
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#F1FAF6]">
      <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-[#008F5D]"></div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F1FAF6] font-sans pt-10 pb-20">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="bg-white p-8 rounded-4xl shadow-xl border border-green-50 mb-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-[#008F5D] rounded-2xl flex items-center justify-center text-white font-bold text-xl uppercase">{user?.name?.charAt(0)}</div>
            <h1 className="text-3xl font-black text-[#006341]">Halo, {user?.name}! 👋</h1>
          </div>
          <button onClick={handleLogout} className="bg-red-50 text-red-600 px-6 py-3 rounded-2xl font-bold hover:bg-red-600 hover:text-white transition-all">🚪 Keluar</button>
        </div>

        <div className="flex gap-2 mb-8 bg-white p-2 rounded-2xl shadow-sm w-fit border border-green-50">
          {['pendaftaran','postingan', 'artikel', 'pembayaran'].map((tab) => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className={`px-8 py-3 rounded-xl font-bold capitalize transition-all ${activeTab === tab ? 'bg-[#008F5D] text-white shadow-lg' : 'text-gray-400'}`}>
              {tab}
            </button>
          ))}
        </div>

        <div className="grid lg:grid-cols-12 gap-10">
          {(activeTab === 'postingan' || activeTab === 'artikel') && (
            <div className="lg:col-span-4">
              <div className="bg-white p-8 rounded-4xl shadow-xl border border-green-50 sticky top-24">
                <h2 className="text-xl font-black text-[#006341] mb-6 uppercase tracking-tight">➕ Buat {activeTab}</h2>
                <form onSubmit={handleSubmitPost} className="space-y-4">
                  <input type="text" placeholder="Judul..." required className="w-full p-4 bg-gray-50 rounded-2xl border border-gray-100 outline-none" value={newData.title} onChange={(e) => setNewData({...newData, title: e.target.value})} />
                  <select className="w-full p-4 bg-gray-50 rounded-2xl border border-gray-100 outline-none" value={newData.category} onChange={(e) => setNewData({...newData, category: e.target.value})}>
                    <option value="Umum">Umum</option><option value="MI">MI Al-Khairiyah</option><option value="RA">RA Al-Khairiyah</option>
                  </select>
                  <textarea placeholder="Konten..." required className="w-full p-4 bg-gray-50 rounded-2xl border border-gray-100 outline-none h-32" value={newData.content} onChange={(e) => setNewData({...newData, content: e.target.value})}></textarea>
                  <input type="file" accept="image/*" className="w-full text-sm file:bg-green-50 file:text-green-700 file:border-0 file:rounded-full file:px-4 file:py-2" onChange={(e) => setNewData({...newData, image_file: e.target.files[0]})} />
                  <button type="submit" className="w-full bg-[#008F5D] text-white py-4 rounded-2xl font-bold">Terbitkan {activeTab}</button>
                </form>
              </div>
            </div>
          )}

          <div className={activeTab === 'pembayaran' || activeTab === 'pendaftaran' ? 'lg:col-span-12' : 'lg:col-span-8'}>
            {activeTab === 'pembayaran' ? (
               <div className="space-y-10">
                <div className="bg-white p-10 rounded-4xl shadow-xl border border-green-50">
                  <h2 className="text-2xl font-black text-[#006341] mb-8">⚙️ Edit Info Pembayaran</h2>
                  <form onSubmit={handleUpdatePayment} className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-4">
                      <input type="text" placeholder="Nama Bank" className="w-full p-4 bg-gray-50 rounded-2xl border border-gray-100 outline-none" value={payConfig.bank_name} onChange={(e) => setPayConfig({...payConfig, bank_name: e.target.value})} />
                      <input type="text" placeholder="No Rekening" className="w-full p-4 bg-gray-50 rounded-2xl border border-gray-100 outline-none" value={payConfig.account_number} onChange={(e) => setPayConfig({...payConfig, account_number: e.target.value})} />
                      <input type="text" placeholder="Atas Nama" className="w-full p-4 bg-gray-50 rounded-2xl border border-gray-100 outline-none" value={payConfig.account_name} onChange={(e) => setPayConfig({...payConfig, account_name: e.target.value})} />
                    </div>
                    <div className="space-y-4">
                      <input type="text" placeholder="WhatsApp" className="w-full p-4 bg-gray-50 rounded-2xl border border-gray-100 outline-none" value={payConfig.whatsapp_number} onChange={(e) => setPayConfig({...payConfig, whatsapp_number: e.target.value})} />
                      <textarea placeholder="Instruksi" className="w-full p-4 bg-gray-50 rounded-2xl border border-gray-100 outline-none h-24" value={payConfig.instruction_text} onChange={(e) => setPayConfig({...payConfig, instruction_text: e.target.value})}></textarea>
                      <input type="file" className="w-full text-sm" onChange={(e) => setPayConfig({...payConfig, qris_file: e.target.files[0]})} />
                    </div>
                    <button type="submit" className="md:col-span-2 w-full bg-[#008F5D] text-white py-4 rounded-2xl font-bold">Simpan Perubahan</button>
                  </form>
                </div>
                {/* PREVIEW PEMBAYARAN AKTIF - TETAP ADA */}
                <div className="bg-white p-10 rounded-4xl shadow-xl border border-green-50">
                  <h2 className="text-2xl font-black text-[#006341] mb-6 px-2">💳 Info Pembayaran Aktif</h2>
                  <div className="overflow-hidden border border-gray-100 rounded-3xl">
                    <table className="w-full text-left">
                      <thead className="bg-gray-50 text-[#006341] text-xs uppercase font-bold">
                        <tr><th className="p-5">Bank</th><th className="p-5">Rekening / Atas Nama</th><th className="p-5">WhatsApp</th><th className="p-5 text-center">QRIS</th></tr>
                      </thead>
                      <tbody className="text-sm divide-y divide-gray-100">
                        <tr>
                          <td className="p-5 font-bold">{payConfig.bank_name || '-'}</td>
                          <td className="p-5"><span className="font-mono text-[#008F5D]">{payConfig.account_number || '-'}</span><br/>{payConfig.account_name || '-'}</td>
                          <td className="p-5">{payConfig.whatsapp_number || '-'}</td>
                          <td className="p-5 text-center">
                            {payConfig.qris_image ? <img src={`http://localhost:5000/uploads/${payConfig.qris_image}`} alt="QRIS" className="h-12 mx-auto rounded-lg cursor-pointer" onClick={() => Swal.fire({ imageUrl: `http://localhost:5000/uploads/${payConfig.qris_image}` })} /> : '-'}
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            ) : activeTab === 'pendaftaran' ? (
              <div className="bg-white rounded-4xl shadow-xl overflow-hidden border border-green-50">
                  <table className="w-full text-left">
                    <thead className="bg-green-50 text-[#006341] text-xs uppercase font-bold">
                      <tr><th className="p-5">Murid</th><th className="p-5">Jenjang</th><th className="p-5">Wali (WA)</th><th className="p-5 text-center">Berkas</th><th className="p-5">Status</th><th className="p-5 text-center">Aksi</th></tr>
                    </thead>
                    <tbody className="text-sm text-gray-600 divide-y">
                      {registrations.map((reg) => (
                        <tr key={reg.id} className="hover:bg-green-50/30">
                          <td className="p-5"><span className="font-bold text-gray-800">{reg.nama_anak}</span><br/><span className="text-[10px] text-gray-400">{reg.nik_anak}</span></td>
                          <td className="p-5"><span className={`px-3 py-1 rounded-full text-[10px] font-bold ${reg.jenjang === 'MI' ? 'bg-blue-100 text-blue-600' : 'bg-yellow-100 text-yellow-600'}`}>{reg.jenjang}</span></td>
                          <td className="p-5"><span>{reg.nama_wali}</span><br/><a href={`https://wa.me/${reg.whatsapp}`} className="text-[#008F5D] text-xs font-bold" target="_blank" rel="noreferrer">📞 {reg.whatsapp}</a></td>
                          <td className="p-5 text-center">
                            <button onClick={() => handleViewDocs(reg)} className={`w-10 h-10 rounded-xl ${reg.akta_kelahiran || reg.foto_anak ? 'bg-green-100 text-green-600 hover:bg-green-600 hover:text-white' : 'bg-gray-100 text-gray-300'}`}>👁️</button>
                          </td>
                          <td className="p-5"><select value={reg.status} onChange={(e) => handleUpdateStatus(reg.id, e.target.value)} className="p-1 rounded font-bold text-xs border border-gray-100"><option value="Pending">Pending</option><option value="Diterima">Diterima</option><option value="Ditolak">Ditolak</option></select></td>
                          <td className="p-5 text-center"><button onClick={() => handleDelete(reg.id, 'registrations')} className="text-red-500 bg-red-50 w-10 h-10 rounded-xl transition-all">🗑️</button></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {(activeTab === 'postingan' ? posts : articles).map((item) => (
                  <div key={item.id} className="bg-white p-5 rounded-3xl shadow-sm border border-green-50 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      {item.image && <img src={`http://localhost:5000/uploads/${item.image}`} className="w-12 h-12 rounded-xl object-cover" alt="thumb" />}
                      <div><span className="text-[10px] font-black bg-green-50 text-[#008F5D] px-2 py-0.5 rounded-full">{item.category}</span><h4 className="font-bold text-gray-800 line-clamp-1">{item.title}</h4></div>
                    </div>
                    <button onClick={() => handleDelete(item.id, activeTab)} className="w-10 h-10 bg-red-50 text-red-500 rounded-xl flex items-center justify-center">🗑️</button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;