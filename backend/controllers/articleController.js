import Article from "../models/Article.js";

export const getArticles = async (req, res) => {
    try {
        const articles = await Article.findAll({
            attributes: ['id', 'title', 'content', 'category', 'image', 'createdAt'],
            order: [['createdAt', 'DESC']]
        });
        
        console.log("Data Artikel dari DB:", JSON.stringify(articles, null, 2));
        
        res.json(articles);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const createArticle = async (req, res) => {
    try {
        // Debugging: Lihat apakah data sampai ke server di terminal
        console.log("BODY RECEIVED:", req.body);
        console.log("FILE RECEIVED:", req.file);

        // Jika rute menggunakan Multer, req.body tidak akan undefined
        const { title, content, category } = req.body;

        if (!title || !content) {
            return res.status(400).json({ message: "Judul dan Konten wajib diisi!" });
        }

        const newArticle = await Article.create({
            title,
            content,
            category: category || 'Umum',
            image: req.file ? req.file.filename : null 
        });

        res.status(201).json({ 
            message: "Artikel Berhasil Dibuat", 
            data: newArticle 
        });
    } catch (error) {
        console.error("CREATE ERROR:", error);
        res.status(500).json({ message: "Gagal membuat artikel: " + error.message });
    }
};

export const deleteArticle = async (req, res) => {
    try {
        const result = await Article.destroy({ where: { id: req.params.id } });
        if (result === 0) return res.status(404).json({ message: "Artikel tidak ditemukan" });
        
        res.json({ message: "Artikel Berhasil Dihapus" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};