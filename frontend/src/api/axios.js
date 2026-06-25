import axios from 'axios';

// --- MOCK DATABASE CONFIGURATION ---
const DB_KEY = 'kopem_db';

const getInitialDB = () => {
  // Initial 15 mock students
  const initialStudents = [
    { id: 1, nama_lengkap: "Muhammad Ahsan Al-Fatih", nik: "3201020304050001", jenjang: "MI", angkatan: "2025/2026", kelas: "1", nama_wali: "Ahmad Zaki", nomor_orang_tua: "6281234567890", alamat_lengkap: "Kampung Kopem, RT 02/RW 04, Desa Pacet, Cianjur" },
    { id: 2, nama_lengkap: "Aisyah Humaira Azzahra", nik: "3201020304050002", jenjang: "MI", angkatan: "2025/2026", kelas: "2", nama_wali: "Yusuf Habibi", nomor_orang_tua: "6289876543210", alamat_lengkap: "Perumahan Indah Cipanas, Blok C-10, Cianjur" },
    { id: 3, nama_lengkap: "Fatima Az-Zahra", nik: "3201020304050003", jenjang: "MI", angkatan: "2025/2026", kelas: "3", nama_wali: "Ibrahim Malik", nomor_orang_tua: "6285432109876", alamat_lengkap: "Jl. Suryakencana Gg. Mawar No. 15, Cianjur Kota" },
    { id: 4, nama_lengkap: "Abdurrahman Wahid", nik: "3201020304050004", jenjang: "MI", angkatan: "2025/2026", kelas: "4", nama_wali: "Hasyim Asy'ari", nomor_orang_tua: "6287654321098", alamat_lengkap: "Kampung Sindanglaya RT 01/RW 02, Cipanas, Cianjur" },
    { id: 5, nama_lengkap: "Salman Al-Farisi", nik: "3201020304050005", jenjang: "MI", angkatan: "2026/2027", kelas: "5", nama_wali: "Ali Al-Kautsar", nomor_orang_tua: "6289898989890", alamat_lengkap: "Kampung Ciburial RT 03/RW 01, Cugenang, Cianjur" },
    { id: 6, nama_lengkap: "Khadijah Al-Kubra", nik: "3201020304050006", jenjang: "MI", angkatan: "2026/2027", kelas: "6", nama_wali: "Abu Bakar Ash-Shiddiq", nomor_orang_tua: "6281122334455", alamat_lengkap: "Kampung Kopem, RT 01/RW 04, Desa Pacet, Cianjur" },
    { id: 7, nama_lengkap: "Hasan Al-Banna", nik: "3201020304050007", jenjang: "MI", angkatan: "2025/2026", kelas: "1", nama_wali: "Umar Al-Faruq", nomor_orang_tua: "6282233445566", alamat_lengkap: "Kampung Sukasari RT 05/RW 03, Cilaku, Cianjur" },
    { id: 8, nama_lengkap: "Husain Al-Habsyi", nik: "3201020304050008", jenjang: "MI", angkatan: "2025/2026", kelas: "1", nama_wali: "Umar Al-Faruq", nomor_orang_tua: "6282233445566", alamat_lengkap: "Kampung Sukasari RT 05/RW 03, Cilaku, Cianjur" },
    { id: 9, nama_lengkap: "Maryam Al-Batul", nik: "3201020304050009", jenjang: "MI", angkatan: "2026/2027", kelas: "2", nama_wali: "Zakaria Yahya", nomor_orang_tua: "6287766554433", alamat_lengkap: "Kampung Pacet RT 04/RW 02, Cianjur" },
    { id: 10, nama_lengkap: "Bilal Bin Rabah", nik: "3201020304050010", jenjang: "MI", angkatan: "2026/2027", kelas: "3", nama_wali: "Umayyah Said", nomor_orang_tua: "6285544332211", alamat_lengkap: "Kampung Pasirhuni RT 02/RW 05, Cugenang, Cianjur" },
    { id: 11, nama_lengkap: "Zayd Bin Haritsah", nik: "3201020304050011", jenjang: "RA", angkatan: "2025/2026", kelas: "", nama_wali: "Haritsah Sudrajat", nomor_orang_tua: "6281313131310", alamat_lengkap: "Kampung Pasir Sarongge RT 01/RW 03, Pacet, Cianjur" },
    { id: 12, nama_lengkap: "Usamah Bin Zayd", nik: "3201020304050012", jenjang: "RA", angkatan: "2025/2026", kelas: "", nama_wali: "Zayd Bin Haritsah", nomor_orang_tua: "6281414141420", alamat_lengkap: "Kampung Pasir Sarongge RT 01/RW 03, Pacet, Cianjur" },
    { id: 13, nama_lengkap: "Ruqayyah Binti Muhammad", nik: "3201020304050013", jenjang: "RA", angkatan: "2026/2027", kelas: "", nama_wali: "Utsman Bin Affan", nomor_orang_tua: "6281515151530", alamat_lengkap: "Perumahan Lembah Hijau Blok D-05, Pacet, Cianjur" },
    { id: 14, nama_lengkap: "Umm Kulthum Binti Muhammad", nik: "3201020304050014", jenjang: "RA", angkatan: "2026/2027", kelas: "", nama_wali: "Utsman Bin Affan", nomor_orang_tua: "6281616161640", alamat_lengkap: "Perumahan Lembah Hijau Blok D-05, Pacet, Cianjur" },
    { id: 15, nama_lengkap: "Anas Bin Malik", nik: "3201020304050015", jenjang: "RA", angkatan: "2025/2026", kelas: "", nama_wali: "Malik Bin Anas", nomor_orang_tua: "6281717171750", alamat_lengkap: "Kampung Kopem Girang RT 03/RW 04, Cianjur" }
  ];

  // Initial mock registrations
  const initialRegistrations = [
    { id: 1, nama_anak: "Faris Adnan", nik_anak: "3201020304050016", tempat_lahir: "Cianjur", tanggal_lahir: "2020-05-12", jenjang: "MI", nama_wali: "Adnan Malik", whatsapp: "6281234567890", status: "Pending", foto_anak: "foto_dummy1.jpg", ktp_orang_tua: "ktp_dummy1.jpg", akta_kelahiran: "akta_dummy1.jpg", kartu_keluarga: "kk_dummy1.jpg" },
    { id: 2, nama_anak: "Zahra Aulia", nik_anak: "3201020304050017", tempat_lahir: "Bandung", tanggal_lahir: "2020-09-20", jenjang: "MI", nama_wali: "Ahmad Ridwan", whatsapp: "6289876543210", status: "Diterima", foto_anak: "foto_dummy2.jpg", ktp_orang_tua: "ktp_dummy2.jpg", akta_kelahiran: "akta_dummy2.jpg", kartu_keluarga: "kk_dummy2.jpg" },
    { id: 3, nama_anak: "Rayyan Al-Fatih", nik_anak: "3201020304050018", tempat_lahir: "Cianjur", tanggal_lahir: "2021-02-14", jenjang: "RA", nama_wali: "Fatih Sudrajat", whatsapp: "6285432109876", status: "Pending", foto_anak: "", ktp_orang_tua: "", akta_kelahiran: "", kartu_keluarga: "" },
    { id: 4, nama_anak: "Zaskia Nabila", nik_anak: "3201020304050019", tempat_lahir: "Bogor", tanggal_lahir: "2020-11-05", jenjang: "MI", nama_wali: "Hendri Susilo", whatsapp: "6287654321098", status: "Pending", foto_anak: "", ktp_orang_tua: "", akta_kelahiran: "", kartu_keluarga: "" },
    { id: 5, nama_anak: "Naufal Syarif", nik_anak: "3201020304050020", tempat_lahir: "Cianjur", tanggal_lahir: "2021-06-30", jenjang: "RA", nama_wali: "Syarif Hidayat", whatsapp: "6289898989890", status: "Diterima", foto_anak: "foto_dummy3.jpg", ktp_orang_tua: "ktp_dummy3.jpg", akta_kelahiran: "akta_dummy3.jpg", kartu_keluarga: "kk_dummy3.jpg" },
    { id: 6, nama_anak: "Rania Azzahra", nik_anak: "3201020304050021", tempat_lahir: "Cianjur", tanggal_lahir: "2020-04-18", jenjang: "MI", nama_wali: "Yudi Prasetyo", whatsapp: "6281122334455", status: "Ditolak", foto_anak: "foto_dummy4.jpg", ktp_orang_tua: "ktp_dummy4.jpg", akta_kelahiran: "akta_dummy4.jpg", kartu_keluarga: "kk_dummy4.jpg" },
    { id: 7, nama_anak: "Ahmad Fathoni", nik_anak: "3201020304050022", tempat_lahir: "Sukabumi", tanggal_lahir: "2020-01-25", jenjang: "MI", nama_wali: "Fathoni Dahlan", whatsapp: "6282233445566", status: "Diterima", foto_anak: "foto_dummy5.jpg", ktp_orang_tua: "ktp_dummy5.jpg", akta_kelahiran: "akta_dummy5.jpg", kartu_keluarga: "kk_dummy5.jpg" },
    { id: 8, nama_anak: "Khaira Wilda", nik_anak: "3201020304050023", tempat_lahir: "Cianjur", tanggal_lahir: "2021-08-01", jenjang: "RA", nama_wali: "Wildan Gunawan", whatsapp: "6287766554433", status: "Pending", foto_anak: "", ktp_orang_tua: "", akta_kelahiran: "", kartu_keluarga: "" },
    { id: 9, nama_anak: "Aditya Rahman", nik_anak: "3201020304050024", tempat_lahir: "Cianjur", tanggal_lahir: "2020-07-29", jenjang: "MI", nama_wali: "Rahman Hakim", whatsapp: "6285544332211", status: "Pending", foto_anak: "foto_dummy6.jpg", ktp_orang_tua: "ktp_dummy6.jpg", akta_kelahiran: "akta_dummy6.jpg", kartu_keluarga: "kk_dummy6.jpg" },
    { id: 10, nama_anak: "Safira Maharani", nik_anak: "3201020304050025", tempat_lahir: "Jakarta", tanggal_lahir: "2021-03-11", jenjang: "RA", nama_wali: "Mahran Jaya", whatsapp: "6281313131310", status: "Pending", foto_anak: "", ktp_orang_tua: "", akta_kelahiran: "", kartu_keluarga: "" }
  ];

  // Initial mock school posts (Kabar Sekolah)
  const initialPosts = [
    { id: 1, title: "Pendaftaran PPDB TA 2026/2027 Resmi Dibuka", category: "Umum", content: "Yayasan Hidayatul Mubtadiin Alkhairiyah secara resmi membuka Penerimaan Peserta Didik Baru (PPDB) untuk jenjang MI Al-Khairiyah dan RA Al-Khairiyah Tahun Ajaran 2026/2027. Orang tua calon murid dapat melakukan pendaftaran secara online melalui portal ini atau langsung mengunjungi kantor sekretariat pendaftaran. Dapatkan potongan biaya bagi pendaftar gelombang pertama.", image: "", createdAt: "2026-06-20T08:00:00.000Z" },
    { id: 2, title: "Peringatan Hari Santri Nasional Khidmat", category: "Umum", content: "Ratusan santri dan guru MI serta RA Al-Khairiyah mengikuti upacara bendera memperingati Hari Santri Nasional dengan khidmat di lapangan utama yayasan. Acara dimeriahkan dengan perlombaan keislaman seperti pidato bahasa Arab, hapalan surat pendek, serta pawai ta'aruf mengitari Kampung Kopem.", image: "", createdAt: "2026-06-15T09:30:00.000Z" },
    { id: 3, title: "RA Al-Khairiyah Melaksanakan Manasik Haji Cilik", category: "RA", content: "Sebagai bentuk pembelajaran kontekstual mengenai rukun Islam kelima, siswa-siswi RA Al-Khairiyah mengikuti kegiatan peragaan manasik haji cilik di komplek yayasan. Berpakaian ihram putih bersih, mereka dengan antusias mempraktekkan tawaf mengelilingi miniatur ka'bah, sa'i, hingga melontar jumrah secara tertib dibimbing para guru.", image: "", createdAt: "2026-06-10T10:15:00.000Z" },
    { id: 4, title: "Pembagian Raport Ganjil MI Al-Khairiyah", category: "MI", content: "Evaluasi belajar semester ganjil ditandai dengan penyerahan laporan hasil belajar siswa (Raport) kepada orang tua murid MI Al-Khairiyah. Kegiatan ini diisi pula dengan konsultasi perkembangan akademik, pembinaan akhlak, serta penyerahan piagam penghargaan bagi para juara kelas berprestasi.", image: "", createdAt: "2026-06-05T13:00:00.000Z" },
    { id: 5, title: "Pelatihan Metode Mengajar Kreatif untuk Guru Yayasan", category: "Umum", content: "Dalam upaya meningkatkan kualitas pengajaran, Yayasan Hidayatul Mubtadiin mengadakan workshop sehari mengenai metode pembelajaran kreatif berbasis multimedia untuk guru RA dan MI. Pelatihan ini mendatangkan praktisi pendidikan nasional sebagai pembicara utama.", image: "", createdAt: "2026-05-28T08:45:00.000Z" },
    { id: 6, title: "Baksos Ramadhan: Pembagian Sembako Murah", category: "Umum", content: "OSIS MI Al-Khairiyah bekerjasama dengan pengurus yayasan menyelenggarakan bakti sosial dengan menyalurkan paket sembako murah bagi warga kurang mampu di sekitar lingkungan Kopem. Kegiatan ini bertujuan melatih empati dan kepedulian sosial santri sejak dini.", image: "", createdAt: "2026-05-20T11:00:00.000Z" },
    { id: 7, title: "Siswa MI Sabet Juara 1 Olimpiade Matematika Cianjur", category: "MI", content: "Prestasi membanggakan diukir oleh ananda Muhammad Ahsan Al-Fatih, siswa kelas 5 MI Al-Khairiyah, yang sukses merebut medali emas dalam Olimpiade Matematika dan Sains tingkat kabupaten Cianjur. Pihak sekolah memberikan beasiswa penuh untuk mengapresiasi kesuksesan tersebut.", image: "", createdAt: "2026-05-15T09:00:00.000Z" },
    { id: 8, title: "Pemeriksaan Kesehatan Gigi dan Mulut Anak RA", category: "RA", content: "Bekerjasama dengan Puskesmas Cipanas, RA Al-Khairiyah menggelar posyandu sekolah dan pemeriksaan kesehatan gigi serta mulut anak. Seluruh anak mendapatkan edukasi cara menggosok gigi dengan benar dan bingkisan sikat gigi gratis.", image: "", createdAt: "2026-05-02T10:00:00.000Z" },
    { id: 9, title: "Kunjungan Edukatif Kelas 4 MI ke Museum Sejarah", category: "MI", content: "Untuk memupuk rasa nasionalisme dan pengetahuan sejarah perjuangan bangsa, siswa kelas 4 MI Al-Khairiyah melakukan studi tur edukatif ke Museum Sejarah Cianjur. Anak-anak didampingi guru memotret replika benda bersejarah dan mencatat ringkasan materi.", image: "", createdAt: "2026-04-20T08:30:00.000Z" },
    { id: 10, title: "Pentas Seni Akhir Tahun RA Al-Khairiyah Meriah", category: "RA", content: "Panggung gembira perpisahan siswa RA Al-Khairiyah berlangsung meriah. Acara dimeriahkan dengan berbagai penampilan tari islami, hafalan hadits pilihan, paduan suara asmaul husna, hingga pidato perwakilan wali murid dengan penuh haru.", image: "", createdAt: "2026-04-10T14:00:00.000Z" }
  ];

  // Initial mock educational articles
  const initialArticles = [
    { id: 1, title: "Pentingnya Menanamkan Adab & Karakter Sejak Dini", category: "Umum", content: "Pendidikan akhlak dan adab adalah pondasi dasar bagi anak sebelum menuntut ilmu lainnya. Di RA Al-Khairiyah, adab makan, menghormati orang tua, dan berkata jujur dibiasakan setiap hari agar tertanam kuat dalam pribadi anak.", image: "", createdAt: "2026-06-24T07:00:00.000Z" },
    { id: 2, title: "Mendampingi Anak Belajar Di Rumah dengan Menyenangkan", category: "Umum", content: "Belajar di rumah tidak harus menjadi momok bagi anak. Orang tua dapat merancang aktivitas interaktif, seperti bercerita dengan gambar, bermain peran, atau menyisipkan pertanyaan teka-teki. Hal ini akan memicu rasa ingin tahu anak tanpa merasa tertekan.", image: "", createdAt: "2026-06-22T08:30:00.000Z" },
    { id: 3, title: "Kurikulum Merdeka Belajar di Madrasah Ibtidaiyah", category: "MI", content: "Bagaimana implementasi Kurikulum Merdeka di madrasah? Kurikulum Merdeka memberikan kebebasan bagi madrasah untuk berinovasi melahirkan lulusan yang islami serta kompeten. Fokus diarahkan pada proyek penguatan profil pelajar Rahmatan Lil Alamin.", image: "", createdAt: "2026-06-18T10:00:00.000Z" },
    { id: 4, title: "Metode Menghafal Al-Qur'an (Tahfidz) Tanpa Beban untuk Anak", category: "MI", content: "Metode tahfidz anak-anak difokuskan pada pengulangan yang konsisten (Murajaah) dalam suasana ceria. Gunakan media audio murottal sebelum tidur dan berikan apresiasi kecil setiap kali anak berhasil merampungkan hapalan satu surat.", image: "", createdAt: "2026-06-12T11:00:00.000Z" },
    { id: 5, title: "Motorik Kasar & Halus: Fokus Tumbuh Kembang RA", category: "RA", content: "Di usia dini, stimulasi motorik halus (seperti menggunting kertas, meremas lilin mainan) dan motorik kasar (seperti melompat, menjaga keseimbangan) sangat krusial untuk melatih koordinasi otak serta otot anak sebelum belajar menulis.", image: "", createdAt: "2026-06-08T09:00:00.000Z" },
    { id: 6, title: "Menjaga Kesehatan Anak di Peralihan Musim (Pancaroba)", category: "Umum", content: "Perubahan cuaca ekstrem memicu penurunan kekebalan tubuh anak. Pastikan asupan nutrisi seimbang, konsumsi air putih yang cukup, istirahat teratur, serta biasakan mencuci tangan menggunakan sabun setelah beraktivitas di luar rumah.", image: "", createdAt: "2026-05-30T08:00:00.000Z" },
    { id: 7, title: "Membatasi Screen Time pada Anak: Tips & Solusi", category: "Umum", content: "Kecanduan gawai berisiko menghambat interaksi sosial anak. Orang tua wajib membatasi waktu layar maksimal 1-2 jam sehari, serta menyibukkan anak dengan mainan edukatif non-digital atau mengajak berkegiatan di alam terbuka.", image: "", createdAt: "2026-05-24T14:00:00.000Z" },
    { id: 8, title: "Adab Islami Sehari-hari yang Wajib Diajarkan di Rumah", category: "Umum", content: "Keluarga adalah madrasah pertama. Biasakan anak mengucap salam sebelum masuk rumah, membuang sampah pada tempatnya, makan dengan tangan kanan sambil duduk, serta membiasakan bersyukur atas nikmat sekecil apapun.", image: "", createdAt: "2026-05-18T07:30:00.000Z" },
    { id: 9, title: "Mengembangkan Potensi Anak Melalui Ekstrakurikuler MI", category: "MI", content: "Kegiatan ekstrakurikuler seperti pramuka, seni kaligrafi, futsal, dan hadroh bukan sekadar pengisi waktu luang. Aktivitas ini terbukti melatih jiwa kepemimpinan, kerjasama tim, serta menyalurkan bakat kreatif siswa secara positif.", image: "", createdAt: "2026-05-10T11:00:00.000Z" },
    { id: 10, title: "Mengapa Memilih Madrasah Dibanding Sekolah Umum?", category: "MI", content: "Madrasah menawarkan porsi ilmu keislaman yang lebih padat (Fikih, Aqidah Akhlak, SKI, Al-Qur'an Hadits, Bahasa Arab) dengan bobot ilmu umum yang setara sekolah biasa. Ini menciptakan keseimbangan intelektual dan spiritual anak.", image: "", createdAt: "2026-05-01T09:15:00.000Z" }
  ];

  // Initial payment config
  const initialPaymentConfig = {
    bank_name: "BSI (Bank Syariah Indonesia)",
    account_number: "7142026060",
    account_name: "Yayasan Hidayatul Mubtadiin Alkhairiyah",
    whatsapp_number: "6281234567890",
    instruction_text: "Silakan lakukan transfer ke rekening BSI Yayasan Hidayatul Mubtadiin Alkhairiyah di bawah ini. Pastikan Anda memasukkan nominal yang tepat, lalu unggah bukti transfer dan konfirmasikan pembayaran Anda kepada admin via WhatsApp.",
    qris_image: "qris_dummy.png"
  };

  // Initial users
  const initialUsers = [
    { email: "admin@alkhairiyah.com", password: "admin123", name: "Admin Yayasan" }
  ];

  return {
    students: initialStudents,
    registrations: initialRegistrations,
    posts: initialPosts,
    articles: initialArticles,
    paymentConfig: initialPaymentConfig,
    users: initialUsers,
    profile: { email: "admin@alkhairiyah.com", name: "Admin Utama" }
  };
};

const getDB = () => {
  const db = localStorage.getItem(DB_KEY);
  if (!db) {
    const initial = getInitialDB();
    localStorage.setItem(DB_KEY, JSON.stringify(initial));
    return initial;
  }
  return JSON.parse(db);
};

const saveDB = (db) => {
  localStorage.setItem(DB_KEY, JSON.stringify(db));
};

// --- AXIOS INITIALIZATION & ADAPTER MOCKING ---

const api = axios.create({
  baseURL: 'http://localhost:5000/api'
});

// Configure Axios Adapter for Client-Side Interception
api.defaults.adapter = async (config) => {
  // Add a fake network latency (500ms) to simulate server load
  await new Promise((resolve) => setTimeout(resolve, 500));

  const db = getDB();
  const { method, url, data } = config;

  // Clean url to path
  let path = url || '';
  if (path.startsWith(config.baseURL)) {
    path = path.slice(config.baseURL.length);
  } else if (path.startsWith('http://localhost:5000/api')) {
    path = path.slice('http://localhost:5000/api'.length);
  }

  // Parse path and query params
  const [pathWithoutQuery, queryString] = path.split('?');
  const query = {};
  if (queryString) {
    queryString.split('&').forEach((pair) => {
      const [k, v] = pair.split('=');
      if (k) query[decodeURIComponent(k)] = decodeURIComponent(v || '');
    });
  }

  // Parse body data
  let body = {};
  if (data) {
    if (data instanceof FormData) {
      // Extract from FormData
      body = {};
      for (const [key, value] of data.entries()) {
        body[key] = value;
      }
    } else {
      try {
        body = typeof data === 'string' ? JSON.parse(data) : data;
      } catch (e) {
        body = data;
      }
    }
  }

  // --- ROUTING ACTIONS ---

  // Auth: Login
  if (method === 'post' && pathWithoutQuery === '/auth/login') {
    const { email, password } = body;
    const user = db.users.find(u => u.email === email && u.password === password);
    if (user) {
      db.profile = { name: user.name, email: user.email };
      saveDB(db);
      return {
        data: { token: 'dummy-token-jwt-12345', user: { name: user.name, email: user.email } },
        status: 200,
        statusText: 'OK',
        headers: {},
        config
      };
    } else {
      return Promise.reject({
        response: {
          status: 401,
          data: { message: 'Email atau password salah. Silakan coba lagi.' }
        }
      });
    }
  }

  // Auth: Register
  if (method === 'post' && pathWithoutQuery === '/auth/register') {
    const { email, password, name } = body;
    if (db.users.some(u => u.email === email)) {
      return Promise.reject({
        response: {
          status: 400,
          data: { message: 'Email sudah terdaftar.' }
        }
      });
    }
    const newUser = { name, email, password };
    db.users.push(newUser);
    saveDB(db);
    return {
      data: { message: 'Registrasi berhasil' },
      status: 201,
      statusText: 'Created',
      headers: {},
      config
    };
  }

  // Auth: Profile
  if (pathWithoutQuery === '/auth/profile') {
    if (method === 'get') {
      return {
        data: db.profile,
        status: 200,
        statusText: 'OK',
        headers: {},
        config
      };
    }
    if (method === 'put') {
      db.profile = { ...db.profile, ...body };
      // Also update in users list
      const uIndex = db.users.findIndex(u => u.email === db.profile.email);
      if (uIndex !== -1) {
        db.users[uIndex] = { ...db.users[uIndex], name: body.name, email: body.email };
      }
      saveDB(db);
      return {
        data: db.profile,
        status: 200,
        statusText: 'OK',
        headers: {},
        config
      };
    }
  }

  // Posts
  if (pathWithoutQuery === '/posts') {
    if (method === 'get') {
      return {
        data: db.posts,
        status: 200,
        statusText: 'OK',
        headers: {},
        config
      };
    }
    if (method === 'post') {
      const newPost = {
        id: Date.now(),
        title: body.title || 'Judul Postingan',
        category: body.category || 'Umum',
        content: body.content || '',
        image: body.image ? body.image.name : '',
        createdAt: new Date().toISOString()
      };
      db.posts.unshift(newPost);
      saveDB(db);
      return {
        data: newPost,
        status: 201,
        statusText: 'Created',
        headers: {},
        config
      };
    }
  }
  if (method === 'delete' && pathWithoutQuery.startsWith('/posts/')) {
    const id = parseInt(pathWithoutQuery.slice('/posts/'.length));
    db.posts = db.posts.filter(p => p.id !== id);
    saveDB(db);
    return {
      data: { message: 'Postingan berhasil dihapus' },
      status: 200,
      statusText: 'OK',
      headers: {},
      config
    };
  }

  // Articles
  if (pathWithoutQuery === '/articles') {
    if (method === 'get') {
      return {
        data: db.articles,
        status: 200,
        statusText: 'OK',
        headers: {},
        config
      };
    }
    if (method === 'post') {
      const newArticle = {
        id: Date.now(),
        title: body.title || 'Judul Artikel',
        category: body.category || 'Umum',
        content: body.content || '',
        image: body.image ? body.image.name : '',
        createdAt: new Date().toISOString()
      };
      db.articles.unshift(newArticle);
      saveDB(db);
      return {
        data: newArticle,
        status: 201,
        statusText: 'Created',
        headers: {},
        config
      };
    }
  }
  if (method === 'delete' && pathWithoutQuery.startsWith('/articles/')) {
    const id = parseInt(pathWithoutQuery.slice('/articles/'.length));
    db.articles = db.articles.filter(a => a.id !== id);
    saveDB(db);
    return {
      data: { message: 'Artikel berhasil dihapus' },
      status: 200,
      statusText: 'OK',
      headers: {},
      config
    };
  }

  // Registrations
  if (pathWithoutQuery === '/registrations') {
    if (method === 'get') {
      return {
        data: db.registrations,
        status: 200,
        statusText: 'OK',
        headers: {},
        config
      };
    }
    if (method === 'post') {
      const newReg = {
        id: Date.now(),
        nama_anak: body.nama_anak,
        nik_anak: body.nik_anak,
        tempat_lahir: body.tempat_lahir,
        tanggal_lahir: body.tanggal_lahir,
        jenjang: body.jenjang || 'MI',
        nama_wali: body.nama_wali,
        whatsapp: body.whatsapp,
        status: 'Pending',
        foto_anak: '',
        ktp_orang_tua: '',
        akta_kelahiran: '',
        kartu_keluarga: ''
      };
      db.registrations.unshift(newReg);
      saveDB(db);
      return {
        data: newReg,
        status: 201,
        statusText: 'Created',
        headers: {},
        config
      };
    }
  }
  if (method === 'patch' && pathWithoutQuery.startsWith('/registrations/')) {
    const id = parseInt(pathWithoutQuery.slice('/registrations/'.length));
    const idx = db.registrations.findIndex(r => r.id === id);
    if (idx !== -1) {
      db.registrations[idx].status = body.status;
      saveDB(db);
      return {
        data: db.registrations[idx],
        status: 200,
        statusText: 'OK',
        headers: {},
        config
      };
    }
  }
  if (method === 'delete' && pathWithoutQuery.startsWith('/registrations/')) {
    const id = parseInt(pathWithoutQuery.slice('/registrations/'.length));
    db.registrations = db.registrations.filter(r => r.id !== id);
    saveDB(db);
    return {
      data: { message: 'Pendaftaran berhasil dihapus' },
      status: 200,
      statusText: 'OK',
      headers: {},
      config
    };
  }

  // Check NIK for upload verification
  if (method === 'get' && pathWithoutQuery.startsWith('/check-registration/')) {
    const nik = pathWithoutQuery.slice('/check-registration/'.length);
    const reg = db.registrations.find(r => r.nik_anak === nik);
    if (reg) {
      return {
        data: reg,
        status: 200,
        statusText: 'OK',
        headers: {},
        config
      };
    } else {
      return Promise.reject({
        response: {
          status: 404,
          data: { msg: 'NIK tidak ditemukan di pendaftaran.' }
        }
      });
    }
  }

  // Verify Berkas (Upload documents)
  if (method === 'post' && pathWithoutQuery === '/verify-berkas') {
    const nik = body.nik_anak;
    const regIdx = db.registrations.findIndex(r => r.nik_anak === nik);
    if (regIdx !== -1) {
      db.registrations[regIdx].akta_kelahiran = body.akta ? body.akta.name : 'akta_uploaded.jpg';
      db.registrations[regIdx].kartu_keluarga = body.kk ? body.kk.name : 'kk_uploaded.jpg';
      db.registrations[regIdx].ktp_orang_tua = body.ktp ? body.ktp.name : 'ktp_uploaded.jpg';
      db.registrations[regIdx].foto_anak = body.foto ? body.foto.name : 'foto_uploaded.jpg';
      saveDB(db);
      return {
        data: { message: 'Berkas berhasil diverifikasi' },
        status: 200,
        statusText: 'OK',
        headers: {},
        config
      };
    }
    return Promise.reject({
      response: {
        status: 404,
        data: { msg: 'Pendaftaran murid tidak ditemukan.' }
      }
    });
  }

  // Payment Config
  if (pathWithoutQuery === '/payment-config') {
    if (method === 'get') {
      return {
        data: db.paymentConfig,
        status: 200,
        statusText: 'OK',
        headers: {},
        config
      };
    }
    if (method === 'post') {
      db.paymentConfig = {
        ...db.paymentConfig,
        bank_name: body.bank_name || db.paymentConfig.bank_name,
        account_number: body.account_number || db.paymentConfig.account_number,
        account_name: body.account_name || db.paymentConfig.account_name,
        whatsapp_number: body.whatsapp_number || db.paymentConfig.whatsapp_number,
        instruction_text: body.instruction_text || db.paymentConfig.instruction_text,
        qris_image: body.qris ? body.qris.name : db.paymentConfig.qris_image
      };
      saveDB(db);
      return {
        data: db.paymentConfig,
        status: 200,
        statusText: 'OK',
        headers: {},
        config
      };
    }
  }

  // Students
  if (pathWithoutQuery === '/students') {
    if (method === 'get') {
      let filtered = [...db.students];
      if (query.jenjang) {
        filtered = filtered.filter(s => s.jenjang === query.jenjang);
      }
      if (query.angkatan) {
        filtered = filtered.filter(s => s.angkatan === query.angkatan);
      }
      if (query.kelas && query.jenjang === 'MI') {
        filtered = filtered.filter(s => s.kelas === query.kelas);
      }
      return {
        data: filtered,
        status: 200,
        statusText: 'OK',
        headers: {},
        config
      };
    }
    if (method === 'post') {
      const newStudent = {
        id: Date.now(),
        nama_lengkap: body.nama_lengkap,
        nik: body.nik,
        jenjang: body.jenjang,
        angkatan: body.angkatan,
        kelas: body.kelas,
        nama_wali: body.nama_wali,
        nomor_orang_tua: body.nomor_orang_tua,
        alamat_lengkap: body.alamat_lengkap
      };
      db.students.unshift(newStudent);
      saveDB(db);
      return {
        data: newStudent,
        status: 201,
        statusText: 'Created',
        headers: {},
        config
      };
    }
  }
  if (pathWithoutQuery.startsWith('/students/')) {
    const id = parseInt(pathWithoutQuery.slice('/students/'.length));
    if (method === 'put') {
      const idx = db.students.findIndex(s => s.id === id);
      if (idx !== -1) {
        db.students[idx] = { ...db.students[idx], ...body, id };
        saveDB(db);
        return {
          data: db.students[idx],
          status: 200,
          statusText: 'OK',
          headers: {},
          config
        };
      }
    }
    if (method === 'delete') {
      db.students = db.students.filter(s => s.id !== id);
      saveDB(db);
      return {
        data: { message: 'Murid berhasil dihapus' },
        status: 200,
        statusText: 'OK',
        headers: {},
        config
      };
    }
  }

  // Generic Mock Fallback
  return {
    data: {},
    status: 404,
    statusText: 'Not Found',
    headers: {},
    config
  };
};

// Add standard request interceptor to allow verification token check simulation
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;