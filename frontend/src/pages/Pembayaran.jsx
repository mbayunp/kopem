import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import api from '../api/axios';

const Pembayaran = () => {
  const [config, setConfig] = useState(null);

  useEffect(() => {
    api.get('/payment-config').then(res => setConfig(res.data));
  }, []);

  if (!config) return (
    <div className="min-h-screen bg-gradient-to-tr from-[#E8F5F1] via-white to-[#F1FAF6] flex items-center justify-center">
      <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-[#008F5D]"></div>
    </div>
  );

  const getQrisUrl = () => {
    if (!config.qris_image || config.qris_image === 'qris_dummy.png') {
      return "https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=Yayasan+Hidayatul+Mubtadiin+Alkhairiyah";
    }
    return `http://localhost:5000/uploads/${config.qris_image}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-tr from-[#E8F5F1] via-white to-[#F1FAF6] font-sans">
      <Navbar />
      <div className="max-w-4xl mx-auto py-16 px-6">
        <div className="bg-white rounded-[3rem] p-10 md:p-12 shadow-2xl shadow-[#006341]/5 border border-green-100 text-center transition-all hover:shadow-3xl">
          <span className="bg-[#F1FAF6] border border-green-100 text-[#008F5D] text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-widest">
            Metode Verifikasi Administrasi
          </span>
          <h1 className="text-3xl font-black text-[#006341] mt-4 mb-4">Informasi Pembayaran</h1>
          <p className="text-gray-500 max-w-2xl mx-auto mb-10 leading-relaxed font-medium text-sm">{config.instruction_text}</p>

          <div className="grid md:grid-cols-2 gap-10 items-center">
            {/* Sisi Transfer Bank */}
            <div className="bg-[#F1FAF6] p-8 rounded-[2rem] border border-green-100 shadow-sm text-left space-y-4">
              <h3 className="font-black text-[#006341] uppercase tracking-widest text-xs flex items-center gap-1.5">
                <span>🏦</span> Transfer Bank
              </h3>
              <div>
                <p className="text-2xl font-black text-gray-800 leading-tight">{config.bank_name}</p>
                <p className="text-xl text-[#008F5D] font-black font-mono my-2.5 tracking-wide">{config.account_number}</p>
                <p className="text-sm text-gray-500 font-bold">a.n {config.account_name}</p>
              </div>
            </div>

            {/* Sisi QRIS */}
            <div className="flex flex-col items-center bg-white p-6 rounded-[2rem] border border-green-50 shadow-sm">
              <p className="font-black text-[#006341] text-xs uppercase tracking-widest mb-4 flex items-center gap-1.5">
                <span>📱</span> Scan QRIS Yayasan
              </p>
              <img 
                src={getQrisUrl()} 
                alt="QRIS" 
                className="w-48 h-48 object-contain border-4 border-white shadow-md rounded-2xl bg-white p-1"
              />
            </div>
          </div>

          <a 
            href={`https://wa.me/${config.whatsapp_number}?text=Halo%20Admin,%20saya%20ingin%20konfirmasi%20pembayaran%20pendaftaran%20anak%20saya...`}
            target="_blank"
            rel="noreferrer"
            className="inline-block mt-12 bg-[#008F5D] hover:bg-[#006341] text-white px-12 py-4.5 rounded-2xl font-black text-sm tracking-wide shadow-lg shadow-green-100 transition-all cursor-pointer"
          >
            💬 Konfirmasi via WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
};

export default Pembayaran;