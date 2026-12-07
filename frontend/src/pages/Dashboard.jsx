
import { useEffect, useState } from "react";
import DashboardCard from "../components/DashboardCard";
import ServerTable from "../components/ServerTable";
import ServerForm from "../components/ServerForm";
import api from "../services/api";

function Dashboard() {
    const [servers, setServers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const loadServers = async () => {
        try {
            setError("");

            const response = await api.get("/servers");
            setServers(response.data);
        } catch (err) {
            console.error("Gagal mengambil data server:", err);
            setError("Tidak dapat mengambil data server dari Backend.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadServers();
    }, []);

    const totalServer = servers.length;

    const running = servers.filter(
        (server) => server.status === "Running"
    ).length;

    const stopped = servers.filter(
        (server) => server.status === "Stopped"
    ).length;

    const maintenance = servers.filter(
        (server) => server.status === "Maintenance"
    ).length;

    return (
        <div>
            <h2 className="mb-4">Dashboard</h2>

            {error && (
                <div className="alert alert-danger">
                    {error}
                    <button
                        className="btn btn-sm btn-outline-danger ms-3"
                        onClick={loadServers}
                    >
                        Coba Lagi
                    </button>
                </div>
            )}

            <div className="row">
                <DashboardCard
                    title="Total Server"
                    value={loading ? "..." : totalServer}
                    color="primary"
                />

                <DashboardCard
                    title="Running"
                    value={loading ? "..." : running}
                    color="success"
                />

                <DashboardCard
                    title="Stopped"
                    value={loading ? "..." : stopped}
                    color="danger"
                />

                <DashboardCard
                    title="Maintenance"
                    value={loading ? "..." : maintenance}
                    color="warning"
                />
            </div>

            <ServerForm />

            <ServerTable />
        </div>
    );
}

export default Dashboard;
