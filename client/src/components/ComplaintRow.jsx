import { Trash2 } from "lucide-react";

function ComplaintRow({ complaint, onAssign, onDelete }) {

    const handleDelete = () => {

        const confirmDelete = window.confirm(
            `Are you sure you want to delete "${complaint.title}"?`
        );

        if (confirmDelete) {
            onDelete(complaint.id);
        }

    };

    return (

        <tr className="border-b hover:bg-slate-50 transition">

            <td className="p-4 font-semibold whitespace-nowrap">
                {complaint.title}
            </td>

            <td className="whitespace-nowrap">
                {complaint.category}
            </td>

            <td className="whitespace-nowrap">

                <span
                    className={`px-3 py-1 rounded-full text-white ${
                        complaint.priority === "HIGH"
                            ? "bg-red-500"
                            : complaint.priority === "MEDIUM"
                            ? "bg-yellow-500"
                            : "bg-green-500"
                    }`}
                >
                    {complaint.priority}
                </span>

            </td>

            <td className="whitespace-nowrap">

                <span
                    className={`px-3 py-1 rounded-full text-white ${
                        complaint.status === "PENDING"
                            ? "bg-yellow-500"
                            : complaint.status === "IN_PROGRESS"
                            ? "bg-blue-500"
                            : "bg-green-500"
                    }`}
                >
                    {complaint.status}
                </span>

            </td>

            <td className="whitespace-nowrap">

                {complaint.assignedTo
                    ? complaint.assignedTo.name
                    : "Not Assigned"}

            </td>

            <td className="max-w-xs">

                {complaint.remarks ? (

                    <p className="text-sm text-gray-700 line-clamp-2">
                        {complaint.remarks}
                    </p>

                ) : (

                    <span className="text-gray-400 italic">
                        No Remarks
                    </span>

                )}

            </td>

            <td>

                <div className="flex flex-wrap items-center gap-2">

                    {!complaint.assignedTo && (

                        <button
                            onClick={() => onAssign(complaint)}
                            className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg transition"
                        >
                            Assign
                        </button>

                    )}

                    <button
                        onClick={handleDelete}
                        className="bg-red-600 hover:bg-red-700 text-white p-2 rounded-lg transition"
                    >
                        <Trash2 size={18} />
                    </button>

                </div>

            </td>

        </tr>

    );

}

export default ComplaintRow;