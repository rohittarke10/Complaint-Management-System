import { useState } from "react";

function WorkerComplaintCard({ complaint, onStatusChange }) {

    const [remarks, setRemarks] = useState(complaint.remarks || "");

    return (

        <div className="bg-white rounded-2xl shadow-lg p-4 md:p-6 hover:shadow-xl transition">

            <div className="flex flex-col md:flex-row md:justify-between gap-4">

                <div>

                    <h2 className="text-xl font-bold">
                        {complaint.title}
                    </h2>

                    <p className="text-gray-500 mt-2">
                        {complaint.location}
                    </p>

                </div>

                <div className="flex gap-2 flex-wrap">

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

                </div>

            </div>

            <p className="mt-5 text-gray-700">
                {complaint.description}
            </p>

            <div className="mt-6">

                <label className="block font-semibold mb-2">
                    Worker Remarks
                </label>

                <textarea
className="w-full border rounded-lg p-3 resize-none text-sm md:text-base"
                    rows="4"
                    value={remarks}
                    onChange={(e) => setRemarks(e.target.value)}
                    placeholder="Add work done, observations, issues..."
                    disabled={complaint.status === "COMPLETED"}
                    className="w-full border rounded-lg p-3 resize-none"
                />

            </div>

            <div className="mt-6">

                {complaint.status === "PENDING" && (

                    <button
                        onClick={() =>
                            onStatusChange(
                                complaint.id,
                                "IN_PROGRESS",
                                remarks
                            )
                        }
                        className="bg-blue-600 hover:bg-blue-700 text-white w-full md:w-auto px-6 py-3 rounded-lg"
                    >
                        Start Work
                    </button>

                )}

                {complaint.status === "IN_PROGRESS" && (

                    <button
                        onClick={() =>
                            onStatusChange(
                                complaint.id,
                                "COMPLETED",
                                remarks
                            )
                        }
                        className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg"
                    >
                        Complete Work
                    </button>

                )}

                {complaint.status === "COMPLETED" && (

                    <div>

                        <span className="text-green-600 font-bold">
                            ✓ Completed
                        </span>

                        {complaint.remarks && (

                            <div className="mt-4 bg-green-50 border border-green-200 rounded-lg p-4">

                                <p className="font-semibold text-green-700">
                                    Final Remarks
                                </p>

                                <p className="mt-2 text-gray-700">
                                    {complaint.remarks}
                                </p>

                            </div>

                        )}

                    </div>

                )}

            </div>

        </div>

    );

}

export default WorkerComplaintCard;