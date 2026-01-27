import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const Program = sequelize.define("Program", {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
});

export default Program;
