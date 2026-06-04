import { Link, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { showAlert } from "../component/alert";
import { useSidebarDrawer } from "../component/useSidebarDrawer";

export default function UserLayout() {
    const navigate = useNavigate();
    const { logout } = useAuth();
    const { open, openDrawer, closeDrawer } = useSidebarDrawer();

    const handleLogout = async () => {
        showAlert("success", "Logout Successful");
        await logout();
        navigate("/login");
    };

    const NavLinks = () => (
        <>
            <Link
                onClick={closeDrawer}
                to="/user/stores"
                className="px-3 py-2 rounded hover:bg-slate-800"
            >
                Stores
            </Link>

            <Link
                onClick={closeDrawer}
                to="/user/change-password"
                className="px-3 py-2 rounded hover:bg-slate-800"
            >
                Change Password
            </Link>
        </>
    );

    return (
        <div className="min-h-screen bg-gray-100">

            {/* Mobile Topbar */}
            <nav className="md:hidden bg-slate-900 text-white flex justify-between p-4">
                <button onClick={openDrawer}>☰</button>
                <span>Stores</span>
            </nav>

            {/* Drawer Wrapper */}
            <div
                className={`fixed inset-0 z-50 md:hidden transition-opacity duration-200 ${open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
                    }`}
            >
                {/* Backdrop */}
                <div
                    onClick={closeDrawer}
                    className={`absolute inset-0 bg-black/50 transition-opacity duration-200 ${open ? "opacity-100" : "opacity-0"
                        }`}
                />

                {/* Sidebar Drawer */}
                <aside
                    className={`absolute left-0 top-0 h-full w-64 bg-slate-900 text-white p-5 flex flex-col
                    transform transition-transform duration-200 ease-out
                    ${open ? "translate-x-0" : "-translate-x-full"}`}
                >
                    <nav className="flex flex-col gap-3 flex-1">
                        <NavLinks />
                    </nav>

                    <button
                        onClick={handleLogout}
                        className="mt-auto w-full py-2 rounded-lg bg-red-600 hover:bg-red-700 transition text-white font-medium"
                    >
                        Logout
                    </button>
                </aside>
            </div>

            {/* Desktop Sidebar */}
            <aside className="hidden md:flex fixed top-0 left-0 h-full w-64 bg-slate-900 text-white p-5 flex-col">
                <nav className="flex flex-col gap-3 flex-1">
                    <NavLinks />
                </nav>

                <button
                    onClick={handleLogout}
                    className="mt-auto w-full py-2 rounded-lg bg-red-600 hover:bg-red-700 transition text-white font-medium"
                >
                    Logout
                </button>
            </aside>

            {/* Main */}
            <main className="p-6 md:ml-64 pt-16 md:pt-6">
                <Outlet />
            </main>
        </div>
    );
}