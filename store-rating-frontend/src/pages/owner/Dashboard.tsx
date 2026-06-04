import { useEffect, useState } from "react";
import api from "../../api/axios";
import { showAlert } from "../../component/alert";

interface Rating {
    id: number;
    userId: number;
    storeId: number;
    rating: number;
    user: {
        id: number;
        name: string;
        email: string;
        address: string;
    };
}

interface DashboardData {
    ratings: Rating[];
    averageRating: number;
}

export default function OwnerDashboard() {
    const [data, setData] = useState<DashboardData | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadDashboard = async () => {
            try {
                const res = await api.get("/owner/ratings");
                setData(res.data);
            } catch {
                showAlert("error", "Failed to load dashboard data");
            } finally {
                setLoading(false);
            }
        };

        loadDashboard();
    }, []);

    const StatCard = ({
        title,
        value,
        color,
    }: {
        title: string;
        value: string | number;
        color: string;
    }) => (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 sm:p-6 hover:shadow-md transition">
            <p className="text-sm text-gray-500">{title}</p>
            <p className={`text-3xl font-bold mt-2 ${color}`}>
                {value}
            </p>
        </div>
    );

    if (loading) {
        return (
            <div className="p-6 space-y-4 animate-pulse">
                <div className="h-8 w-48 bg-gray-200 rounded" />
                <div className="grid md:grid-cols-2 gap-4">
                    <div className="h-24 bg-gray-200 rounded-xl" />
                    <div className="h-24 bg-gray-200 rounded-xl" />
                </div>
                <div className="h-64 bg-gray-200 rounded-xl" />
            </div>
        );
    }

    if (!data) {
        return (
            <div className="text-center mt-10 text-red-500">
                Failed to load dashboard data
            </div>
        );
    }

    return (
        <div className="w-full px-4 sm:px-6 lg:px-8">

            {/* Header */}
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6">
                Store Dashboard
            </h1>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">

                <StatCard
                    title="Average Rating"
                    value={data.averageRating}
                    color="text-indigo-600"
                />

                <StatCard
                    title="Total Ratings"
                    value={data.ratings.length}
                    color="text-green-600"
                />
            </div>

            {/* Desktop Table */}
            <div className="hidden md:block bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100">
                <div className="p-4 border-b">
                    <h2 className="text-lg font-semibold text-gray-800">
                        Users Who Rated
                    </h2>
                </div>

                <table className="w-full text-left">
                    <thead className="bg-gray-50 text-gray-600 text-sm">
                        <tr>
                            <th className="p-4">Name</th>
                            <th className="p-4">Email</th>
                            <th className="p-4">Address</th>
                            <th className="p-4 text-center">Rating</th>
                        </tr>
                    </thead>

                    <tbody>
                        {data.ratings.map((item) => (
                            <tr
                                key={item.id}
                                className="border-t hover:bg-gray-50 transition"
                            >
                                <td className="p-4 font-medium">
                                    {item.user.name}
                                </td>

                                <td className="p-4 text-gray-600">
                                    {item.user.email}
                                </td>

                                <td className="p-4 text-gray-600">
                                    {item.user.address}
                                </td>

                                <td className="p-4 text-center font-semibold">
                                    ⭐ {item.rating}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Mobile Cards */}
            <div className="md:hidden space-y-3">
                <h2 className="text-lg font-semibold text-gray-800 mb-2">
                    Users Who Rated
                </h2>

                {data.ratings.length === 0 ? (
                    <p className="text-gray-500">No ratings available</p>
                ) : (
                    data.ratings.map((item) => (
                        <div
                            key={item.id}
                            className="bg-white rounded-xl shadow-sm border border-gray-100 p-4"
                        >
                            <p className="font-semibold text-gray-800">
                                {item.user.name}
                            </p>

                            <p className="text-sm text-gray-500">
                                {item.user.email}
                            </p>

                            <p className="text-sm text-gray-500">
                                {item.user.address}
                            </p>

                            <p className="mt-2 font-semibold text-indigo-600">
                                ⭐ {item.rating}
                            </p>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}