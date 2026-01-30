import React from 'react';
import Swal from 'sweetalert2';

const PaymentConfig = ({ payConfig, setPayConfig, handleUpdatePayment }) => {
  return (
    <div className="space-y-10">
      {/* Form Edit */}
      <div className="bg-white p-10 rounded-4xl shadow-xl border border-green-50">
        <h2 className="text-2xl font-black text-[#006341] mb-8 uppercase tracking-tight">⚙️ Edit Info Pembayaran</h2>
        <form onSubmit={handleUpdatePayment} className="grid md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <input type="text" placeholder="Nama Bank" className="w-full p-4 bg-gray-50 rounded-2xl outline-none border border-gray-100" value={payConfig.bank_name} onChange={(e) => setPayConfig({...payConfig, bank_name: e.target.value})} />
            <input type="text" placeholder="No Rekening" className="w-full p-4 bg-gray-50 rounded-2xl outline-none border border-gray-100" value={payConfig.account_number} onChange={(e) => setPayConfig({...payConfig, account_number: e.target.value})} />
            <input type="text" placeholder="Atas Nama" className="w-full p-4 bg-gray-50 rounded-2xl outline-none border border-gray-100" value={payConfig.account_name} onChange={(e) => setPayConfig({...payConfig, account_name: e.target.value})} />
          </div>
          <div className="space-y-4">
            <input type="text" placeholder="WhatsApp Konfirmasi" className="w-full p-4 bg-gray-50 rounded-2xl outline-none border border-gray-100" value={payConfig.whatsapp_number} onChange={(e) => setPayConfig({...payConfig, whatsapp_number: e.target.value})} />
            <textarea placeholder="Instruksi Pembayaran" className="w-full p-4 bg-gray-50 rounded-2xl outline-none border border-gray-100 h-24" value={payConfig.instruction_text} onChange={(e) => setPayConfig({...payConfig, instruction_text: e.target.value})}></textarea>
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-bold text-gray-400 ml-2 uppercase">Ganti QRIS</label>
              <input type="file" className="w-full text-sm file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:bg-green-50 file:text-green-700" onChange={(e) => setPayConfig({...payConfig, qris_file: e.target.files[0]})} />
            </div>
          </div>
          <button type="submit" className="md:col-span-2 w-full bg-[#008F5D] text-white py-4 rounded-2xl font-bold shadow-lg hover:bg-[#006341] transition-all">Simpan Konfirmasi Pembayaran</button>
        </form>
      </div>

      {/* Preview Aktif */}
      <div className="bg-white p-10 rounded-4xl shadow-xl border border-green-50">
        <h2 className="text-2xl font-black text-[#006341] mb-6 px-2 uppercase tracking-tight">💳 Info Pembayaran Aktif</h2>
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
                  {payConfig.qris_image ? (
                    <img src={`http://localhost:5000/uploads/${payConfig.qris_image}`} alt="QRIS" className="h-12 mx-auto rounded-lg cursor-pointer" onClick={() => Swal.fire({ imageUrl: `http://localhost:5000/uploads/${payConfig.qris_image}`, imageAlt: 'QRIS Aktif' })} />
                  ) : '-'}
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