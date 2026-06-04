import { useEffect, useState } from "react";
import api from "../../api/axios";

export default function Stores() {
    const [stores, setStores] = useState<any[]>([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStores = async () => {
            try {
                const res = await api.get("/admin/stores");
                setStores(res.data);
            } finally {
                setLoading(false);
            }
        };

        fetchStores();
    }, []);

    const filtered = stores.filter((store) =>
        store.name.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="w-full px-4 sm:px-6 lg:px-8">

            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">
                    Stores
                </h1>

                {/* Search */}
                <input
                    placeholder="Search store..."
                    className="w-full sm:w-80 px-4 py-2 rounded-xl border border-gray-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>

            {/* Table (Desktop) */}
            <div className="hidden md:block bg-white rounded-2xl shadow-sm overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 text-gray-600 text-sm">
                        <tr>
                            <th className="p-4">Name</th>
                            <th className="p-4">Email</th>
                            <th className="p-4">Address</th>
                        </tr>
                    </thead>

                    <tbody>
                        {loading ? (
                            <tr>
                                <td colSpan={3} className="p-6 text-center text-gray-400">
                                    Loading...
                                </td>
                            </tr>
                        ) : filtered.length === 0 ? (
                            <tr>
                                <td colSpan={3} className="p-6 text-center text-gray-400">
                                    No stores found
                                </td>
                            </tr>
                        ) : (
                            filtered.map((s) => (
                                <tr
                                    key={s.id}
                                    className="border-t hover:bg-gray-50 transition"
                                >
                                    <td className="p-4 font-medium">{s.name}</td>
                                    <td className="p-4 text-gray-600">{s.email}</td>
                                    <td className="p-4 text-gray-600">{s.address}</td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {/* Mobile Cards */}
            <div className="md:hidden space-y-3">
                {loading ? (
                    <p className="text-gray-400 text-center">Loading...</p>
                ) : filtered.length === 0 ? (
                    <p className="text-gray-400 text-center">No stores found</p>
                ) : (
                    filtered.map((s) => (
                        <div
                            key={s.id}
                            className="bg-white rounded-xl shadow-sm p-4 border border-gray-100"
                        >
                            <p className="font-semibold text-gray-800">{s.name}</p>
                            <p className="text-sm text-gray-500">{s.email}</p>
                            <p className="text-sm text-gray-500">{s.address}</p>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}