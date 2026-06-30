import { useEffect, useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import WorkerComplaintCard from "../components/WorkerComplaintCard";
import {
    getAssignedComplaints,
    updateComplaintStatus
} from "../services/workerService";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";

function WorkerDashboard() {

    const { user } = useAuth();

    const [complaints, setComplaints] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadComplaints();
    }, []);

    const loadComplaints = async () => {

        try {

            const res = await getAssignedComplaints();

            setComplaints(res.complaints);

        } catch (error) {

            toast.error("Failed to load complaints");

        } finally {

            setLoading(false);

        }

    };

    const handleStatusChange = async (id, status, remarks) => {

    try {

        await updateComplaintStatus(id, status, remarks);

        toast.success("Status updated");

        loadComplaints();

    } catch (error) {

        toast.error("Unable to update status");

    }

};

    const pending = complaints.filter(c => c.status === "PENDING").length;
    const progress = complaints.filter(c => c.status === "IN_PROGRESS").length;
    const completed = complaints.filter(c => c.status === "COMPLETED").length;

    return (

        <DashboardLayout>

            <div className="flex justify-between items-center mb-8">

                <div>

                    <h1 className="text-3xl md:text-4xl font-bold">
                        Worker Dashboard
                    </h1>

                    <p className="text-gray-500 mt-2">
                        Welcome back, {user?.name}
                    </p>

                </div>

            </div>

            {/* Stats */}

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-10">

                <div className="bg-white rounded-2xl shadow-lg p-6">
                    <p className="text-gray-500">Assigned</p>
                    <h2 className="text-4xl font-bold mt-3">
                        {complaints.length}
                    </h2>
                </div>

                <div className="bg-yellow-50 rounded-2xl shadow-lg p-6">
                    <p className="text-yellow-700">Pending</p>
                    <h2 className="text-4xl font-bold mt-3">
                        {pending}
                    </h2>
                </div>

                <div className="bg-blue-50 rounded-2xl shadow-lg p-6">
                    <p className="text-blue-700">In Progress</p>
                    <h2 className="text-4xl font-bold mt-3">
                        {progress}
                    </h2>
                </div>

                <div className="bg-green-50 rounded-2xl shadow-lg p-6">
                    <p className="text-green-700">Completed</p>
                    <h2 className="text-4xl font-bold mt-3">
                        {completed}
                    </h2>
                </div>

            </div>

            {/* Complaints */}

            {loading ? (

                <div className="text-center text-xl">
                    Loading...
                </div>

            ) : complaints.length === 0 ? (

                <div className="bg-white rounded-2xl shadow-lg p-12 text-center">

                    <h2 className="text-2xl font-bold">
                        🎉 No Assigned Complaints
                    </h2>

                    <p className="text-gray-500 mt-2">
                        You're all caught up!
                    </p>

                </div>

            ) : (

                <div className="grid gap-6">

                    {complaints.map((complaint) => (

                        <WorkerComplaintCard
                            key={complaint.id}
                            complaint={complaint}
                            onStatusChange={handleStatusChange}
                        />

                    ))}

                </div>

            )}

        </DashboardLayout>

    );

}

export default WorkerDashboard;