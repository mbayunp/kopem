import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

// Pastikan variabel ini konsisten digunakan di semua fungsi
const JWT_SECRET = process.env.JWT_SECRET || "yayasan_hidayatul_mubtadiin_secret_2026";
const REFRESH_SECRET = process.env.JWT_REFRESH_SECRET || "yayasan_hidayatul_mubtadiin_refresh_2026";

// 1. Login
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ where: { email } });
    if (!user) return res.status(404).json({ message: "User tidak ditemukan" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).json({ message: "Password salah" });

    // Payload harus menyertakan id untuk digunakan di getProfile
    const payload = { id: user.id, email: user.email, role: user.role };
    const token = jwt.sign(payload, JWT_SECRET, { expiresIn: "1d" });
    const refreshToken = jwt.sign(payload, REFRESH_SECRET, { expiresIn: "7d" });

    res.json({ token, refreshToken });
  } catch (error) {
    res.status(500).json({ message: "Server Error: " + error.message });
  }
};

// 2. Register
export const register = async (req, res) => {
  try {
    const { name, email, password, confPassword } = req.body;
    if (password !== confPassword) return res.status(400).json({ message: "Password tidak cocok" });
    
    const salt = await bcrypt.genSalt();
    const hashPassword = await bcrypt.hash(password, salt);
    
    await User.create({ name, email, password: hashPassword, role: 'admin' });
    res.json({ message: "Register Berhasil" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// 3. Get Profile (Penyebab utama Error 500 biasanya di sini)
export const getProfile = async (req, res) => {
  try {
    // req.user diisi oleh authMiddleware dari token JWT
    const user = await User.findByPk(req.user.id, { 
      attributes: ['id', 'name', 'email', 'role'] 
    });
    
    if (!user) return res.status(404).json({ message: "User tidak ditemukan" });
    res.json(user);
  } catch (error) {
    console.error("Error getProfile:", error.message);
    res.status(500).json({ message: "Gagal mengambil profil" });
  }
};

// 4. Update Profile
export const updateProfile = async (req, res) => {
  try {
    const { name, email } = req.body;
    await User.update({ name, email }, { where: { id: req.user.id } });
    res.json({ message: "Profil berhasil diperbarui" });
  } catch (error) {
    res.status(500).json({ message: "Gagal memperbarui profil" });
  }
};

// 5. Refresh Token
export const refreshToken = async (req, res) => {
  try {
    const { refreshToken } = req.body;
    if (!refreshToken) return res.status(401).json({ message: "Refresh token tidak ada" });

    const decoded = jwt.verify(refreshToken, REFRESH_SECRET);
    const newToken = jwt.sign({ id: decoded.id, email: decoded.email }, JWT_SECRET, { expiresIn: "1d" });
    
    res.json({ token: newToken });
  } catch (error) {
    res.status(403).json({ message: "Refresh token tidak valid" });
  }
};

// 6. Middleware Proteksi
export const authMiddleware = (req, res, next) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) return res.status(401).json({ message: "Unauthorized: Token Kosong" });

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded; // Melempar data decoded ke request selanjutnya
    next();
  } catch (err) {
    res.status(401).json({ message: "Sesi tidak valid, silakan login ulang" });
  }
};