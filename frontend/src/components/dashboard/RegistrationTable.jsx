import React from 'react';

const RegistrationTable = ({ registrations, handleViewDocs, handleUpdateStatus, handleDelete }) => {
  return (
    <div className="bg-white rounded-4xl shadow-xl overflow-hidden border border-green-50">
      <table className="w-full text-left">
        <thead className="bg-green-50 text-[#006341] text-xs uppercase font-bold">
          <tr>
            <th className="p-5">Nama Murid</th>
            <th className="p-5">Jenjang</th>
            <th className="p-5">Wali (WA)</th>
            <th className="p-5 text-center">Berkas</th>
            <th className="p-5">Status</th>
            <th className="p-5 text-center">Aksi</th>
          </tr>
        </thead>
        <tbody className="text-sm text-gray-600 divide-y">
          {registrations.map((reg) => (
            <tr key={reg.id} className="hover:bg-green-50/30 transition-colors">
              <td className="p-5">
                <span className="font-bold text-gray-800">{reg.nama_anak}</span><br/>
                <span className="text-[10px] text-gray-400">{reg.nik_anak}</span>
              </td>
              <td className="p-5">
                <span className={`px-3 py-1 rounded-full text-[10px] font-bold ${
                  reg.jenjang === 'MI' ? 'bg-blue-100 text-blue-600' : 'bg-yellow-100 text-yellow-600'
                }`}>{reg.jenjang}</span>
              </td>
              <td className="p-5">
                <span>{reg.nama_wali}</span><br/>
                <a href={`https://wa.me/${reg.whatsapp}`} className="text-[#008F5D] text-xs font-bold" target="_blank" rel="noreferrer">📞 {reg.whatsapp}</a>
              </td>
              <td className="p-5 text-center">
                <button onClick={() => handleViewDocs(reg)} className={`w-10 h-10 rounded-xl transition-all ${reg.akta_kelahiran || reg.foto_anak ? 'bg-green-100 text-green-600 hover:bg-green-600 hover:text-white' : 'bg-gray-100 text-gray-300'}`}>👁️</button>
              </td>
              <td className="p-5">
                <select value={reg.status} onChange={(e) => handleUpdateStatus(reg.id, e.target.value)} className="p-1 rounded font-bold text-xs border border-gray-100 outline-none bg-transparent">
                  <option value="Pending">Pending</option>
                  <option value="Diterima">Diterima</option>
                  <option value="Ditolak">Ditolak</option>
                </select>
              </td>
              <td className="p-5 text-center">
                <button onClick={() => handleDelete(reg.id, 'registrations')} className="text-red-500 bg-red-50 w-10 h-10 rounded-xl hover:bg-red-500 hover:text-white transition-all">🗑️</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default RegistrationTable;