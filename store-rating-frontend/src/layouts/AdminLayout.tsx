import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { showAlert } from "../component/alert";
import { useSidebarDrawer } from "../component/useSidebarDrawer";

export default function AdminLayout() {
    const { logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const {
        open: sidebarOpen,
        openDrawer,
        closeDrawer,
    } = useSidebarDrawer();

    const handleLogout = async () => {
        showAlert("success", "Logout Successful");
        await logout();
        navigate("/login");
    };

    const isActive = (path: string) => location.pathname === path;

    const linkClass = (path: string) =>
        `px-4 py-2 rounded-lg transition-all duration-200 ${
            isActive(path)
                ? "bg-indigo-600 text-white shadow-md"
                : "text-gray-300 hover:bg-slate-800 hover:text-white"
        }`;

    const NavLinks = () => (
        <>
            <Link className={linkClass("/admin")} to="/admin" onClick={closeDrawer}>
                Dashboard
            </Link>

            <Link className={linkClass("/admin/users")} to="/admin/users" onClick={closeDrawer}>
                Users
            </Link>

            <Link className={linkClass("/admin/stores")} to="/admin/stores" onClick={closeDrawer}>
                Stores
            </Link>

            <Link className={linkClass("/admin/add-user")} to="/admin/add-user" onClick={closeDrawer}>
                Add User
            </Link>

            <Link className={linkClass("/admin/add-store")} to="/admin/add-store" onClick={closeDrawer}>
                Add Store
            </Link>
        </>
    );

    return (
        <div className="flex min-h-screen bg-gray-100">

            {/* Mobile Top Bar */}
            <div className="md:hidden fixed top-0 left-0 right-0 bg-slate-900 text-white flex items-center justify-between px-4 py-3 z-50">
                <h1 className="font-bold">Store Rating</h1>

                <button onClick={openDrawer} className="text-2xl">
                    ☰
                </button>
            </div>

            {/* Desktop Sidebar */}
            <aside className="hidden md:flex w-72 bg-slate-900 text-white p-6 flex-col">
                <h1 className="text-2xl font-bold mb-10 tracking-wide">
                    Store Rating
                </h1>

                <nav className="flex flex-col gap-2 flex-1">
                    <NavLinks />
                </nav>

                <button
                    onClick={handleLogout}
                    className="mt-6 w-full py-2 rounded-lg bg-red-600 hover:bg-red-700 transition text-white font-medium"
                >
                    Logout
                </button>
            </aside>

            {/* Mobile Drawer Wrapper */}
            <div
                className={`fixed inset-0 z-50 md:hidden transition-opacity duration-200 ${
                    sidebarOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
                }`}
            >
                {/* Backdrop */}
                <div
                    onClick={closeDrawer}
                    className={`absolute inset-0 bg-black/50 transition-opacity duration-200 ${
                        sidebarOpen ? "opacity-100" : "opacity-0"
                    }`}
                />

                {/* Drawer */}
                <div
                    className={`absolute left-0 top-0 h-full w-72 bg-slate-900 text-white p-6 flex flex-col
                    transform transition-transform duration-200 ease-out
                    ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}
                >
                    <h1 className="text-2xl font-bold mb-10 tracking-wide">
                        Store Rating
                    </h1>

                    <nav className="flex flex-col gap-2 flex-1">
                        <NavLinks />
                    </nav>

                    <button
                        onClick={handleLogout}
                        className="mt-6 w-full py-2 rounded-lg bg-red-600 hover:bg-red-700 transition text-white font-medium"
                    >
                        Logout
                    </button>
                </div>
            </div>

            {/* Main Content */}
            <main className="flex-1 p-8 md:ml-0 mt-14 md:mt-0">
                <div className="bg-white rounded-xl shadow-sm min-h-full p-6">
                    <Outlet />
                </div>
            </main>
        </div>
    );
}