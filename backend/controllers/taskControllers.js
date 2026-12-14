
const prisma = require("../prisma.js");

// GET semua task
exports.getAllTasks = async (req, res) => {
    try {
        const tasks = await prisma.task.findMany({
            orderBy: {
                createdAt: "desc"
            }
        });

        res.json(tasks);
    } catch (error) {
        console.error("Gagal mengambil data task:", error);

        res.status(500).json({
            message: "Gagal mengambil data task",
            error: error.message
        });
    }
};

// GET task berdasarkan ID
exports.getTaskById = async (req, res) => {
    try {
        const task = await prisma.task.findUnique({
            where: {
                id: Number(req.params.id)
            }
        });

        if (!task) {
            return res.status(404).json({
                message: "Task tidak ditemukan"
            });
        }

        res.json(task);
    } catch (error) {
        console.error("Gagal mengambil task:", error);

        res.status(500).json({
            message: "Gagal mengambil task",
            error: error.message
        });
    }
};

// POST membuat task
exports.createTask = async (req, res) => {
    try {
        const { title, description } = req.body;

        if (!title) {
            return res.status(400).json({
                message: "Judul task wajib diisi"
            });
        }

        const task = await prisma.task.create({
            data: {
                title,
                description
            }
        });

        res.status(201).json({
            message: "Task berhasil dibuat",
            data: task
        });
    } catch (error) {
        console.error("Gagal membuat task:", error);

        res.status(500).json({
            message: "Gagal membuat task",
            error: error.message
        });
    }
};

// PUT memperbarui task
exports.updateTask = async (req, res) => {
    try {
        const { title, description, completed } = req.body;

        const data = {};

        if (title !== undefined) data.title = title;
        if (description !== undefined) data.description = description;
        if (completed !== undefined) data.completed = completed;

        const task = await prisma.task.update({
            where: {
                id: Number(req.params.id)
            },
            data
        });

        res.json({
            message: "Task berhasil diperbarui",
            data: task
        });
    } catch (error) {
        console.error("Gagal memperbarui task:", error);

        if (error.code === "P2025") {
            return res.status(404).json({
                message: "Task tidak ditemukan"
            });
        }

        res.status(500).json({
            message: "Gagal memperbarui task",
            error: error.message
        });
    }
};

// DELETE menghapus task
exports.deleteTask = async (req, res) => {
    try {
        const task = await prisma.task.delete({
            where: {
                id: Number(req.params.id)
            }
        });

        res.json({
            message: "Task berhasil dihapus",
            data: task
        });
    } catch (error) {
        console.error("Gagal menghapus task:", error);

        if (error.code === "P2025") {
            return res.status(404).json({
                message: "Task tidak ditemukan"
            });
        }

        res.status(500).json({
            message: "Gagal menghapus task",
            error: error.message
        });
    }
};
