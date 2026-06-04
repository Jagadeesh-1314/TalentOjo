import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { showAlert } from "../component/alert";
import { useSidebarDrawer } from "../component/useSidebarDrawer";

export default function OwnerLayout() {
    const { logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const { open, openDrawer, closeDrawer } = useSidebarDrawer();

    const handleLogout = async () => {
        showAlert("success", "Logout Successful");
        await logout();
        navigate("/login");
    };

    const isActive = (path: string) => location.pathname === path;

    const linkClass = (path: string) =>
        `block px-4 py-2 rounded-lg transition ${isActive(path)
            ? "bg-indigo-600 text-white"
            : "text-gray-300 hover:bg-slate-800"
        }`;

    const NavLinks = () => (
        <>
            <Link onClick={closeDrawer} className={linkClass("/owner")} to="/owner">
                Dashboard
            </Link>

            <Link
                onClick={closeDrawer}
                className={linkClass("/owner/change-password")}
                to="/owner/change-password"
            >
                Change Password
            </Link>
        </>
    );

    return (
        <div className="flex min-h-screen bg-gray-100">

            {/* Mobile Topbar */}
            <div className="md:hidden fixed top-0 left-0 right-0 bg-slate-900 text-white flex justify-between p-4 z-50">
                <button onClick={openDrawer}>☰</button>
                <span className="font-bold">Owner</span>
            </div>

            {/* Mobile Drawer Wrapper */}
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
                    className={`absolute left-0 top-0 h-full w-72 bg-slate-900 text-white p-6 flex flex-col
                                transform transition-transform duration-200 ease-out
                                ${open ? "translate-x-0" : "-translate-x-full"}`}
                >
                    <h1 className="text-2xl font-bold mb-8">
                        Owner Panel
                    </h1>

                    <nav className="flex flex-col gap-2 flex-1">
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
            <aside className="hidden md:flex w-72 bg-slate-900 text-white p-6 flex-col">
                <h1 className="text-2xl font-bold mb-8">
                    Owner Panel
                </h1>

                <nav className="flex flex-col gap-2 flex-1">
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
            <main className="flex-1 p-6 md:ml-4 mt-16 md:mt-0">
                <Outlet />
            </main>
        </div>
    );
}