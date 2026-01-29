import { Sequelize } from "sequelize";
import db from "../config/db.js";

const { DataTypes } = Sequelize;

const PaymentConfig = db.define('payment_configs', {
    bank_name: { type: DataTypes.STRING },
    account_number: { type: DataTypes.STRING },
    account_name: { type: DataTypes.STRING },
    qris_image: { type: DataTypes.STRING },
    whatsapp_number: { type: DataTypes.STRING },
    instruction_text: { type: DataTypes.TEXT }
}, { freezeTableName: true });

export default PaymentConfig;