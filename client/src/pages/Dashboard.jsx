import { useEffect, useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import { getDashboardStats } from "../services/dashboardService";
import toast from "react-hot-toast";

function Dashboard() {

    const [stats, setStats] = useState({
        total: 0,
        pending: 0,
        inProgress: 0,
        completed: 0
    });

    const [recentComplaints, setRecentComplaints] = useState([]);

    useEffect(() => {
        loadDashboard();
    }, []);

    const loadDashboard = async () => {

        try {

            const res = await getDashboardStats();

            setStats(res.data.stats);
            setRecentComplaints(res.data.recentComplaints);

        } catch (error) {

            toast.error("Failed to load dashboard");

        }

    };

    return (

        <DashboardLayout>

            <h1 className="text-3xl md:text-4xl font-bold mb-8">
                Dashboard
            </h1>

            {/* Cards */}

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-10">

                <div className="bg-gradient-to-r from-blue-500 to-blue-700 text-white rounded-2xl p-6 shadow-lg">
                    <p>Total Complaints</p>
                    <h2 className="text-4xl font-bold mt-3">
                        {stats.total}
                    </h2>
                </div>

                <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white rounded-2xl p-6 shadow-lg">
                    <p>Pending</p>
                    <h2 className="text-4xl font-bold mt-3">
                        {stats.pending}
                    </h2>
                </div>

                <div className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-2xl p-6 shadow-lg">
                    <p>In Progress</p>
                    <h2 className="text-4xl font-bold mt-3">
                        {stats.inProgress}
                    </h2>
                </div>

                <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-2xl p-6 shadow-lg">
                    <p>Completed</p>
                    <h2 className="text-4xl font-bold mt-3">
                        {stats.completed}
                    </h2>
                </div>

            </div>

            {/* Recent Complaints */}

           <div className="bg-white rounded-2xl shadow-lg p-4 md:p-8 overflow-x-auto">

                <h2 className="text-2xl font-bold mb-6">
                    Recent Complaints
                </h2>

                <table className="min-w-[700px] w-full">

                    <thead>

                        <tr className="border-b">

                            <th className="text-left py-3">Title</th>
                            <th>Status</th>
                            <th>Priority</th>
                            <th>Worker</th>

                        </tr>

                    </thead>

                    <tbody>

                        {recentComplaints.map((complaint) => (

                            <tr
                                key={complaint.id}
                                className="border-b hover:bg-slate-50"
                            >

                                <td className="py-4">
                                    {complaint.title}
                                </td>

                                <td>
                                    {complaint.status}
                                </td>

                                <td>
                                    {complaint.priority}
                                </td>

                                <td>
                                    {complaint.assignedTo
                                        ? complaint.assignedTo.name
                                        : "Not Assigned"}
                                </td>

                            </tr>

                        ))}

                    </tbody>

                </table>

            </div>

        </DashboardLayout>

    );

}

export default Dashboard;