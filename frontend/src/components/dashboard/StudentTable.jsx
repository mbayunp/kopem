import React, { useState, useEffect } from 'react';
import api from '../../api/axios';
import Swal from 'sweetalert2';

const StudentTable = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  
  // State untuk Pencarian
  const [searchTerm, setSearchTerm] = useState("");

  // States Filter
  const [subTab, setSubTab] = useState('MI');
  const [selectedYear, setSelectedYear] = useState('2025/2026');
  const [selectedClass, setSelectedClass] = useState('1');

  // State Form
  const [formData, setFormData] = useState({
    id: null,
    nama_lengkap: '',
    nik: '',
    jenjang: 'MI',
    angkatan: '2025/2026',
    kelas: '1',
    nama_wali: '',
    nomor_orang_tua: '',
    alamat_lengkap: ''
  });

  const years = ['2025/2026', '2026/2027', '2027/2028', '2028/2029'];
  const classes = ['1', '2', '3', '4', '5', '6'];

  const fetchStudents = async () => {
    setLoading(true);
    try {
      let url = `/students?jenjang=${subTab}&angkatan=${selectedYear}`;
      if (subTab === 'MI') url += `&kelas=${selectedClass}`;
      const res = await api.get(url);
      setStudents(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error("Gagal ambil data:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { 
    fetchStudents(); 
  }, [subTab, selectedYear, selectedClass]);

  // Fungsi Filter Pencarian (Client-side)
  const filteredStudents = students.filter((s) =>
    s.nama_lengkap.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.nik.includes(searchTerm)
  );

  // Fungsi Helper untuk Highlight Teks
  const getHighlightedText = (text, highlight) => {
    if (!highlight.trim()) {
      return text;
    }
    const parts = text.split(new RegExp(`(${highlight})`, 'gi'));
    return (
      <span>
        {parts.map((part, i) => (
          <span 
            key={i} 
            className={part.toLowerCase() === highlight.toLowerCase() ? "bg-yellow-200 font-bold rounded-sm px-0.5" : ""}
          >
            {part}
          </span>
        ))}
      </span>
    );
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (formData.id) {
        await api.put(`/students/${formData.id}`, formData);
        Swal.fire('Berhasil', 'Data murid diperbarui', 'success');
      } else {
        await api.post('/students', formData);
        Swal.fire('Berhasil', 'Murid baru ditambahkan', 'success');
      }
      setShowModal(false);
      resetForm();
      fetchStudents();
    } catch (err) {
      Swal.fire('Gagal', err.response?.data?.message || 'Terjadi kesalahan', 'error');
    }
  };

  const resetForm = () => {
    setFormData({ 
      id: null, 
      nama_lengkap: '', 
      nik: '', 
      jenjang: subTab, 
      angkatan: selectedYear, 
      kelas: selectedClass, 
      nama_wali: '',
      nomor_orang_tua: '',
      alamat_lengkap: ''
    });
  };

  const handleEdit = (student) => {
    setFormData(student);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    Swal.fire({
      title: 'Hapus data?',
      text: "Data permanen akan hilang!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      confirmButtonText: 'Ya, Hapus'
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await api.delete(`/students/${id}`);
          fetchStudents();
          Swal.fire('Terhapus!', 'Data berhasil dihapus.', 'success');
        } catch (err) {
          Swal.fire('Gagal', 'Gagal menghapus data.', 'error');
        }
      }
    });
  };

  return (
    <div className="bg-white rounded-4xl shadow-xl border border-green-50 overflow-hidden">
      {/* 1. HEADER & SEARCH BAR */}
      <div className="p-6 border-b flex flex-col md:flex-row gap-4 justify-between items-center bg-white">
        <div className="flex gap-2 bg-gray-100 p-1.5 rounded-2xl w-full md:w-fit">
          <button onClick={() => { setSubTab('MI'); setSelectedClass('1'); }} className={`flex-1 md:flex-none px-8 py-2 rounded-xl font-bold transition-all ${subTab === 'MI' ? 'bg-white text-[#006341] shadow-sm' : 'text-gray-400'}`}>Unit MI</button>
          <button onClick={() => setSubTab('RA')} className={`flex-1 md:flex-none px-8 py-2 rounded-xl font-bold transition-all ${subTab === 'RA' ? 'bg-white text-[#006341] shadow-sm' : 'text-gray-400'}`}>Unit RA</button>
        </div>

        {/* SEARCH INPUT */}
        <div className="relative w-full md:w-64">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3">🔍</span>
          <input 
            type="text" 
            placeholder="Cari nama / NIK..." 
            className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:ring-2 focus:ring-green-500/20 transition-all text-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <button onClick={() => { resetForm(); setShowModal(true); }} className="w-full md:w-fit bg-[#008F5D] hover:bg-[#007a4f] text-white px-5 py-2.5 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-md">
          <span>➕</span> Tambah Murid
        </button>
      </div>

      {/* 2. FILTER ANGKATAN */}
      <div className="px-6 py-4 bg-gray-50/50 border-b border-gray-100 flex items-center gap-4 overflow-x-auto">
        <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Angkatan:</span>
        <div className="flex gap-2">
          {years.map(y => (
            <button key={y} onClick={() => setSelectedYear(y)} className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${selectedYear === y ? 'bg-[#008F5D] text-white' : 'bg-white text-gray-400 border border-gray-200'}`}>
              {y}
            </button>
          ))}
        </div>
      </div>

      {/* 3. FILTER KELAS (MI ONLY) */}
      {subTab === 'MI' && (
        <div className="px-6 py-4 bg-white border-b border-gray-100 flex items-center gap-4">
          <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Kelas:</span>
          <div className="flex gap-2">
            {classes.map(c => (
              <button key={c} onClick={() => setSelectedClass(c)} className={`w-9 h-9 rounded-full font-bold text-xs transition-all border ${selectedClass === c ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-gray-400 border border-gray-200 hover:border-blue-300'}`}>
                {c}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 4. TABEL MURID */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead className="bg-gray-50 text-[#006341] text-[10px] uppercase font-black tracking-widest">
            <tr>
              <th className="p-5 w-12">No</th> {/* Kolom Nomor */}
              <th className="p-5">Murid</th>
              <th className="p-5">Wali & Kontak</th>
              <th className="p-5">Alamat Lengkap</th>
              <th className="p-5 text-center">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {loading ? (
              <tr><td colSpan="5" className="p-10 text-center animate-pulse text-gray-400 font-bold">Memproses Data...</td></tr>
            ) : filteredStudents.length === 0 ? (
              <tr><td colSpan="5" className="p-20 text-center italic text-gray-300">Data tidak ditemukan untuk filter ini.</td></tr>
            ) : (
              filteredStudents.map((s, index) => (
                <tr key={s.id} className="hover:bg-green-50/30 transition-colors">
                  <td className="p-5 text-gray-400 font-bold text-xs">{index + 1}</td> {/* Nomor Urut */}
                  <td className="p-5">
                    <div className="font-bold text-gray-800">
                      {getHighlightedText(s.nama_lengkap, searchTerm)}
                    </div>
                    <div className="text-[10px] text-gray-400 font-mono">
                      NIK: {getHighlightedText(s.nik, searchTerm)}
                    </div>
                  </td>
                  <td className="p-5">
                    <div className="font-bold text-gray-700">{s.nama_wali || '-'}</div>
                    {s.nomor_orang_tua && (
                      <a href={`https://wa.me/${s.nomor_orang_tua}`} target="_blank" rel="noreferrer" className="text-[#008F5D] text-xs font-bold flex items-center gap-1 mt-1">
                        📱 {s.nomor_orang_tua}
                      </a>
                    )}
                  </td>
                  <td className="p-5">
                    <p className="text-xs text-gray-500 max-w-[250px] line-clamp-2" title={s.alamat_lengkap}>
                      {s.alamat_lengkap || '-'}
                    </p>
                  </td>
                  <td className="p-5">
                    <div className="flex justify-center gap-2">
                      <button onClick={() => handleEdit(s)} className="w-9 h-9 bg-blue-50 text-blue-600 rounded-xl hover:bg-blue-600 hover:text-white transition-all flex items-center justify-center">✏️</button>
                      <button onClick={() => handleDelete(s.id)} className="w-9 h-9 bg-red-50 text-red-500 rounded-xl hover:bg-red-500 hover:text-white transition-all flex items-center justify-center">🗑️</button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* 5. MODAL FORM */}
      {showModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[999] flex items-center justify-center p-4">
          <div className="bg-white rounded-4xl w-full max-w-lg shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
            <div className="bg-[#008F5D] p-8 text-white">
              <h3 className="text-2xl font-black">{formData.id ? '✏️ Edit Data' : '➕ Murid Baru'}</h3>
              <p className="text-sm opacity-70 mt-1">Unit {formData.jenjang} - Angkatan {formData.angkatan}</p>
            </div>
            
            <form onSubmit={handleSubmit} className="p-8 space-y-5">
              <div className="space-y-4">
                <input type="text" name="nama_lengkap" placeholder="Nama Lengkap Murid" value={formData.nama_lengkap} onChange={handleChange} className="w-full p-4 bg-gray-50 rounded-2xl border border-gray-100 outline-none focus:ring-2 focus:ring-green-500/20 transition-all" required />
                <input type="text" name="nik" placeholder="Nomor Induk Kependudukan (NIK)" value={formData.nik} onChange={handleChange} className="w-full p-4 bg-gray-50 rounded-2xl border border-gray-100 outline-none" required />
                
                <div className="grid grid-cols-2 gap-4">
                  <input type="text" name="nama_wali" placeholder="Nama Wali" value={formData.nama_wali} onChange={handleChange} className="w-full p-4 bg-gray-50 rounded-2xl border border-gray-100 outline-none" />
                  <input type="text" name="nomor_orang_tua" placeholder="No. WA (62...)" value={formData.nomor_orang_tua} onChange={handleChange} className="w-full p-4 bg-gray-50 rounded-2xl border border-gray-100 outline-none" />
                </div>

                <textarea name="alamat_lengkap" placeholder="Alamat Lengkap..." value={formData.alamat_lengkap} onChange={handleChange} className="w-full p-4 bg-gray-50 rounded-2xl border border-gray-100 outline-none h-24 resize-none" />

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-400 ml-2">ANGKATAN</label>
                    <select name="angkatan" value={formData.angkatan} onChange={handleChange} className="w-full p-4 bg-gray-100 rounded-2xl border-none outline-none font-bold text-gray-700">
                      {years.map(y => <option key={y} value={y}>{y}</option>)}
                    </select>
                  </div>
                  {formData.jenjang === 'MI' && (
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-gray-400 ml-2">KELAS</label>
                      <select name="kelas" value={formData.kelas} onChange={handleChange} className="w-full p-4 bg-gray-100 rounded-2xl border-none outline-none font-bold text-gray-700">
                        {classes.map(c => <option key={c} value={c}>Kelas {c}</option>)}
                      </select>
                    </div>
                  )}
                </div>
              </div>
              
              <div className="flex gap-4 pt-4">
                <button type="button" onClick={() => setShowModal(false)} className="flex-1 py-4 font-bold text-gray-400 hover:bg-gray-50 rounded-2xl transition-all">Batal</button>
                <button type="submit" className="flex-1 py-4 font-bold bg-[#008F5D] text-white rounded-2xl shadow-lg shadow-green-200 hover:bg-[#007a4f] transition-all">Simpan Perubahan</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentTable;