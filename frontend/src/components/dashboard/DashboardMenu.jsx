import React from 'react';

const DashboardMenu = ({ activeTab, setActiveTab }) => {
  // Daftar tab yang tersedia di dashboard
  const tabs = [
    { id: 'pendaftaran', label: 'Pendaftaran', icon: '📝' },
    { id: 'murid', label: 'Database Murid', icon: '🎓' },
    { id: 'postingan', label: 'Kabar Sekolah', icon: '📢' },
    { id: 'artikel', label: 'Artikel Edukasi', icon: '📚' },
    { id: 'pembayaran', label: 'Info Pembayaran', icon: '💳' },
  ];

  return (
    <div className="flex flex-wrap gap-2 mb-8 bg-white p-2.5 rounded-3xl shadow-md w-fit border border-green-100">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => setActiveTab(tab.id)}
          className={`flex items-center gap-2 px-6 py-3.5 rounded-2xl font-black text-sm transition-all duration-300 cursor-pointer ${
            activeTab === tab.id
              ? 'bg-gradient-to-r from-[#008F5D] to-[#006341] text-white shadow-md shadow-green-100 -translate-y-0.5'
              : 'text-gray-400 hover:text-[#008F5D] hover:bg-green-50/50'
          }`}
        >
          <span className="text-base">{tab.icon}</span>
          {tab.label}
        </button>
      ))}
    </div>
  );
};

export default DashboardMenu;