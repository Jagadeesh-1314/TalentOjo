import { useEffect, useState } from "react";
import api from "../../api/axios";

interface Stats {
    totalUsers: number;
    totalStores: number;
    totalRatings: number;
}

export default function AdminDashboard() {
    const [stats, setStats] = useState<Stats | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const load = async () => {
            try {
                const res = await api.get("/admin/dashboard");
                setStats(res.data);
            } finally {
                setLoading(false);
            }
        };

        load();
    }, []);

    const Card = ({
        title,
        value,
        color,
    }: {
        title: string;
        value?: number;
        color: string;
    }) => (
        <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-sm border border-gray-100 hover:shadow-md transition">
            <p className="text-gray-500 text-sm">{title}</p>

            {loading ? (
                <div className="h-8 w-20 bg-gray-200 animate-pulse rounded mt-2" />
            ) : (
                <p className={`text-2xl sm:text-3xl font-bold mt-2 ${color}`}>
                    {value}
                </p>
            )}
        </div>
    );

    return (
        <div className="w-full px-4 sm:px-6 lg:px-8">

            {/* Header */}
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6">
                Dashboard
            </h1>

            {/* Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">

                <Card
                    title="Total Users"
                    value={stats?.totalUsers}
                    color="text-indigo-600"
                />

                <Card
                    title="Total Stores"
                    value={stats?.totalStores}
                    color="text-green-600"
                />

                <Card
                    title="Total Ratings"
                    value={stats?.totalRatings}
                    color="text-amber-600"
                />
            </div>
        </div>
    );
}