import { useState } from "react";
import { useNavigate } from "react-router-dom";

import api from "../../api/axios";
import { showAlert } from "../../component/alert";

export default function Register() {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);

    const [form, setForm] = useState({
        name: "",
        email: "",
        address: "",
        password: "",
    });

    const submit = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            setLoading(true);

            await api.post("/auth/register", form);

            showAlert("success", "Registration Successful");
            navigate("/login");
        } catch {
            showAlert("error", "Registration Failed");
        } finally {
            setLoading(false);
        }
    };

    const inputClass =
        "w-full px-4 py-3 rounded-xl border border-gray-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 transition";

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">

            {/* Card */}
            <div className="w-full max-w-md">

                <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8">

                    {/* Header */}
                    <h1 className="text-2xl font-bold text-center text-gray-800">
                        Create Account
                    </h1>

                    <p className="text-center text-gray-500 text-sm mt-1 mb-6">
                        Register to get started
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

                        {/* Button */}
                        <button
                            disabled={loading}
                            className="w-full bg-green-600 hover:bg-green-700 disabled:opacity-60 text-white font-medium py-3 rounded-xl transition"
                        >
                            {loading ? "Creating account..." : "Register"}
                        </button>

                        {/* Login Link */}
                        <p className="text-center text-gray-500 text-sm mt-4">
                            Already have an account?{" "}
                            <button
                                type="button"
                                className="text-green-600 hover:text-green-800 font-medium"
                                onClick={() => navigate("/login")}
                            >
                                Login
                            </button>
                        </p>
                    </form>
                </div>
            </div>
        </div>
    );
}