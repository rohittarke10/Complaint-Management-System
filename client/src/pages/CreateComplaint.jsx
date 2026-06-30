import { useState } from "react";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "../layouts/DashboardLayout";
import { createComplaint } from "../services/complaintService";
import toast from "react-hot-toast";

function CreateComplaint() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        title: "",
        description: "",
        category: "PLUMBING",
        priority: "MEDIUM",
        location: ""
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            await createComplaint(formData);

            toast.success("Complaint Created Successfully");

            navigate("/complaints");

        } catch (error) {

            toast.error(
                error.response?.data?.message ||
                "Failed to create complaint"
            );

        }

    };

    return (

        <DashboardLayout>

            <div className="max-w-4xl mx-auto">

                <h1 className="text-3xl md:text-4xl font-bold text-slate-800 mb-2">
                    Create Complaint
                </h1>

                <p className="text-gray-500 mb-8">
                    Fill in the details below to register a new complaint.
                </p>

                <div className="bg-white rounded-2xl shadow-xl p-5 md:p-8">

                    <form
                        onSubmit={handleSubmit}
                        className="space-y-6"
                    >

                        {/* Title */}

                        <div>

                            <label className="block font-medium mb-2">
                                Complaint Title
                            </label>

                            <input
                                type="text"
                                name="title"
                                value={formData.title}
                                onChange={handleChange}
                                placeholder="Enter complaint title"
                                className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-indigo-500 outline-none"
                                required
                            />

                        </div>

                        {/* Description */}

                        <div>

                            <label className="block font-medium mb-2">
                                Description
                            </label>

                            <textarea
                                rows="5"
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                placeholder="Describe the complaint..."
                                className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-indigo-500 outline-none resize-none"
                                required
                            />

                        </div>

                        {/* Category & Priority */}

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                            <div>

                                <label className="block font-medium mb-2">
                                    Category
                                </label>

                                <select
                                    name="category"
                                    value={formData.category}
                                    onChange={handleChange}
                                    className="w-full border border-gray-300 rounded-lg p-3"
                                >
                                    <option value="PLUMBING">Plumbing</option>
                                    <option value="ELECTRICAL">Electrical</option>
                                    <option value="CLEANING">Cleaning</option>
                                    <option value="INTERNET">Internet</option>
                                    <option value="OTHER">Other</option>
                                </select>

                            </div>

                            <div>

                                <label className="block font-medium mb-2">
                                    Priority
                                </label>

                                <select
                                    name="priority"
                                    value={formData.priority}
                                    onChange={handleChange}
                                    className="w-full border border-gray-300 rounded-lg p-3"
                                >
                                    <option value="LOW">Low</option>
                                    <option value="MEDIUM">Medium</option>
                                    <option value="HIGH">High</option>
                                </select>

                            </div>

                        </div>

                        {/* Location */}

                        <div>

                            <label className="block font-medium mb-2">
                                Location
                            </label>

                            <input
                                type="text"
                                name="location"
                                value={formData.location}
                                onChange={handleChange}
                                placeholder="Enter complaint location"
                                className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-indigo-500 outline-none"
                                required
                            />

                        </div>

                        {/* Buttons */}

                        <div className="flex flex-col-reverse md:flex-row justify-end gap-4">

                            <button
                                type="button"
                                onClick={() => navigate("/complaints")}
                                className="w-full md:w-auto px-6 py-3 rounded-lg border border-gray-300 hover:bg-gray-100 transition"
                            >
                                Cancel
                            </button>

                            <button
                                type="submit"
                                className="w-full md:w-auto px-8 py-3 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition"
                            >
                                Create Complaint
                            </button>

                        </div>

                    </form>

                </div>

            </div>

        </DashboardLayout>

    );

}

export default CreateComplaint;