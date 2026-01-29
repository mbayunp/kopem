import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import api from '../api/axios';

const Pembayaran = () => {
  const [config, setConfig] = useState(null);

  useEffect(() => {
    api.get('/payment-config').then(res => setConfig(res.data));
  }, []);

  if (!config) return <div className="text-center py-20">Memuat informasi...</div>;

  return (
    <div className="min-h-screen bg-[#F1FAF6]">
      <Navbar />
      <div className="max-w-4xl mx-auto py-16 px-6">
        <div className="bg-white rounded-[3rem] p-10 shadow-xl border border-green-50 text-center">
          <h1 className="text-3xl font-black text-[#006341] mb-4">Informasi Pembayaran</h1>
          <p className="text-gray-500 mb-10">{config.instruction_text}</p>

          <div className="grid md:grid-cols-2 gap-10 items-center">
            {/* Sisi Transfer Bank */}
            <div className="bg-green-50 p-8 rounded-[2rem] border border-green-100">
              <h3 className="font-bold text-green-800 mb-4 uppercase tracking-widest text-sm">Transfer Bank</h3>
              <p className="text-2xl font-black text-gray-800">{config.bank_name}</p>
              <p className="text-xl text-[#008F5D] font-mono my-2">{config.account_number}</p>
              <p className="text-sm text-gray-500">a.n {config.account_name}</p>
            </div>

            {/* Sisi QRIS */}
            <div className="flex flex-col items-center">
              <p className="font-bold text-gray-600 mb-4">Scan QRIS</p>
              <img 
                src={`http://localhost:5000/uploads/${config.qris_image}`} 
                alt="QRIS" 
                className="w-48 h-48 object-contain border-4 border-white shadow-lg rounded-2xl"
              />
            </div>
          </div>

          <a 
            href={`https://wa.me/${config.whatsapp_number}?text=Halo Admin, saya ingin konfirmasi pembayaran pendaftaran...`}
            target="_blank"
            className="inline-block mt-12 bg-[#008F5D] text-white px-10 py-4 rounded-2xl font-bold shadow-lg shadow-green-200 hover:bg-[#006341] transition-all"
          >
            Konfirmasi via WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
};

export default Pembayaran;