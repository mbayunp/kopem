import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const SECRET = "jwt_secret"; // gunakan process.env.SECRET
const REFRESH_SECRET = "refresh_secret";

export const login = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ where: { email } });
  if (!user) return res.status(404).json({ message: "User tidak ditemukan" });

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) return res.status(401).json({ message: "Password salah" });

  const token = jwt.sign({ id: user.id }, SECRET, { expiresIn: "15m" });
  const refreshToken = jwt.sign({ id: user.id }, REFRESH_SECRET, { expiresIn: "7d" });

  res.json({ token, refreshToken });
};

export const getProfile = async (req, res) => {
  const user = await User.findByPk(req.user.id, { attributes: { exclude: ["password"] } });
  res.json(user);
};

export const updateProfile = async (req, res) => {
  const { name, email } = req.body;
  await User.update({ name, email }, { where: { id: req.user.id } });
  res.json({ message: "Profil berhasil diperbarui" });
};

export const refreshToken = (req, res) => {
  const refreshToken = req.headers["x-refresh-token"];
  if (!refreshToken) return res.status(401).json({ message: "No refresh token" });

  try {
    const decoded = jwt.verify(refreshToken, REFRESH_SECRET);
    const token = jwt.sign({ id: decoded.id }, SECRET, { expiresIn: "15m" });
    res.json({ token });
  } catch (err) {
    res.status(403).json({ message: "Refresh token tidak valid" });
  }
};

// Middleware untuk proteksi route
export const authMiddleware = (req, res, next) => {
  const token = req.headers["authorization"]?.split(" ")[1];
  if (!token) return res.status(401).json({ message: "Unauthorized" });

  try {
    const decoded = jwt.verify(token, SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    res.status(403).json({ message: "Token expired" });
  }
};
