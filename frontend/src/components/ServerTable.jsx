
import { useEffect, useState } from "react";
import api from "../services/api";

function ServerTable() {
    const [tasks, setTasks] = useState([]);
    const [editingId, setEditingId] = useState(null);
    const [editTitle, setEditTitle] = useState("");
    const [editDescription, setEditDescription] = useState("");

    const loadTasks = async () => {
        try {
            const response = await api.get("/tasks");
            setTasks(response.data);
        } catch (error) {
            console.error("Gagal mengambil data:", error);
        }
    };

    useEffect(() => {
        loadTasks();
    }, []);

    const handleEdit = (task) => {
        setEditingId(task.id);
        setEditTitle(task.title);
        setEditDescription(task.description || "");
    };

    const handleUpdate = async (id) => {
        try {
            await api.put(`/tasks/${id}`, {
                title: editTitle,
                description: editDescription
            });

            setEditingId(null);
            loadTasks();
            alert("Task berhasil diperbarui!");
        } catch (error) {
            console.error("Gagal memperbarui task:", error);
            alert("Task gagal diperbarui!");
        }
    };

    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            "Apakah kamu yakin ingin menghapus task ini?"
        );

        if (!confirmDelete) return;

        try {
            await api.delete(`/tasks/${id}`);
            loadTasks();
            alert("Task berhasil dihapus!");
        } catch (error) {
            console.error("Gagal menghapus task:", error);
            alert("Task gagal dihapus!");
        }
    };

    return (
        <div className="card shadow mt-4">
            <div className="card-header">
                <h5>Task List</h5>
            </div>

            <div className="card-body">
                <table className="table table-striped">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Title</th>
                            <th>Description</th>
                            <th>Status</th>
                            <th>Aksi</th>
                        </tr>
                    </thead>

                    <tbody>
                        {tasks.map((task) => (
                            <tr key={task.id}>
                                <td>{task.id}</td>

                                <td>
                                    {editingId === task.id ? (
                                        <input
                                            className="form-control"
                                            value={editTitle}
                                            onChange={(e) =>
                                                setEditTitle(e.target.value)
                                            }
                                        />
                                    ) : (
                                        task.title
                                    )}
                                </td>

                                <td>
                                    {editingId === task.id ? (
                                        <input
                                            className="form-control"
                                            value={editDescription}
                                            onChange={(e) =>
                                                setEditDescription(e.target.value)
                                            }
                                        />
                                    ) : (
                                        task.description
                                    )}
                                </td>

                                <td>
                                    {task.completed ? "Selesai" : "Belum selesai"}
                                </td>

                                <td>
                                    {editingId === task.id ? (
                                        <>
                                            <button
                                                className="btn btn-success btn-sm me-2"
                                                onClick={() =>
                                                    handleUpdate(task.id)
                                                }
                                            >
                                                Save
                                            </button>

                                            <button
                                                className="btn btn-secondary btn-sm"
                                                onClick={() =>
                                                    setEditingId(null)
                                                }
                                            >
                                                Batal
                                            </button>
                                        </>
                                    ) : (
                                        <>
                                            <button
                                                className="btn btn-warning btn-sm me-2"
                                                onClick={() => handleEdit(task)}
                                            >
                                                Edit
                                            </button>

                                            <button
                                                className="btn btn-danger btn-sm"
                                                onClick={() =>
                                                    handleDelete(task.id)
                                                }
                                            >
                                                Delete
                                            </button>
                                        </>
                                    )}
                                </td>
                            </tr>
                        ))}

                        {tasks.length === 0 && (
                            <tr>
                                <td colSpan="5" className="text-center">
                                    Belum ada data Task
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default ServerTable;
