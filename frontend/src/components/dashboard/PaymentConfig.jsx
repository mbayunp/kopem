import React from 'react';
import Swal from 'sweetalert2';

const PaymentConfig = ({ payConfig, setPayConfig, handleUpdatePayment }) => {
  const getQrisUrl = () => {
    if (!payConfig.qris_image || payConfig.qris_image === 'qris_dummy.png') {
      return "https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=Yayasan+Hidayatul+Mubtadiin+Alkhairiyah";
    }
    return `http://localhost:5000/uploads/${payConfig.qris_image}`;
  };

  return (
    <div className="space-y-10">
      {/* Form Edit */}
      <div className="bg-white p-8 md:p-10 rounded-[2.5rem] shadow-2xl shadow-[#006341]/5 border border-green-100">
        <h2 className="text-2xl font-black text-[#006341] mb-8 uppercase tracking-tight flex items-center gap-2">
          <span>⚙️</span> Edit Info Pembayaran
        </h2>
        <form onSubmit={handleUpdatePayment} className="grid md:grid-cols-2 gap-8">
          <div className="space-y-5">
            <div>
              <label className="block text-[10px] font-black text-[#006341] uppercase tracking-widest mb-2 ml-1">Nama Bank / E-Wallet</label>
              <input type="text" placeholder="Nama Bank" className="w-full p-4 bg-gray-50 border border-gray-200 rounded-2xl outline-none focus:ring-2 focus:ring-[#008F5D] focus:bg-white focus:border-transparent transition-all font-medium text-gray-700" value={payConfig.bank_name} onChange={(e) => setPayConfig({...payConfig, bank_name: e.target.value})} required />
            </div>
            <div>
              <label className="block text-[10px] font-black text-[#006341] uppercase tracking-widest mb-2 ml-1">Nomor Rekening / Akun</label>
              <input type="text" placeholder="No Rekening" className="w-full p-4 bg-gray-50 border border-gray-200 rounded-2xl outline-none focus:ring-2 focus:ring-[#008F5D] focus:bg-white focus:border-transparent transition-all font-medium text-gray-700" value={payConfig.account_number} onChange={(e) => setPayConfig({...payConfig, account_number: e.target.value})} required />
            </div>
            <div>
              <label className="block text-[10px] font-black text-[#006341] uppercase tracking-widest mb-2 ml-1">Atas Nama Pemilik</label>
              <input type="text" placeholder="Atas Nama" className="w-full p-4 bg-gray-50 border border-gray-200 rounded-2xl outline-none focus:ring-2 focus:ring-[#008F5D] focus:bg-white focus:border-transparent transition-all font-medium text-gray-700" value={payConfig.account_name} onChange={(e) => setPayConfig({...payConfig, account_name: e.target.value})} required />
            </div>
          </div>
          <div className="space-y-5">
            <div>
              <label className="block text-[10px] font-black text-[#006341] uppercase tracking-widest mb-2 ml-1">WhatsApp Konfirmasi Pembayaran</label>
              <input type="text" placeholder="WhatsApp Konfirmasi (Contoh: 628...)" className="w-full p-4 bg-gray-50 border border-gray-200 rounded-2xl outline-none focus:ring-2 focus:ring-[#008F5D] focus:bg-white focus:border-transparent transition-all font-medium text-gray-700" value={payConfig.whatsapp_number} onChange={(e) => setPayConfig({...payConfig, whatsapp_number: e.target.value})} required />
            </div>
            <div>
              <label className="block text-[10px] font-black text-[#006341] uppercase tracking-widest mb-2 ml-1">Petunjuk Pembayaran</label>
              <textarea placeholder="Instruksi Pembayaran" className="w-full p-4 bg-gray-50 border border-gray-200 rounded-2xl outline-none focus:ring-2 focus:ring-[#008F5D] focus:bg-white focus:border-transparent transition-all font-medium text-gray-700 h-24 resize-none" value={payConfig.instruction_text} onChange={(e) => setPayConfig({...payConfig, instruction_text: e.target.value})} required></textarea>
            </div>
            <div>
              <label className="block text-[10px] font-black text-[#006341] uppercase tracking-widest mb-2 ml-1">Ganti Kode QRIS (Foto)</label>
              <input type="file" className="w-full text-sm file:mr-4 file:py-2.5 file:px-5 file:rounded-full file:border-0 file:bg-green-50 file:text-[#008F5D] file:font-bold hover:file:bg-[#008F5D] hover:file:text-white transition-all file:cursor-pointer" onChange={(e) => setPayConfig({...payConfig, qris_file: e.target.files[0]})} />
            </div>
          </div>
          <button type="submit" className="md:col-span-2 w-full bg-[#008F5D] hover:bg-[#006341] text-white py-4.5 rounded-2xl font-black text-sm tracking-wide shadow-lg shadow-green-100 transition-all cursor-pointer">Simpan Konfirmasi Pembayaran</button>
        </form>
      </div>

      {/* Preview Aktif */}
      <div className="bg-white p-8 md:p-10 rounded-[2.5rem] shadow-2xl shadow-[#006341]/5 border border-green-100">
        <h2 className="text-2xl font-black text-[#006341] mb-6 uppercase tracking-tight flex items-center gap-2">
          <span>💳</span> Info Pembayaran Aktif (Live)
        </h2>
        <div className="overflow-hidden border border-gray-100 rounded-3xl">
          <table className="w-full text-left">
            <thead className="bg-[#F1FAF6] text-[#006341] text-[10px] uppercase font-black tracking-widest border-b border-green-50">
              <tr>
                <th className="p-5">Bank / Penyedia</th>
                <th className="p-5">Rekening / Atas Nama</th>
                <th className="p-5">WhatsApp</th>
                <th className="p-5 text-center">QRIS</th>
              </tr>
            </thead>
            <tbody className="text-sm divide-y divide-gray-100 font-medium">
              <tr className="hover:bg-green-50/10">
                <td className="p-5 font-extrabold text-gray-800 text-base">{payConfig.bank_name || '-'}</td>
                <td className="p-5">
                  <span className="font-mono font-black text-base text-[#008F5D]">{payConfig.account_number || '-'}</span><br/>
                  <span className="text-xs text-gray-400">a.n {payConfig.account_name || '-'}</span>
                </td>
                <td className="p-5 text-[#006341] font-bold">📱 {payConfig.whatsapp_number || '-'}</td>
                <td className="p-5 text-center">
                  <img 
                    src={getQrisUrl()} 
                    alt="QRIS" 
                    className="h-16 mx-auto rounded-xl cursor-pointer hover:scale-105 transition-transform duration-300 shadow-sm border border-gray-100 bg-white p-1" 
                    onClick={() => Swal.fire({ 
                      imageUrl: getQrisUrl(), 
                      imageAlt: 'QRIS Aktif',
                      title: 'QRIS Aktif',
                      confirmButtonColor: '#008F5D',
                      confirmButtonText: 'Tutup',
                      borderRadius: '2rem'
                    })} 
                  />
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default PaymentConfig;