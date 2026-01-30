import Student from "../models/Student.js";

export const getStudents = async (req, res) => {
    try {
        const { jenjang, angkatan, kelas } = req.query; 
        const whereClause = {};
        
        if (jenjang) whereClause.jenjang = jenjang;

        if (angkatan) whereClause.angkatan = angkatan;

        if (kelas) whereClause.kelas = kelas;

        const students = await Student.findAll({
            where: whereClause,
            order: [['nama_lengkap', 'ASC']]
        });
        
        res.json(students);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const createStudent = async (req, res) => {
    try {
        await Student.create(req.body);
        res.status(201).json({ message: "Data Murid Berhasil Ditambahkan" });
    } catch (error) {
        console.log("Detail Error:", error.errors.map(e => e.message)); 
        
        res.status(400).json({ 
            message: error.errors ? error.errors[0].message : error.message 
        });
    }
};

// Hapus data murid
export const deleteStudent = async (req, res) => {
    try {
        await Student.destroy({ where: { id: req.params.id } });
        res.json({ message: "Data Murid Berhasil Dihapus" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const updateStudent = async (req, res) => {
    try {
        const student = await Student.findOne({
            where: { id: req.params.id }
        });

        if (!student) return res.status(404).json({ message: "Data murid tidak ditemukan" });

        await Student.update(req.body, {
            where: { id: req.params.id }
        });

        res.json({ message: "Data Murid Berhasil Diperbarui" });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};