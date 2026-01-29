import React from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";

// Import Halaman (Pages)
import Beranda from "./pages/Beranda";
import MI from "./pages/MI";
import RA from "./pages/RA";
import LoginPage from "./pages/LoginPage";
import Dashboard from "./pages/Dashboard";
import ProfilePage from "./pages/ProfilePage";
import Postingan from "./pages/Postingan";
import Artikel from "./pages/Artikel";
import Kontak from "./pages/Kontak";
import RegisterPage from "./pages/RegisterPage";
import Pendaftaran from "./pages/Pendaftaran";
import VerifikasiBerkas from "./pages/VerifikasiBerkas";
import Pembayaran from "./pages/Pembayaran";
import MIDetail from "./pages/MIDetail";
import RADetail from "./pages/RADetail";
import NotFound from "./pages/NotFound";
// Import Komponen
import Footer from "./components/Footer";
import PrivateRoute from "./components/PrivateRoute";

// Komponen Pembantu untuk mengontrol tampilan Footer
const LayoutContent = () => {
  const location = useLocation();
  
  // Tentukan rute yang TIDAK boleh menampilkan Footer
  const hideFooterRoutes = ["/dashboard", "/profile"];
  const shouldHideFooter = hideFooterRoutes.includes(location.pathname);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Konten Utama */}
      <main className="grow">
        <Routes>
          {/* Rute Publik */}
          <Route path="/" element={<Beranda />} />
          <Route path="/mi" element={<MI />} />
          <Route path="/ra" element={<RA />} />
          <Route path="/artikel" element={<Artikel />} />
          <Route path="/postingan" element={<Postingan />} />
          <Route path="/kontak" element={<Kontak />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/pendaftaran" element={<Pendaftaran />} />
          <Route path="/verifikasi-berkas" element={<VerifikasiBerkas />} />
          <Route path="/pembayaran" element={<Pembayaran />} />
          <Route path="/mi/id" element={<MIDetail />} />
          <Route path="/ra/id" element={<RADetail />} />

          {/* Rute Terproteksi Admin */}
          <Route
            path="/dashboard"
            element={
              <PrivateRoute>
                <Dashboard />
              </PrivateRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <PrivateRoute>
                <ProfilePage />
              </PrivateRoute>
            }
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      {/* Footer hanya muncul jika bukan di halaman Dashboard/Profile */}
      {!shouldHideFooter && <Footer />}
    </div>
  );
};

export default function App() {
  return (
    <Router>
      <LayoutContent />
    </Router>
  );
}