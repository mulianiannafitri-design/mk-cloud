
import { useState } from "react";
import api from "../services/api";

function ServerForm() {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await api.post("/tasks", {
                title,
                description
            });

            alert("Task berhasil ditambahkan!");

            setTitle("");
            setDescription("");

            window.location.reload();
        } catch (error) {
            console.error("Gagal menambahkan task:", error);
            alert("Task gagal ditambahkan!");
        }
    };

    return (
        <div className="card shadow mt-4">
            <div className="card-header">
                <h5>Tambah Task</h5>
            </div>

            <div className="card-body">
                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label className="form-label">Title</label>
                        <input
                            type="text"
                            className="form-control"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            required
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Description</label>
                        <textarea
                            className="form-control"
                            rows="3"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                        />
                    </div>

                    <button type="submit" className="btn btn-primary">
                        Save
                    </button>
                </form>
            </div>
        </div>
    );
}

export default ServerForm;

