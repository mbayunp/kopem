import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import api from '../api/axios';
import Swal from 'sweetalert2';

const Pendaftaran = () => {
  const [formData, setFormData] = useState({
    nama_anak: "",
    nik_anak: "",
    tempat_lahir: "",
    tanggal_lahir: "",
    jenjang: "MI",
    nama_wali: "",
    whatsapp: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
    const response = await api.post('/auth/register-student', formData);      if (response.status === 201) {
        Swal.fire({
          icon: 'success',
          title: 'Pendaftaran Berhasil!',
          text: 'Data Anda telah kami terima. Mohon tunggu konfirmasi dari pihak sekolah via WhatsApp.',
          confirmButtonColor: '#008F5D',
        });
        // Reset Form
        setFormData({
          nama_anak: "", nik_anak: "", tempat_lahir: "", 
          tanggal_lahir: "", jenjang: "MI", nama_wali: "", whatsapp: ""
        });
      }
    } catch (error) {
      Swal.fire({
        icon: 'error',
        title: 'Gagal Mendaftar',
        text: error.response?.data?.msg || 'Terjadi kesalahan, silakan coba lagi.',
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#F1FAF6] font-sans">
      <Navbar />
      <main className="max-w-4xl mx-auto px-6 py-16">
        <div className="bg-white p-8 md:p-12 rounded-[3rem] shadow-2xl shadow-green-900/5 border border-green-50">
          <div className="text-center mb-10">
            <span className="bg-green-100 text-[#008F5D] text-xs font-black px-4 py-1.5 rounded-full uppercase tracking-widest">
              Penerimaan Peserta Didik Baru (PPDB)
            </span>
            <h1 className="text-4xl font-black text-[#006341] mt-4">Formulir Pendaftaran</h1>
            <p className="text-gray-400 mt-2 font-medium text-sm">
              Yayasan Hidayatul Mubtadiin Alkhairiyah (MI & RA)
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* --- DATA CALON MURID --- */}
            <div>
              <h3 className="text-lg font-bold text-[#006341] mb-4 flex items-center gap-2">
                <span className="bg-green-600 text-white w-7 h-7 rounded-full flex items-center justify-center text-xs">1</span>
                Identitas Calon Murid
              </h3>
              <div className="grid md:grid-cols-2 gap-5">
                <div className="col-span-2 md:col-span-1">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Nama Lengkap Anak</label>
                  <input type="text" name="nama_anak" value={formData.nama_anak} onChange={handleChange} required 
                         className="w-full mt-2 p-4 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:ring-2 focus:ring-[#008F5D] focus:bg-white transition-all" placeholder="Sesuai Akta Kelahiran" />
                </div>
                <div className="col-span-2 md:col-span-1">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">NIK Anak</label>
                  <input type="text" name="nik_anak" value={formData.nik_anak} onChange={handleChange} required 
                         className="w-full mt-2 p-4 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:ring-2 focus:ring-[#008F5D] focus:bg-white transition-all" placeholder="16 Digit NIK" />
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Tempat Lahir</label>
                  <input type="text" name="tempat_lahir" value={formData.tempat_lahir} onChange={handleChange} required 
                         className="w-full mt-2 p-4 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:ring-2 focus:ring-[#008F5D] focus:bg-white transition-all" />
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Tanggal Lahir</label>
                  <input type="date" name="tanggal_lahir" value={formData.tanggal_lahir} onChange={handleChange} required 
                         className="w-full mt-2 p-4 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:ring-2 focus:ring-[#008F5D] focus:bg-white transition-all" />
                </div>
              </div>
            </div>

            {/* --- DATA SEKOLAH TUJUAN --- */}
            <div>
              <h3 className="text-lg font-bold text-[#006341] mb-4 flex items-center gap-2">
                <span className="bg-green-600 text-white w-7 h-7 rounded-full flex items-center justify-center text-xs">2</span>
                Tujuan Sekolah
              </h3>
              <select name="jenjang" value={formData.jenjang} onChange={handleChange}
                      className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:ring-2 focus:ring-[#008F5D] focus:bg-white transition-all">
                <option value="MI">MI Al-Khairiyah</option>
                <option value="RA">RA Al-Khairiyah</option>
              </select>
            </div>

            {/* --- DATA ORANG TUA --- */}
            <div>
              <h3 className="text-lg font-bold text-[#006341] mb-4 flex items-center gap-2">
                <span className="bg-green-600 text-white w-7 h-7 rounded-full flex items-center justify-center text-xs">3</span>
                Informasi Wali Murid
              </h3>
              <div className="grid md:grid-cols-2 gap-5">
                <div>
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Nama Wali</label>
                  <input type="text" name="nama_wali" value={formData.nama_wali} onChange={handleChange} required 
                         className="w-full mt-2 p-4 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:ring-2 focus:ring-[#008F5D] focus:bg-white transition-all" />
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">No. WhatsApp (Aktif)</label>
                  <input type="text" name="whatsapp" value={formData.whatsapp} onChange={handleChange} required 
                         className="w-full mt-2 p-4 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:ring-2 focus:ring-[#008F5D] focus:bg-white transition-all" placeholder="Contoh: 08123456789" />
                </div>
              </div>
            </div>

            <button className="w-full bg-[#008F5D] hover:bg-[#006341] text-white py-5 rounded-[2rem] font-bold text-lg transition-all shadow-xl shadow-green-100">
              Kirim Pendaftaran
            </button>
          </form>
        </div>
      </main>
    </div>
  );
};

export default Pendaftaran;