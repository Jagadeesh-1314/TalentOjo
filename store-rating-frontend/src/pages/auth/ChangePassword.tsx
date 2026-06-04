import { useState } from "react";
import api from "../../api/axios";
import { showAlert } from "../../component/alert";

export default function ChangePassword() {
    const [password, setPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [showCurrent, setShowCurrent] = useState(false);
    const [showNew, setShowNew] = useState(false);

    const submit = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            setLoading(true);

            await api.put("/auth/change-password", {
                currentPassword: password,
                newPassword: newPassword,
            });

            showAlert("success", "Password Updated");

            setPassword("");
            setNewPassword("");
        } catch {
            showAlert("error", "Failed to update password");
        } finally {
            setLoading(false);
        }
    };

    const inputClass =
        "w-full px-4 py-3 rounded-xl border border-gray-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition";

    return (
        <div className="w-full px-4 sm:px-6 lg:px-8">
            <div className="max-w-lg mx-auto">

                {/* Card */}
                <div className="bg-white rounded-2xl shadow-lg p-5 sm:p-6 md:p-8">

                    {/* Header */}
                    <h1 className="text-xl sm:text-2xl font-bold text-gray-800">
                        Change Password
                    </h1>
                    <p className="text-sm text-gray-500 mt-1 mb-6">
                        Update your account password securely
                    </p>

                    {/* Form */}
                    <form onSubmit={submit} className="space-y-4">

                        {/* Current Password */}
                        <div className="relative">
                            <input
                                type={showCurrent ? "text" : "password"}
                                className={inputClass}
                                placeholder="Current Password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />

                            <button
                                type="button"
                                onClick={() => setShowCurrent(!showCurrent)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-500"
                            >
                                {showCurrent ? "Hide" : "Show"}
                            </button>
                        </div>

                        {/* New Password */}
                        <div className="relative">
                            <input
                                type={showNew ? "text" : "password"}
                                className={inputClass}
                                placeholder="New Password"
                                value={newPassword}
                                onChange={(e) => setNewPassword(e.target.value)}
                            />

                            <button
                                type="button"
                                onClick={() => setShowNew(!showNew)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-500"
                            >
                                {showNew ? "Hide" : "Show"}
                            </button>
                        </div>

                        {/* Button */}
                        <button
                            disabled={loading}
                            className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white font-medium py-3 rounded-xl transition"
                        >
                            {loading ? "Updating..." : "Update Password"}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}