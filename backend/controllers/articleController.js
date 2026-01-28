import Article from "../models/Article.js";

export const getArticles = async (req, res) => {
    try {
        const articles = await Article.findAll();
        res.json(articles);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const createArticle = async (req, res) => {
    try {
        await Article.create(req.body);
        res.json({ message: "Artikel Berhasil Dibuat" });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

export const deleteArticle = async (req, res) => {
    try {
        await Article.destroy({ where: { id: req.params.id } });
        res.json({ message: "Artikel Terhapus" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};