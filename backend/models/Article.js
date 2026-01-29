import { Sequelize } from "sequelize";
import db from "../config/db.js";

const { DataTypes } = Sequelize;

const Article = db.define('articles', {
    title: { type: DataTypes.STRING, allowNull: false },
    content: { type: DataTypes.TEXT, allowNull: false },
    category: { type: DataTypes.ENUM('MI', 'RA', 'Umum'), defaultValue: 'Umum' },
    image: { type: DataTypes.STRING }
}, { freezeTableName: true });

export default Article;