import { useEffect, useState } from "react";
import { getWorkers, assignComplaint } from "../services/complaintService";
import toast from "react-hot-toast";

function AssignWorkerModal({
    isOpen,
    onClose,
    complaint,
    onAssigned
}) {

    const [workers, setWorkers] = useState([]);
    const [workerId, setWorkerId] = useState("");

    useEffect(() => {

        if (isOpen) {
            loadWorkers();
        }

    }, [isOpen]);

    const loadWorkers = async () => {

        try {

            const res = await getWorkers();

            setWorkers(res.workers);

        } catch {

            toast.error("Failed to load workers");

        }

    };

    const handleAssign = async () => {

        if (!workerId) {
            return toast.error("Select a worker");
        }

        try {

            await assignComplaint(complaint.id, Number(workerId));

            toast.success("Complaint Assigned Successfully");

            onAssigned();

            onClose();

        } catch (error) {

    console.log(error.response);

    toast.error("Assignment Failed");

}

    };

    if (!isOpen) return null;

    return (

        <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">

            <div className="bg-white rounded-2xl p-5 md:p-8 w-[95%] md:w-[450px]shadow-2xl">

                <h2 className="text-2xl font-bold mb-6">
                    Assign Worker
                </h2>

                <p className="mb-4 text-gray-600">
                    {complaint.title}
                </p>

                <select
    value={workerId}
    onChange={(e) => setWorkerId(e.target.value)}
    className="w-full border rounded-xl p-4"
>

    <option value="" disabled hidden>
        Select Worker
    </option>

    {workers.map((worker) => (
        <option
            key={worker.id}
            value={worker.id}
        >
            {worker.name}
        </option>
    ))}

</select>

                <div className="flex justify-end gap-3">

                    <button
                        onClick={onClose}
                        className="px-5 py-2 border rounded-lg"
                    >
                        Cancel
                    </button>

                    <button
                        onClick={handleAssign}
                        className="px-5 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
                    >
                        Assign
                    </button>

                </div>

            </div>

        </div>

    );

}

export default AssignWorkerModal;