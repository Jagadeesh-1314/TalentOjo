import { useEffect, useState } from "react";
import api from "../../api/axios";

export default function Users() {
    const [users, setUsers] = useState<any[]>([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const res = await api.get("/admin/users");
                setUsers(res.data);
            } finally {
                setLoading(false);
            }
        };

        fetchUsers();
    }, []);

    const filtered = users.filter((user) =>
        user.name.toLowerCase().includes(search.toLowerCase())
    );

    const roleColor = (role: string) => {
        switch (role) {
            case "ADMIN":
                return "bg-red-100 text-red-600";
            case "OWNER":
                return "bg-indigo-100 text-indigo-600";
            default:
                return "bg-green-100 text-green-600";
        }
    };

    return (
        <div className="w-full px-4 sm:px-6 lg:px-8">

            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">
                    Users
                </h1>

                <input
                    placeholder="Search user..."
                    className="w-full sm:w-80 px-4 py-2 rounded-xl border border-gray-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>

            {/* Desktop Table */}
            <div className="hidden md:block bg-white rounded-2xl shadow-sm overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 text-gray-600 text-sm">
                        <tr>
                            <th className="p-4">Name</th>
                            <th className="p-4">Email</th>
                            <th className="p-4">Role</th>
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
                                    No users found
                                </td>
                            </tr>
                        ) : (
                            filtered.map((u) => (
                                <tr
                                    key={u.id}
                                    className="border-t hover:bg-gray-50 transition"
                                >
                                    <td className="p-4 font-medium">{u.name}</td>
                                    <td className="p-4 text-gray-600">{u.email}</td>
                                    <td className="p-4">
                                        <span
                                            className={`px-3 py-1 rounded-full text-xs font-medium ${roleColor(
                                                u.role
                                            )}`}
                                        >
                                            {u.role}
                                        </span>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {/* Mobile Cards */}
            <div className="md:hidden space-y-3">
                {loading ? (
                    <p className="text-center text-gray-400">Loading...</p>
                ) : filtered.length === 0 ? (
                    <p className="text-center text-gray-400">No users found</p>
                ) : (
                    filtered.map((u) => (
                        <div
                            key={u.id}
                            className="bg-white rounded-xl shadow-sm p-4 border border-gray-100"
                        >
                            <p className="font-semibold text-gray-800">{u.name}</p>
                            <p className="text-sm text-gray-500">{u.email}</p>

                            <span
                                className={`inline-block mt-2 px-3 py-1 rounded-full text-xs font-medium ${roleColor(
                                    u.role
                                )}`}
                            >
                                {u.role}
                            </span>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}