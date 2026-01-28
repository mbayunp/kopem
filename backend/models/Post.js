import { Sequelize } from "sequelize";
import db from "../config/db.js";

const { DataTypes } = Sequelize;

const Post = db.define('posts', {
    title: { type: DataTypes.STRING, allowNull: false },
    content: { type: DataTypes.TEXT, allowNull: false },
    category: { type: DataTypes.ENUM('MI', 'RA', 'Umum'), defaultValue: 'Umum' }, //
    image: { type: DataTypes.STRING } // Untuk URL/Path gambar di masa depan
}, { freezeTableName: true });

export default Post;