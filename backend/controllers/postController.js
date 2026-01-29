import Post from "../models/Post.js";

export const getPosts = async (req, res) => {
    try {
        const posts = await Post.findAll({
            order: [['createdAt', 'DESC']] // Urutkan terbaru di atas
        });
        res.json(posts);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const createPost = async (req, res) => {
    try {
        const { title, content, category } = req.body;
        
        const imageName = req.file ? req.file.filename : null;

        const newPost = await Post.create({
            title,
            content,
            category,
            image: imageName
        });

        res.status(201).json({ 
            message: "Postingan Berhasil Dibuat",
            data: newPost 
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

export const deletePost = async (req, res) => {
    try {
        await Post.destroy({ where: { id: req.params.id } }); // Menghapus postingan
        res.json({ message: "Postingan Terhapus" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};