import { useEffect, useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import ComplaintTable from "../components/ComplaintTable";
import AssignWorkerModal from "../components/AssignWorkerModal";
import {
    getComplaints,
    deleteComplaint
} from "../services/complaintService";
import toast from "react-hot-toast";

function Complaints() {

    const [complaints, setComplaints] = useState([]);
    const [selectedComplaint, setSelectedComplaint] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    useEffect(() => {
        loadComplaints();
    }, []);

    const loadComplaints = async () => {

        try {

            const res = await getComplaints();

            setComplaints(res.complaints);

        } catch (error) {

            console.error(error);

            toast.error("Failed to load complaints");

        }

    };

    const handleAssign = (complaint) => {

        setSelectedComplaint(complaint);
        setIsModalOpen(true);

    };

    const handleDelete = async (id) => {

        try {

            await deleteComplaint(id);

            toast.success("Complaint deleted successfully");

            loadComplaints();

        } catch (error) {

            console.error(error);

            toast.error(
                error.response?.data?.message || "Failed to delete complaint"
            );

        }

    };

    return (

        <DashboardLayout>

            <div className="flex justify-between items-center mb-8">

                <h1 className="text-2xl md:text-3xl font-bold">
                    Complaints
                </h1>

            </div>

            <ComplaintTable
                complaints={complaints}
                onAssign={handleAssign}
                onDelete={handleDelete}
            />

            <AssignWorkerModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                complaint={selectedComplaint}
                onAssigned={loadComplaints}
            />

        </DashboardLayout>

    );

}

export default Complaints;