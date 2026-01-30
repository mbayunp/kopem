import { Sequelize } from "sequelize";
import db from "../config/db.js";

const { DataTypes } = Sequelize;

const Student = db.define('students', {
    nama_lengkap: { type: DataTypes.STRING, allowNull: false },
    nik: { type: DataTypes.STRING, allowNull: false, unique: true },
    jenjang: { type: DataTypes.ENUM('MI', 'RA'), allowNull: false },
    angkatan: { type: DataTypes.STRING, allowNull: false },
    kelas: { type: DataTypes.STRING, allowNull: true },
    nama_wali: { type: DataTypes.STRING },
    nomor_orang_tua: { type: DataTypes.STRING },
    alamat_lengkap: { type: DataTypes.TEXT },
    status_aktif: { type: DataTypes.BOOLEAN, defaultValue: true }
}, {
    freezeTableName: true
});

export default Student;