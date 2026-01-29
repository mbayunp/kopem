import { Sequelize } from "sequelize";
import db from "../config/db.js";

const { DataTypes } = Sequelize;

const Registration = db.define(
  "Registration",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },

    nama_anak: {
      type: DataTypes.STRING,
      allowNull: false
    },

    nik_anak: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true
    },

    tempat_lahir: {
      type: DataTypes.STRING,
      allowNull: false
    },

    tanggal_lahir: {
      type: DataTypes.DATEONLY,
      allowNull: false
    },

    jenjang: {
      type: DataTypes.ENUM("MI", "RA"),
      allowNull: false
    },

    nama_wali: {
      type: DataTypes.STRING,
      allowNull: false
    },

    whatsapp: {
      type: DataTypes.STRING,
      allowNull: false
    },

    status: {
      type: DataTypes.ENUM("Pending", "Diterima", "Ditolak"),
      defaultValue: "Pending"
    },

    akta_kelahiran: {
      type: DataTypes.STRING,
      allowNull: true
    },

    kartu_keluarga: {
      type: DataTypes.STRING,
      allowNull: true
    },
    ktp_orang_tua: {
      type: DataTypes.STRING,
      allowNull: true
    },
    foto_anak: {
      type: DataTypes.STRING,
      allowNull: true
    }
  },
  {
    tableName: "registrations",
    timestamps: true
  }
);

export default Registration;
