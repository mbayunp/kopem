import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import api from '../api/axios';
import Swal from 'sweetalert2';

const VerifikasiBerkas = () => {
  const [nik, setNik] = useState("");
  const [isVerified, setIsVerified] = useState(false);
  const [loading, setLoading] = useState(false);
  const [files, setFiles] = useState({
    akta: null,
    kk: null
  });

  // Tahap 1: Cek NIK
  const handleCheckNIK = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      // Kita asumsikan ada endpoint GET untuk cek NIK
        const response = await api.get(`/check-registration/${nik}`);      if (response.data) {
        setIsVerified(true);
        Swal.fire('Data Ditemukan', `Halo, orang tua dari ${response.data.nama_anak}. Silakan lengkapi berkas Anda.`, 'success');
      }
    } catch (error) {
      Swal.fire('NIK Tidak Ditemukan', 'Mohon pastikan NIK yang Anda masukkan sudah benar dan terdaftar.', 'error');
    } finally {
      setLoading(false);
    }   
  };

  // Tahap 2: Upload Berkas
  const handleUpload = async (e) => {
    e.preventDefault();
    if (!files.akta || !files.kk) {
      return Swal.fire('Peringatan', 'Mohon pilih kedua berkas terlebih dahulu.', 'warning');
    }

    const formData = new FormData();
    formData.append('nik_anak', nik);
    formData.append('akta', files.akta);
    formData.append('kk', files.kk);

    setLoading(true);
    try {
      await api.post('/verify-berkas', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      Swal.fire('Berhasil!', 'Berkas Anda telah berhasil diunggah dan disimpan.', 'success');
      // Reset form
      setIsVerified(false);
      setNik("");
    } catch (error) {
      Swal.fire('Gagal Unggah', error.response?.data?.msg || 'Terjadi kesalahan.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F1FAF6] font-sans">
      <Navbar />
      <main className="max-w-3xl mx-auto px-6 py-16">
        <div className="bg-white p-8 md:p-12 rounded-[3rem] shadow-2xl border border-green-50">
          <div className="text-center mb-10">
            <h1 className="text-3xl font-black text-[#006341]">Verifikasi & Upload Berkas</h1>
            <p className="text-gray-400 mt-2 text-sm">Lengkapi dokumen administrasi calon murid tanpa perlu ke sekolah.</p>
          </div>

          {!isVerified ? (
            /* --- FORM CEK NIK --- */
            <form onSubmit={handleCheckNIK} className="space-y-6">
              <div className="bg-green-50 p-6 rounded-3xl border border-green-100">
                <label className="text-xs font-bold text-green-700 uppercase tracking-widest ml-1">Masukkan NIK Anak</label>
                <input 
                  type="text" 
                  value={nik} 
                  onChange={(e) => setNik(e.target.value)}
                  className="w-full mt-2 p-4 rounded-2xl border-none outline-none focus:ring-2 focus:ring-green-500 shadow-sm"
                  placeholder="Contoh: 3201xxxxxxxxxxxx"
                  required
                />
              </div>
              <button 
                type="submit" 
                disabled={loading}
                className="w-full bg-[#008F5D] text-white py-4 rounded-2xl font-bold hover:bg-[#006341] transition-all disabled:opacity-50"
              >
                {loading ? 'Mengecek...' : 'Cek Status Pendaftaran'}
              </button>
            </form>
          ) : (
            /* --- FORM UPLOAD BERKAS --- */
            <form onSubmit={handleUpload} className="space-y-8 animate-fade-in">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-600">Akta Kelahiran (JPG/PDF)</label>
                  <input 
                    type="file" 
                    onChange={(e) => setFiles({...files, akta: e.target.files[0]})}
                    className="block w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-green-50 file:text-green-700 hover:file:bg-green-100"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-600">Kartu Keluarga (JPG/PDF)</label>
                  <input 
                    type="file" 
                    onChange={(e) => setFiles({...files, kk: e.target.files[0]})}
                    className="block w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-green-50 file:text-green-700 hover:file:bg-green-100"
                  />
                </div>
              </div>
              <div className="flex gap-4 pt-4">
                <button 
                  type="button" 
                  onClick={() => setIsVerified(false)}
                  className="flex-1 bg-gray-100 text-gray-600 py-4 rounded-2xl font-bold hover:bg-gray-200"
                >
                  Batal
                </button>
                <button 
                  type="submit" 
                  disabled={loading}
                  className="flex-[2] bg-[#008F5D] text-white py-4 rounded-2xl font-bold hover:bg-[#006341] shadow-lg shadow-green-100 disabled:opacity-50"
                >
                  {loading ? 'Mengunggah...' : 'Unggah Berkas'}
                </button>
              </div>
            </form>
          )}
        </div>
      </main>
    </div>
  );
};

export default VerifikasiBerkas;