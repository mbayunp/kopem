import PaymentConfig from "../models/PaymentConfig.js";

// Ambil data konfigurasi pembayaran
export const getPaymentConfig = async (req, res) => {
    try {
        const config = await PaymentConfig.findOne();
        // Jika data belum ada, kirim objek kosong agar frontend tidak error
        res.status(200).json(config || {});
    } catch (error) {
        res.status(500).json({ msg: "Gagal mengambil konfigurasi: " + error.message });
    }
};

// Update atau Create data konfigurasi pembayaran
export const updatePaymentConfig = async (req, res) => {
    try {
        const { bank_name, account_number, account_name, whatsapp_number, instruction_text } = req.body;
        const config = await PaymentConfig.findOne();

        // Cek apakah ada file QRIS baru yang diunggah
        const qris_image = req.file ? req.file.filename : (config ? config.qris_image : null);

        const data = {
            bank_name,
            account_number,
            account_name,
            whatsapp_number,
            instruction_text,
            qris_image
        };

        if (config) {
            // Jika sudah ada data, lakukan update
            await PaymentConfig.update(data, { where: { id: config.id } });
            res.status(200).json({ msg: "Informasi pembayaran berhasil diperbarui!" });
        } else {
            // Jika belum ada data sama sekali, buat baru
            await PaymentConfig.create(data);
            res.status(201).json({ msg: "Informasi pembayaran berhasil dibuat!" });
        }
    } catch (error) {
        res.status(500).json({ msg: "Gagal memperbarui konfigurasi: " + error.message });
    }
};