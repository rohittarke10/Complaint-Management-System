import { Link, useNavigate } from "react-router-dom";
import { X } from "lucide-react";
import { useAuth } from "../context/AuthContext";

function Sidebar({ isOpen, closeSidebar }) {

    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (

        <>

            {/* Overlay */}

            {isOpen && (

                <div
                    className="fixed inset-0 bg-black/40 z-40 lg:hidden"
                    onClick={closeSidebar}
                />

            )}

            {/* Sidebar */}

            <aside
                className={`
                    fixed inset-y-0 left-0 w-64
                    bg-slate-900 text-white
                    flex flex-col
                    z-50
                    transform transition-transform duration-300
                    ${isOpen ? "translate-x-0" : "-translate-x-full"}
                    lg:translate-x-0
                `}
            >

                {/* Logo */}

                <div className="flex justify-between items-center p-6 border-b border-slate-700">

                    <h2 className="text-2xl font-bold">
                        CMS
                    </h2>

                    <button
                        className="lg:hidden"
                        onClick={closeSidebar}
                    >
                        <X size={24} />
                    </button>

                </div>

                {/* Navigation */}

                <nav className="flex-1 overflow-y-auto p-5">

                    <ul className="space-y-3">

                        {user?.role === "ADMIN" ? (

                            <>

                                <li>
                                    <Link
                                        to="/dashboard"
                                        onClick={closeSidebar}
                                        className="block p-3 rounded-lg hover:bg-slate-700 transition"
                                    >
                                        📊 Dashboard
                                    </Link>
                                </li>

                                <li>
                                    <Link
                                        to="/complaints"
                                        onClick={closeSidebar}
                                        className="block p-3 rounded-lg hover:bg-slate-700 transition"
                                    >
                                        📋 Complaints
                                    </Link>
                                </li>

                                <li>
                                    <Link
                                        to="/create-complaint"
                                        onClick={closeSidebar}
                                        className="block p-3 rounded-lg hover:bg-slate-700 transition"
                                    >
                                        ➕ Create Complaint
                                    </Link>
                                </li>

                            </>

                        ) : (

                            <li>
                                <Link
                                    to="/worker-dashboard"
                                    onClick={closeSidebar}
                                    className="block p-3 rounded-lg hover:bg-slate-700 transition"
                                >
                                    🛠 Worker Dashboard
                                </Link>
                            </li>

                        )}

                    </ul>

                </nav>

                {/* Logout */}

                <div className="p-5 border-t border-slate-700">

                    <button
                        onClick={handleLogout}
                        className="w-full bg-red-500 hover:bg-red-600 rounded-lg py-3 transition"
                    >
                        Logout
                    </button>

                </div>

            </aside>

        </>

    );

}

export default Sidebar;