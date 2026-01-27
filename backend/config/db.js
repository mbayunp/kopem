import { Sequelize } from "sequelize";
import dotenv from "dotenv";

dotenv.config(); // harus ada ini

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASS || "", // pastikan kosong tetap terbaca
  {
    host: process.env.DB_HOST,
    dialect: "mysql",
  }
);

export default sequelize;
