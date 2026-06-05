import { useState } from "react";
import api from "../../api/axios";
import { showAlert } from "../../component/alert";

export default function AddUser() {
    const [loading, setLoading] = useState(false);

    const [form, setForm] = useState({
        name: "",
        email: "",
        address: "",
        password: "",
        role: "USER",
    });

    const submit = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            setLoading(true);

            await api.post("/admin/create-user", form);

            showAlert("success", "User Created");

            setForm({
                name: "",
                email: "",
                address: "",
                password: "",
                role: "USER",
            });
        } catch (err: any) {
            showAlert(
                "error",
                "Error",
                err.response?.data?.message || "Failed to create user"
            );
        } finally {
            setLoading(false);
        }
    };

    const inputClass =
        "w-full px-4 py-3 rounded-xl border border-gray-200 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition";

    return (
        <div className="w-full px-4 sm:px-6 lg:px-8">
            <div className="max-w-xl mx-auto">

                {/* Card */}
                <div className="bg-white rounded-2xl shadow-lg p-5 sm:p-6 md:p-8 text-center mt-4">

                    {/* Header */}
                    <h1 className="text-xl sm:text-2xl font-bold text-gray-800">
                        Add New User
                    </h1>
                    <p className="text-sm text-gray-500 mt-1 mb-6">
                        Create system users with roles
                    </p>

                    {/* Form */}
                    <form onSubmit={submit} className="space-y-4">

                        {/* Name */}
                        <input
                            className={inputClass}
                            placeholder="Full Name"
                            value={form.name}
                            onChange={(e) =>
                                setForm({ ...form, name: e.target.value })
                            }
                        />

                        {/* Email */}
                        <input
                            className={inputClass}
                            placeholder="Email Address"
                            value={form.email}
                            onChange={(e) =>
                                setForm({ ...form, email: e.target.value })
                            }
                        />

                        {/* Address */}
                        <textarea
                            className={`${inputClass} min-h-22.5 resize-none`}
                            placeholder="Address"
                            value={form.address}
                            onChange={(e) =>
                                setForm({ ...form, address: e.target.value })
                            }
                        />

                        {/* Password */}
                        <input
                            type="password"
                            className={inputClass}
                            placeholder="Password"
                            value={form.password}
                            onChange={(e) =>
                                setForm({ ...form, password: e.target.value })
                            }
                        />

                        {/* Role */}
                        <select
                            className={inputClass}
                            value={form.role}
                            onChange={(e) =>
                                setForm({ ...form, role: e.target.value })
                            }
                        >
                            <option value="USER">User</option>
                            <option value="OWNER">Owner</option>
                            <option value="ADMIN">Admin</option>
                        </select>

                        {/* Button */}
                        <button
                            disabled={loading}
                            className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white font-medium py-3 rounded-xl transition"
                        >
                            {loading ? "Creating..." : "Create User"}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}