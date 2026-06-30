import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

function DashboardLayout({ children }) {

    const [isSidebarOpen, setSidebarOpen] = useState(false);

    return (

        <div className="flex min-h-screen bg-slate-100">

            <Sidebar
                isOpen={isSidebarOpen}
                closeSidebar={() => setSidebarOpen(false)}
            />

            <div className="flex-1 w-full">

                <Navbar
                    onMenuClick={() => setSidebarOpen(true)}
                />

                <main className="p-4 md:p-8">

                    {children}

                </main>

            </div>

        </div>

    );

}

export default DashboardLayout;