
const prisma = require("../prisma.js");

// GET: Menampilkan semua server
exports.getAllServers = async (req, res) => {
    try {
        const servers = await prisma.server.findMany({
            orderBy: {
                id: "asc"
            }
        });

        res.status(200).json(servers);
    } catch (error) {
        console.error("Gagal mengambil data server:", error);

        res.status(500).json({
            message: "Gagal mengambil data server",
            error: error.message
        });
    }
};

// GET: Menampilkan server berdasarkan ID
exports.getServerById = async (req, res) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                message: "ID server tidak valid"
            });
        }

        const server = await prisma.server.findUnique({
            where: { id }
        });

        if (!server) {
            return res.status(404).json({
                message: "Server tidak ditemukan"
            });
        }

        res.status(200).json(server);
    } catch (error) {
        console.error("Gagal mengambil server:", error);

        res.status(500).json({
            message: "Gagal mengambil server",
            error: error.message
        });
    }
};

// POST: Menambahkan server baru
exports.createServer = async (req, res) => {
    try {
        const {
            name,
            provider,
            region,
            cpu,
            ram,
            storage,
            status
        } = req.body;

        if (
            !name ||
            !provider ||
            !region ||
            cpu === undefined ||
            !ram ||
            !storage
        ) {
            return res.status(400).json({
                message: "Semua data server wajib diisi"
            });
        }

        const cpuValue = Number(cpu);

        if (!Number.isInteger(cpuValue) || cpuValue <= 0) {
            return res.status(400).json({
                message: "CPU harus berupa bilangan bulat positif"
            });
        }

        const server = await prisma.server.create({
            data: {
                name: String(name).trim(),
                provider: String(provider).trim(),
                region: String(region).trim(),
                cpu: cpuValue,
                ram: String(ram).trim(),
                storage: String(storage).trim(),
                status: status ? String(status) : "Running"
            }
        });

        res.status(201).json({
            message: "Server berhasil ditambahkan",
            data: server
        });
    } catch (error) {
        console.error("Gagal menambahkan server:", error);

        res.status(500).json({
            message: "Gagal menambahkan server",
            error: error.message
        });
    }
};

// PUT: Mengubah data server
exports.updateServer = async (req, res) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                message: "ID server tidak valid"
            });
        }

        const {
            name,
            provider,
            region,
            cpu,
            ram,
            storage,
            status
        } = req.body;

        const data = {};

        if (name !== undefined) data.name = String(name).trim();
        if (provider !== undefined) data.provider = String(provider).trim();
        if (region !== undefined) data.region = String(region).trim();
        if (ram !== undefined) data.ram = String(ram).trim();
        if (storage !== undefined) data.storage = String(storage).trim();
        if (status !== undefined) data.status = String(status);

        if (cpu !== undefined) {
            const cpuValue = Number(cpu);

            if (!Number.isInteger(cpuValue) || cpuValue <= 0) {
                return res.status(400).json({
                    message: "CPU harus berupa bilangan bulat positif"
                });
            }

            data.cpu = cpuValue;
        }

        const server = await prisma.server.update({
            where: { id },
            data
        });

        res.status(200).json({
            message: "Server berhasil diperbarui",
            data: server
        });
    } catch (error) {
        console.error("Gagal memperbarui server:", error);

        if (error.code === "P2025") {
            return res.status(404).json({
                message: "Server tidak ditemukan"
            });
        }

        res.status(500).json({
            message: "Gagal memperbarui server",
            error: error.message
        });
    }
};

// DELETE: Menghapus data server
exports.deleteServer = async (req, res) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                message: "ID server tidak valid"
            });
        }

        await prisma.server.delete({
            where: { id }
        });

        res.status(200).json({
            message: "Server berhasil dihapus"
        });
    } catch (error) {
        console.error("Gagal menghapus server:", error);

        if (error.code === "P2025") {
            return res.status(404).json({
                message: "Server tidak ditemukan"
            });
        }

        res.status(500).json({
            message: "Gagal menghapus server",
            error: error.message
        });
    }
};
