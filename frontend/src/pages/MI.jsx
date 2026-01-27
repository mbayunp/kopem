// src/pages/ProgramsPage.jsx
import Navbar from "../components/Navbar";
import Card from "../components/Card";

export default function MIPage() {
  const dataMI = {
    program: ["Kurikulum Merdeka", "Program Tahfidz", "Kegiatan Ekstrakurikuler", "Bimbingan Belajar"],
    fasilitas: ["Ruang Kelas Ber-AC", "Perpustakaan Digital", "Lab Komputer", "Kantin Sehat"],
    prestasi: ["Juara 1 Olimpiade Matematika", "Juara 2 Lomba Pidato Bahasa Arab"]
  };

  return (
    <div className="min-h-screen bg-[#f0fdf4]"> {/* Light green background */}
      <Navbar />

      <main className="max-w-6xl mx-auto px-6 py-12">
        {/* Hero Section Detail */}
        <div className="flex flex-col md:flex-row items-center gap-10 mb-16">
          <div className="flex-1 text-left">
            <h1 className="text-4xl font-bold text-green-900 mb-6">MI Al-Khairiyah Kopem</h1>
            <p className="text-green-800 leading-relaxed text-lg">
              Madrasah Ibtidaiyah Al-Khairiyah Kopem menyediakan pendidikan dasar Islam yang berkualitas 
              untuk siswa usia 6-12 tahun dengan kurikulum yang mengintegrasikan ilmu agama dan umum.
            </p>
          </div>
          <div className="flex-1">
            <img 
              src="/path-ke-foto-mi.jpg" 
              alt="Siswa MI" 
              className="rounded-3xl shadow-lg w-full object-cover h-[300px]"
            />
          </div>
        </div>

        {/* Info Cards Section */}
        <div className="flex flex-col md:flex-row gap-6">
          <Card 
            title="Program" 
            icon="📖" 
            items={dataMI.program} 
          />
          <Card 
            title="Fasilitas" 
            icon="🎓" 
            items={dataMI.fasilitas} 
          />
          <Card 
            title="Prestasi" 
            icon="👥" 
            items={dataMI.prestasi} 
          />
        </div>
      </main>
    </div>
  );
}