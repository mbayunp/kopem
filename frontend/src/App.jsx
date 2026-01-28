import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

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

import Footer from "./components/Footer";
import PrivateRoute from "./components/PrivateRoute";

export default function App() {
  return (
    <Router>
      {/* Wrapper untuk memastikan Footer tetap di bawah meski konten sedikit */}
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

            {/* Rute Terproteksi Admin (Membutuhkan Login) */}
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
          </Routes>
        </main>

        {/* Footer Global yang muncul di semua halaman */}
        <Footer />
      </div>
    </Router>
  );
}