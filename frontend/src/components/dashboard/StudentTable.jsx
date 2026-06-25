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
    Swal.fire({
      title: 'Menyimpan data...',
      text: 'Sedang memproses ke penyimpanan lokal',
      allowOutsideClick: false,
      didOpen: () => {
        Swal.showLoading();
      }
    });
    try {
      if (formData.id) {
        await api.put(`/students/${formData.id}`, formData);
        Swal.fire({
          icon: 'success',
          title: 'Berhasil',
          text: 'Data murid diperbarui',
          confirmButtonColor: '#008F5D',
          borderRadius: '2rem'
        });
      } else {
        await api.post('/students', formData);
        Swal.fire({
          icon: 'success',
          title: 'Berhasil',
          text: 'Murid baru ditambahkan',
          confirmButtonColor: '#008F5D',
          borderRadius: '2rem'
        });
      }
      setShowModal(false);
      resetForm();
      fetchStudents();
    } catch (err) {
      Swal.fire({
        icon: 'error',
        title: 'Gagal',
        text: err.response?.data?.message || 'Terjadi kesalahan',
        confirmButtonColor: '#008F5D'
      });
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
      title: 'Hapus data murid?',
      text: "Data yang dihapus tidak dapat dikembalikan!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#9ca3af',
      confirmButtonText: 'Ya, Hapus',
      cancelButtonText: 'Batal',
      borderRadius: '2rem'
    }).then(async (result) => {
      if (result.isConfirmed) {
        Swal.fire({
          title: 'Menghapus data...',
          allowOutsideClick: false,
          didOpen: () => {
            Swal.showLoading();
          }
        });
        try {
          await api.delete(`/students/${id}`);
          fetchStudents();
          Swal.fire({
            icon: 'success',
            title: 'Terhapus!',
            text: 'Data murid berhasil dihapus.',
            confirmButtonColor: '#008F5D',
            borderRadius: '2rem'
          });
        } catch (err) {
          Swal.fire('Gagal', 'Gagal menghapus data.', 'error');
        }
      }
    });
  };

  return (
    <div className="bg-white rounded-[2.5rem] shadow-2xl shadow-[#006341]/5 border border-green-100 overflow-hidden transition-all duration-300">
      {/* 1. HEADER & SEARCH BAR */}
      <div className="p-6 md:p-8 border-b border-gray-100 flex flex-col md:flex-row gap-4 justify-between items-center bg-white">
        <div className="flex gap-2 bg-[#F1FAF6] p-1.5 rounded-2xl w-full md:w-fit border border-green-50">
          <button 
            onClick={() => { setSubTab('MI'); setSelectedClass('1'); }} 
            className={`flex-1 md:flex-none px-8 py-2.5 rounded-xl font-bold text-sm transition-all duration-300 cursor-pointer ${subTab === 'MI' ? 'bg-[#008F5D] text-white shadow-md' : 'text-gray-500 hover:text-[#008F5D]'}`}
          >
            Unit MI
          </button>
          <button 
            onClick={() => setSubTab('RA')} 
            className={`flex-1 md:flex-none px-8 py-2.5 rounded-xl font-bold text-sm transition-all duration-300 cursor-pointer ${subTab === 'RA' ? 'bg-[#008F5D] text-white shadow-md' : 'text-gray-500 hover:text-[#008F5D]'}`}
          >
            Unit RA
          </button>
        </div>

        {/* SEARCH INPUT */}
        <div className="relative w-full md:w-72">
          <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-gray-400">🔍</span>
          <input 
            type="text" 
            placeholder="Cari nama / NIK..." 
            className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl outline-none focus:ring-2 focus:ring-[#008F5D] focus:bg-white focus:border-transparent transition-all text-sm font-medium"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <button 
          onClick={() => { resetForm(); setShowModal(true); }} 
          className="w-full md:w-fit bg-[#008F5D] hover:bg-[#006341] text-white px-6 py-3 rounded-2xl font-black text-sm flex items-center justify-center gap-2 transition-all shadow-lg shadow-green-100 cursor-pointer"
        >
          <span>➕</span> Tambah Murid
        </button>
      </div>

      {/* 2. FILTER ANGKATAN */}
      <div className="px-6 py-4 md:px-8 bg-gray-50/50 border-b border-gray-100 flex items-center gap-4 overflow-x-auto">
        <span className="text-[10px] font-black text-[#006341] uppercase tracking-widest shrink-0">Angkatan:</span>
        <div className="flex gap-2">
          {years.map(y => (
            <button 
              key={y} 
              onClick={() => setSelectedYear(y)} 
              className={`px-4 py-2 rounded-xl text-xs font-black transition-all duration-300 cursor-pointer border ${selectedYear === y ? 'bg-[#008F5D] text-white border-[#008F5D] shadow-md shadow-green-50' : 'bg-white text-gray-500 border-gray-200 hover:border-[#008F5D]/30'}`}
            >
              {y}
            </button>
          ))}
        </div>
      </div>

      {/* 3. FILTER KELAS (MI ONLY) */}
      {subTab === 'MI' && (
        <div className="px-6 py-4 md:px-8 bg-white border-b border-gray-100 flex items-center gap-4">
          <span className="text-[10px] font-black text-[#006341] uppercase tracking-widest shrink-0">Kelas:</span>
          <div className="flex gap-2">
            {classes.map(c => (
              <button 
                key={c} 
                onClick={() => setSelectedClass(c)} 
                className={`w-10 h-10 rounded-full font-black text-xs transition-all duration-300 border cursor-pointer ${selectedClass === c ? 'bg-[#008F5D] text-white border-[#008F5D] shadow-md' : 'bg-white text-gray-400 border-gray-200 hover:border-[#008F5D]/30'}`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 4. TABEL MURID */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead className="bg-[#F1FAF6] text-[#006341] text-[10px] uppercase font-black tracking-widest border-b border-green-50">
            <tr>
              <th className="p-5 w-16 text-center">No</th> {/* Kolom Nomor */}
              <th className="p-5">Murid</th>
              <th className="p-5">Wali & Kontak</th>
              <th className="p-5">Alamat Lengkap</th>
              <th className="p-5 text-center">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 text-sm">
            {loading ? (
              <tr><td colSpan="5" className="p-16 text-center animate-pulse text-gray-400 font-extrabold">Memproses Data...</td></tr>
            ) : filteredStudents.length === 0 ? (
              <tr><td colSpan="5" className="p-24 text-center italic text-gray-400">Data murid tidak ditemukan untuk filter ini.</td></tr>
            ) : (
              filteredStudents.map((s, index) => (
                <tr key={s.id} className="hover:bg-green-50/20 transition-all duration-200">
                  <td className="p-5 text-center text-gray-400 font-bold text-xs">{index + 1}</td> {/* Nomor Urut Dinamis */}
                  <td className="p-5">
                    <div className="font-extrabold text-gray-800 text-base">
                      {getHighlightedText(s.nama_lengkap, searchTerm)}
                    </div>
                    <div className="text-[10px] text-gray-400 font-mono mt-1">
                      NIK: {getHighlightedText(s.nik, searchTerm)}
                    </div>
                  </td>
                  <td className="p-5">
                    <div className="font-bold text-gray-700">{s.nama_wali || '-'}</div>
                    {s.nomor_orang_tua && (
                      <a href={`https://wa.me/${s.nomor_orang_tua}`} target="_blank" rel="noreferrer" className="text-[#008F5D] text-xs font-bold flex items-center gap-1.5 mt-1.5 hover:underline">
                        <span>📱</span> {s.nomor_orang_tua}
                      </a>
                    )}
                  </td>
                  <td className="p-5">
                    <p className="text-xs text-gray-500 max-w-[280px] line-clamp-2 leading-relaxed" title={s.alamat_lengkap}>
                      {s.alamat_lengkap || '-'}
                    </p>
                  </td>
                  <td className="p-5">
                    <div className="flex justify-center gap-2">
                      <button onClick={() => handleEdit(s)} className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl hover:bg-blue-600 hover:text-white transition-all flex items-center justify-center cursor-pointer font-bold shadow-sm">✏️</button>
                      <button onClick={() => handleDelete(s.id)} className="w-10 h-10 bg-red-50 text-red-500 rounded-xl hover:bg-red-500 hover:text-white transition-all flex items-center justify-center cursor-pointer font-bold shadow-sm">🗑️</button>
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
          <div className="bg-white rounded-[2.5rem] w-full max-w-lg shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300 border border-green-50">
            <div className="bg-gradient-to-r from-[#008F5D] to-[#006341] p-8 text-white">
              <h3 className="text-2xl font-black">{formData.id ? '✏️ Edit Data Murid' : '➕ Tambah Murid Baru'}</h3>
              <p className="text-sm opacity-90 mt-1">Unit {formData.jenjang} - Angkatan {formData.angkatan}</p>
            </div>
            
            <form onSubmit={handleSubmit} className="p-8 space-y-5">
              <div className="space-y-4">
                <div>
                  <label className="block text-[10px] font-black text-[#006341] uppercase tracking-widest mb-1.5 ml-1">Nama Lengkap Murid</label>
                  <input type="text" name="nama_lengkap" placeholder="Nama Lengkap" value={formData.nama_lengkap} onChange={handleChange} className="w-full p-4 bg-gray-50 rounded-2xl border border-gray-200 outline-none focus:ring-2 focus:ring-[#008F5D] focus:bg-white focus:border-transparent transition-all text-gray-700 font-medium" required />
                </div>
                <div>
                  <label className="block text-[10px] font-black text-[#006341] uppercase tracking-widest mb-1.5 ml-1">Nomor Induk Kependudukan (NIK)</label>
                  <input type="text" name="nik" placeholder="16 Digit NIK" value={formData.nik} onChange={handleChange} className="w-full p-4 bg-gray-50 rounded-2xl border border-gray-200 outline-none focus:ring-2 focus:ring-[#008F5D] focus:bg-white focus:border-transparent transition-all text-gray-700 font-medium" required />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-black text-[#006341] uppercase tracking-widest mb-1.5 ml-1">Nama Wali</label>
                    <input type="text" name="nama_wali" placeholder="Nama Wali" value={formData.nama_wali} onChange={handleChange} className="w-full p-4 bg-gray-50 rounded-2xl border border-gray-200 outline-none focus:ring-2 focus:ring-[#008F5D] focus:bg-white focus:border-transparent transition-all text-gray-700 font-medium" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black text-[#006341] uppercase tracking-widest mb-1.5 ml-1">No. WA Orang Tua</label>
                    <input type="text" name="nomor_orang_tua" placeholder="Contoh: 628..." value={formData.nomor_orang_tua} onChange={handleChange} className="w-full p-4 bg-gray-50 rounded-2xl border border-gray-200 outline-none focus:ring-2 focus:ring-[#008F5D] focus:bg-white focus:border-transparent transition-all text-gray-700 font-medium" />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-black text-[#006341] uppercase tracking-widest mb-1.5 ml-1">Alamat Lengkap</label>
                  <textarea name="alamat_lengkap" placeholder="Alamat Lengkap..." value={formData.alamat_lengkap} onChange={handleChange} className="w-full p-4 bg-gray-50 rounded-2xl border border-gray-200 outline-none focus:ring-2 focus:ring-[#008F5D] focus:bg-white focus:border-transparent transition-all text-gray-700 font-medium h-24 resize-none" />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-[#006341] uppercase tracking-widest ml-1">ANGKATAN</label>
                    <select name="angkatan" value={formData.angkatan} onChange={handleChange} className="w-full p-4 bg-gray-50 border border-gray-200 rounded-2xl outline-none focus:ring-2 focus:ring-[#008F5D] focus:bg-white transition-all text-gray-700 font-bold">
                      {years.map(y => <option key={y} value={y}>{y}</option>)}
                    </select>
                  </div>
                  {formData.jenjang === 'MI' && (
                    <div className="space-y-1">
                      <label className="text-[10px] font-black text-[#006341] uppercase tracking-widest ml-1">KELAS</label>
                      <select name="kelas" value={formData.kelas} onChange={handleChange} className="w-full p-4 bg-gray-50 border border-gray-200 rounded-2xl outline-none focus:ring-2 focus:ring-[#008F5D] focus:bg-white transition-all text-gray-700 font-bold">
                        {classes.map(c => <option key={c} value={c}>Kelas {c}</option>)}
                      </select>
                    </div>
                  )}
                </div>
              </div>
              
              <div className="flex gap-4 pt-4">
                <button type="button" onClick={() => setShowModal(false)} className="flex-1 py-4 font-black text-gray-400 hover:bg-gray-50 rounded-2xl transition-all cursor-pointer text-center text-sm">Batal</button>
                <button type="submit" className="flex-1 py-4 font-black bg-[#008F5D] text-white rounded-2xl shadow-lg shadow-green-200 hover:bg-[#006341] transition-all cursor-pointer text-center text-sm">Simpan</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentTable;