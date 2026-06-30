import { Menu } from "lucide-react";
import { useAuth } from "../context/AuthContext";

function Navbar({ onMenuClick }) {

    const { user } = useAuth();

    return (

        <div className="bg-white shadow flex items-center justify-between px-4 md:px-8 py-4">

            <div className="flex items-center gap-4">

                <button
                    onClick={onMenuClick}
                    className="lg:hidden"
                >
                    <Menu size={28} />
                </button>

                <h1 className="text-lg md:text-2xl font-bold">
                    Complaint Management System
                </h1>

            </div>

            <div className="text-right">

                <h3 className="font-semibold text-sm md:text-base">
                    {user?.name}
                </h3>

                <p className="text-gray-500 text-xs md:text-sm">
                    {user?.role}
                </p>

            </div>

        </div>

    );

}

export default Navbar;