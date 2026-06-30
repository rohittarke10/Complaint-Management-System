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

            <div
                className={`fixed lg:static top-0 left-0 h-screen w-64 bg-slate-900 text-white flex flex-col z-50 transform transition-transform duration-300

                ${isOpen ? "translate-x-0" : "-translate-x-full"}

                lg:translate-x-0`}
            >

                <div className="flex justify-between items-center p-6 border-b border-slate-700">

                    <h2 className="text-2xl font-bold">
                        CMS
                    </h2>

                    <button
                        className="lg:hidden"
                        onClick={closeSidebar}
                    >
                        <X size={24}/>
                    </button>

                </div>

                <nav className="flex-1 p-5">

                    <ul className="space-y-3">

                        {user?.role === "ADMIN" ? (

                            <>

                                <li>

                                    <Link
                                        to="/dashboard"
                                        onClick={closeSidebar}
                                        className="block p-3 rounded-lg hover:bg-slate-700"
                                    >
                                        📊 Dashboard
                                    </Link>

                                </li>

                                <li>

                                    <Link
                                        to="/complaints"
                                        onClick={closeSidebar}
                                        className="block p-3 rounded-lg hover:bg-slate-700"
                                    >
                                        📋 Complaints
                                    </Link>

                                </li>

                                <li>

                                    <Link
                                        to="/create-complaint"
                                        onClick={closeSidebar}
                                        className="block p-3 rounded-lg hover:bg-slate-700"
                                    >
                                        ➕ Create Complaint
                                    </Link>

                                </li>

                            </>

                        ) : (

                            <>

                                <li>

                                    <Link
                                        to="/worker-dashboard"
                                        onClick={closeSidebar}
                                        className="block p-3 rounded-lg hover:bg-slate-700"
                                    >
                                        🛠 Worker Dashboard
                                    </Link>

                                </li>

                            </>

                        )}

                    </ul>

                </nav>

                <button
                    onClick={handleLogout}
                    className="m-5 bg-red-500 rounded-lg p-3 hover:bg-red-600"
                >
                    Logout
                </button>

            </div>

        </>

    );

}

export default Sidebar;