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
    <div className="flex flex-wrap gap-2 mb-8 bg-white p-2 rounded-2xl shadow-sm w-fit border border-green-50">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => setActiveTab(tab.id)}
          className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold capitalize transition-all duration-300 ${
            activeTab === tab.id
              ? 'bg-[#008F5D] text-white shadow-lg scale-105'
              : 'text-gray-400 hover:text-[#008F5D] hover:bg-green-50'
          }`}
        >
          <span>{tab.icon}</span>
          {tab.label}
        </button>
      ))}
    </div>
  );
};

export default DashboardMenu;