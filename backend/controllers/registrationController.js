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

    // Update database dengan 4 file
    await Registration.update(
      {
        akta_kelahiran: req.files?.akta?.[0]?.filename || student.akta_kelahiran,
        kartu_keluarga: req.files?.kk?.[0]?.filename || student.kartu_keluarga,
        ktp_orang_tua: req.files?.ktp?.[0]?.filename || student.ktp_orang_tua, // File baru 1
        foto_anak: req.files?.foto?.[0]?.filename || student.foto_anak          // File baru 2
      },
      { where: { id: student.id } }
    );

    res.json({ msg: "Seluruh berkas berhasil diperbarui!" });
  } catch (error) {
    console.error("UPLOAD ERROR:", error);
    res.status(500).json({ msg: error.message });
  }
};

    // ================= CRUD =================
   export const registerStudent = async (req, res) => {
    try {
        const { 
            nama_anak, nik_anak, tempat_lahir, 
            tanggal_lahir, jenjang, nama_wali, whatsapp 
        } = req.body;

        if (!nama_anak || !nik_anak || !jenjang) {
            return res.status(400).json({ msg: "Data pendaftaran sudah ada!" });
        }

        const newStudent = await Registration.create({
            nama_anak,
            nik_anak,
            tempat_lahir,
            tanggal_lahir,
            jenjang,
            nama_wali,
            whatsapp,
            status: "Pending"
        });

        res.status(201).json({ 
            msg: "Pendaftaran Berhasil!",
            data: newStudent 
        });

    } catch (error) {
        if (error.name === 'SequelizeUniqueConstraintError') {
            return res.status(400).json({ msg: "NIK ini sudah terdaftar sebelumnya." });
        }
        
        console.error("Internal Error:", error);
        res.status(500).json({ msg: "Gagal menyimpan data: " + error.message });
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
