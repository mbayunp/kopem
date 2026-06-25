import React from 'react';

const RegistrationTable = ({ registrations, handleViewDocs, handleUpdateStatus, handleDelete }) => {
  return (
    <div className="bg-white rounded-[2.5rem] shadow-2xl shadow-[#006341]/5 overflow-hidden border border-green-100">
      <table className="w-full text-left">
        <thead className="bg-[#F1FAF6] text-[#006341] text-[10px] uppercase font-black tracking-widest border-b border-green-50">
          <tr>
            <th className="p-5">Nama Murid</th>
            <th className="p-5">Jenjang</th>
            <th className="p-5">Wali (WA)</th>
            <th className="p-5 text-center">Berkas</th>
            <th className="p-5">Status</th>
            <th className="p-5 text-center">Aksi</th>
          </tr>
        </thead>
        <tbody className="text-sm text-gray-600 divide-y divide-gray-100">
          {registrations.map((reg) => (
            <tr key={reg.id} className="hover:bg-green-50/20 transition-all duration-200">
              <td className="p-5">
                <span className="font-extrabold text-gray-800 text-base">{reg.nama_anak}</span><br/>
                <span className="text-[10px] text-gray-400 font-mono">NIK: {reg.nik_anak}</span>
              </td>
              <td className="p-5">
                <span className={`px-3 py-1 rounded-full text-[10px] font-black ${
                  reg.jenjang === 'MI' ? 'bg-blue-50 text-blue-600 border border-blue-100' : 'bg-amber-50 text-amber-600 border border-amber-100'
                }`}>{reg.jenjang}</span>
              </td>
              <td className="p-5">
                <span className="font-bold text-gray-700">{reg.nama_wali}</span><br/>
                <a href={`https://wa.me/${reg.whatsapp}`} className="text-[#008F5D] text-xs font-black flex items-center gap-1 mt-1 hover:underline" target="_blank" rel="noreferrer">
                  <span>📱</span> {reg.whatsapp}
                </a>
              </td>
              <td className="p-5 text-center">
                <button 
                  onClick={() => handleViewDocs(reg)} 
                  className={`w-10 h-10 rounded-xl transition-all duration-300 cursor-pointer shadow-sm ${
                    reg.akta_kelahiran || reg.foto_anak 
                      ? 'bg-green-50 text-[#008F5D] border border-green-100 hover:bg-[#008F5D] hover:text-white' 
                      : 'bg-gray-50 text-gray-300 border border-gray-100 cursor-not-allowed'
                  }`}
                  disabled={!reg.akta_kelahiran && !reg.foto_anak}
                >
                  👁️
                </button>
              </td>
              <td className="p-5">
                <select 
                  value={reg.status} 
                  onChange={(e) => handleUpdateStatus(reg.id, e.target.value)} 
                  className={`p-2 rounded-xl font-black text-xs border outline-none bg-white cursor-pointer transition-colors duration-200 ${
                    reg.status === 'Diterima' ? 'text-[#008F5D] border-green-200 bg-green-50/20' : 
                    reg.status === 'Ditolak' ? 'text-red-500 border-red-200 bg-red-50/20' : 
                    'text-amber-500 border-amber-200 bg-amber-50/20'
                  }`}
                >
                  <option value="Pending">Pending</option>
                  <option value="Diterima">Diterima</option>
                  <option value="Ditolak">Ditolak</option>
                </select>
              </td>
              <td className="p-5 text-center">
                <button onClick={() => handleDelete(reg.id, 'registrations')} className="text-red-500 bg-red-50 w-10 h-10 rounded-xl hover:bg-red-500 hover:text-white transition-all shadow-sm cursor-pointer">🗑️</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default RegistrationTable;