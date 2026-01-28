import Post from "../models/Post.js";

export const getPosts = async (req, res) => {
    try {
        const posts = await Post.findAll();
        res.json(posts);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const createPost = async (req, res) => {
    try {
        const { title, content, category } = req.body;
        
        // Simpan ke database
        const newPost = await Post.create({
            title,
            content,
            category
        });

        res.status(201).json({ 
            message: "Postingan Berhasil Dibuat",
            data: newPost 
        });
    } catch (error) {
        console.error("Error saat simpan postingan:", error.message);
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