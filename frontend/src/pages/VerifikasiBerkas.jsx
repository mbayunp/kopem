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
    kk: null,
    ktp: null, // State baru untuk KTP
    foto: null  // State baru untuk Foto 3x4
  });

  // Tahap 1: Cek NIK
  const handleCheckNIK = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await api.get(`/check-registration/${nik}`);
      if (response.data) {
        setIsVerified(true);
        Swal.fire('Data Ditemukan', `Halo, orang tua dari ${response.data.nama_anak}. Silakan lengkapi berkas Anda.`, 'success');
      }
    } catch (error) {
      Swal.fire('NIK Tidak Ditemukan', error.response?.data?.msg || 'Mohon periksa kembali NIK yang Anda masukkan.', 'error');
    } finally {
      setLoading(false);
    }
  };

  // Tahap 2: Upload Berkas
  const handleUpload = async (e) => {
    e.preventDefault();
    
    // Validasi: Pastikan semua berkas telah dipilih
    if (!files.akta || !files.kk || !files.ktp || !files.foto) {
      return Swal.fire('Peringatan', 'Mohon lengkapi seluruh berkas (Akta, KK, KTP, dan Foto) terlebih dahulu.', 'warning');
    }

    const formData = new FormData();
    formData.append('nik_anak', nik);
    formData.append('akta', files.akta);
    formData.append('kk', files.kk);
    formData.append('ktp', files.ktp); // Tambahkan ke FormData
    formData.append('foto', files.foto); // Tambahkan ke FormData

    setLoading(true);
    try {
      await api.post('/verify-berkas', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      Swal.fire('Berhasil!', 'Berkas Anda telah berhasil diunggah dan disimpan.', 'success');
      
      // Reset form
      setIsVerified(false);
      setNik("");
      setFiles({ akta: null, kk: null, ktp: null, foto: null });
    } catch (error) {
      Swal.fire('Gagal Unggah', error.response?.data?.msg || 'Terjadi kesalahan saat mengunggah.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F1FAF6] font-sans">
      <Navbar />
      <main className="max-w-4xl mx-auto px-6 py-16">
        <div className="bg-white p-8 md:p-12 rounded-[3rem] shadow-2xl border border-green-50">
          <div className="text-center mb-10">
            <h1 className="text-3xl font-black text-[#006341]">Verifikasi & Upload Berkas</h1>
            <p className="text-gray-400 mt-2 text-sm">Lengkapi dokumen administrasi calon murid secara digital.</p>
          </div>

          {!isVerified ? (
            <form onSubmit={handleCheckNIK} className="space-y-6 max-w-md mx-auto">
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
                className="w-full bg-[#008F5D] text-white py-4 rounded-2xl font-bold hover:bg-[#006341] transition-all disabled:opacity-50 shadow-lg shadow-green-100"
              >
                {loading ? 'Mengecek...' : 'Cek Status Pendaftaran'}
              </button>
            </form>
          ) : (
            <form onSubmit={handleUpload} className="space-y-8 animate-fade-in">
              <div className="grid md:grid-cols-2 gap-8">
                {/* Berkas 1: Akta */}
                <div className="space-y-2 bg-gray-50 p-4 rounded-2xl border border-gray-100">
                  <label className="text-sm font-bold text-[#006341]">Akta Kelahiran (JPG/PDF)</label>
                  <input 
                    type="file" 
                    accept=".jpg,.jpeg,.png,.pdf"
                    onChange={(e) => setFiles({...files, akta: e.target.files[0]})}
                    className="block w-full text-xs text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-[#008F5D] file:text-white hover:file:bg-[#006341]"
                  />
                </div>

                {/* Berkas 2: KK */}
                <div className="space-y-2 bg-gray-50 p-4 rounded-2xl border border-gray-100">
                  <label className="text-sm font-bold text-[#006341]">Kartu Keluarga (JPG/PDF)</label>
                  <input 
                    type="file" 
                    accept=".jpg,.jpeg,.png,.pdf"
                    onChange={(e) => setFiles({...files, kk: e.target.files[0]})}
                    className="block w-full text-xs text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-[#008F5D] file:text-white hover:file:bg-[#006341]"
                  />
                </div>

                {/* Berkas 3: KTP Orang Tua (Baru) */}
                <div className="space-y-2 bg-gray-50 p-4 rounded-2xl border border-gray-100">
                  <label className="text-sm font-bold text-[#006341]">KTP Orang Tua/Wali (JPG/PNG)</label>
                  <input 
                    type="file" 
                    accept=".jpg,.jpeg,.png"
                    onChange={(e) => setFiles({...files, ktp: e.target.files[0]})}
                    className="block w-full text-xs text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-[#008F5D] file:text-white hover:file:bg-[#006341]"
                  />
                </div>

                {/* Berkas 4: Pas Foto (Baru) */}
                <div className="space-y-2 bg-gray-50 p-4 rounded-2xl border border-gray-100">
                  <label className="text-sm font-bold text-[#006341]">Pas Foto Calon Murid 3x4 (JPG/PNG)</label>
                  <input 
                    type="file" 
                    accept=".jpg,.jpeg,.png"
                    onChange={(e) => setFiles({...files, foto: e.target.files[0]})}
                    className="block w-full text-xs text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-[#008F5D] file:text-white hover:file:bg-[#006341]"
                  />
                </div>
              </div>

              <div className="flex flex-col md:flex-row gap-4 pt-4">
                <button 
                  type="button" 
                  onClick={() => setIsVerified(false)}
                  className="flex-1 bg-red-50 text-red-600 py-4 rounded-2xl font-bold hover:bg-red-100 transition-all"
                >
                  Batal & Cari NIK Lain
                </button>
                <button 
                  type="submit" 
                  disabled={loading}
                  className="flex-[2] bg-[#008F5D] text-white py-4 rounded-2xl font-bold hover:bg-[#006341] shadow-lg shadow-green-100 transition-all disabled:opacity-50"
                >
                  {loading ? 'Sedang Mengunggah...' : 'Unggah Seluruh Berkas'}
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