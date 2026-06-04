import { useEffect, useState } from "react";
import api from "../../api/axios";
import { showAlert } from "../../component/alert";

export default function AddStore() {
    const [owners, setOwners] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);

    const [form, setForm] = useState({
        name: "",
        email: "",
        address: "",
        ownerId: "",
    });

    useEffect(() => {
        const loadOwners = async () => {
            try {
                const res = await api.get("/admin/users");
                setOwners(res.data.filter((u: any) => u.role === "OWNER"));
            } catch {
                showAlert("error", "Failed to load owners");
            }
        };

        loadOwners();
    }, []);

    const submit = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            setLoading(true);

            await api.post("/admin/stores", {
                ...form,
                ownerId: Number(form.ownerId),
            });

            showAlert("success", "Store Created");

            setForm({
                name: "",
                email: "",
                address: "",
                ownerId: "",
            });
        } catch {
            showAlert("error", "Failed to create store");
        } finally {
            setLoading(false);
        }
    };

    const inputClass =
        "w-full px-4 py-3 rounded-xl border border-gray-200 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition";

    return (
        <div className="w-full px-4 sm:px-6 lg:px-8">
            
            {/* Center wrapper */}
            <div className="max-w-2xl mx-auto">
                
                {/* Card */}
                <div className="bg-white rounded-2xl shadow-lg p-5 sm:p-6 md:p-8 mt-10">
                    
                    {/* Header */}
                    <h1 className="text-xl sm:text-2xl font-bold text-gray-800 text-center">
                        Add New Store
                    </h1>
                    <p className="text-sm sm:text-base text-gray-500 mt-1 mb-6 text-center">
                        Create a store and assign an owner
                    </p>

                    {/* Form */}
                    <form onSubmit={submit} className="space-y-4">

                        {/* Name */}
                        <input
                            className={inputClass}
                            placeholder="Store Name"
                            value={form.name}
                            onChange={(e) =>
                                setForm({ ...form, name: e.target.value })
                            }
                        />

                        {/* Email */}
                        <input
                            className={inputClass}
                            placeholder="Store Email"
                            value={form.email}
                            onChange={(e) =>
                                setForm({ ...form, email: e.target.value })
                            }
                        />

                        {/* Address */}
                        <textarea
                            className={`${inputClass} min-h-25 resize-none`}
                            placeholder="Store Address"
                            value={form.address}
                            onChange={(e) =>
                                setForm({ ...form, address: e.target.value })
                            }
                        />

                        {/* Owner */}
                        <select
                            className={inputClass}
                            value={form.ownerId}
                            onChange={(e) =>
                                setForm({ ...form, ownerId: e.target.value })
                            }
                        >
                            <option value="">Select Owner</option>
                            {owners.map((owner) => (
                                <option key={owner.id} value={owner.id}>
                                    {owner.name}
                                </option>
                            ))}
                        </select>

                        {/* Button */}
                        <button
                            disabled={loading}
                            className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white font-medium py-3 rounded-xl transition"
                        >
                            {loading ? "Creating..." : "Create Store"}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}