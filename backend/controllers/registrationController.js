import Registration from "../models/Registration.js";
import multer from "multer";
import path from "path";

// ================= MULTER =================
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) =>
    cb(null, "DOC-" + Date.now() + path.extname(file.originalname))
});

export const upload = multer({ storage });

// ================= CHECK NIK =================
export const checkNIK = async (req, res) => {
  try {
    const { nik } = req.params;

    const student = await Registration.findOne({
      where: { nik_anak: nik }
    });

    if (!student) {
      return res.status(404).json({ msg: "NIK tidak ditemukan." });
    }

    res.json(student);
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

// ================= VERIFY & UPLOAD =================
export const verifyAndUpload = async (req, res) => {
  try {
    const { nik_anak } = req.body;

    const student = await Registration.findOne({
      where: { nik_anak }
    });

    if (!student) {
      return res.status(404).json({ msg: "NIK tidak terdaftar!" });
    }

    await Registration.update(
      {
        akta_kelahiran: req.files?.akta?.[0]?.filename || student.akta_kelahiran,
        kartu_keluarga: req.files?.kk?.[0]?.filename || student.kartu_keluarga
      },
      { where: { id: student.id } }
    );

    res.json({ msg: "Berkas berhasil diperbarui!" });
  } catch (error) {
    console.error("UPLOAD ERROR:", error);
    res.status(500).json({ msg: error.message });
  }
};

// ================= CRUD =================
export const registerStudent = async (req, res) => {
  try {
    await Registration.create(req.body);
    res.status(201).json({ msg: "Pendaftaran Berhasil!" });
  } catch (error) {
    res.status(400).json({ msg: error.message });
  }
};

export const getRegistrations = async (req, res) => {
  try {
    const data = await Registration.findAll({ raw: true });
    res.json(data);
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

export const updateRegistrationStatus = async (req, res) => {
  try {
    await Registration.update(
      { status: req.body.status },
      { where: { id: req.params.id } }
    );
    res.json({ msg: "Status diperbarui" });
  } catch (error) {
    res.status(400).json({ msg: error.message });
  }
};

export const deleteRegistration = async (req, res) => {
  try {
    await Registration.destroy({ where: { id: req.params.id } });
    res.json({ msg: "Data dihapus" });
  } catch (error) {
    res.status(400).json({ msg: error.message });
  }
};
