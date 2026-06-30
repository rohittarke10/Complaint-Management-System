import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../services/authService";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";

function Login() {

    const navigate = useNavigate();
    const { login } = useAuth();

    const [selectedRole, setSelectedRole] = useState("ADMIN");

    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
        email: "rohit@test.com",
        password: ""
    });

    const handleRoleChange = (role) => {

        setSelectedRole(role);

        if (role === "ADMIN") {

            setFormData({
                email: "rohit@test.com",
                password: ""
            });

        } else {

            setFormData({
                email: "rahul@test.com",
                password: ""
            });

        }

    };

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        setLoading(true);

        try {

            const response = await loginUser(formData);

            login(response.data.user, response.data.token);

            toast.success("Login Successful");

            if (response.data.user.role === "ADMIN") {

                navigate("/dashboard");

            } else {

                navigate("/worker-dashboard");

            }

        } catch (error) {

            toast.error(error.response?.data?.message || "Login Failed");

        } finally {

            setLoading(false);

        }

    };

    return (

        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 flex justify-center items-center">

            <div className="w-full max-w-md">

                {/* Role Selector */}

                <div className="bg-white rounded-2xl shadow-xl p-2 flex mb-6">

                    <button
                        type="button"
                        onClick={() => handleRoleChange("ADMIN")}
                        className={`flex-1 py-3 rounded-xl font-semibold transition-all duration-300 ${
                            selectedRole === "ADMIN"
                                ? "bg-blue-600 text-white shadow-md"
                                : "text-gray-600 hover:bg-gray-100"
                        }`}
                    >
                        👨‍💼 Admin
                    </button>

                    <button
                        type="button"
                        onClick={() => handleRoleChange("WORKER")}
                        className={`flex-1 py-3 rounded-xl font-semibold transition-all duration-300 ${
                            selectedRole === "WORKER"
                                ? "bg-green-600 text-white shadow-md"
                                : "text-gray-600 hover:bg-gray-100"
                        }`}
                    >
                        👷 Worker
                    </button>

                </div>

                {/* Login Card */}

                <div className="bg-white rounded-3xl shadow-2xl p-6 md:p-10">

                    <h1 className="text-2xl md:text-3xl font-bold text-center mb-2">
                        Complaint Management
                    </h1>

                    <p className="text-center text-gray-500 mb-6">
                        Sign in to continue
                    </p>

                    

                    <form
                        onSubmit={handleSubmit}
                        className="space-y-5"
                    >

                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="Email"
                            className="w-full border-2 border-gray-200 rounded-xl p-4 focus:border-blue-500 outline-none transition"
                        />

                        <input
                            type="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            placeholder="Password"
                            className="w-full border-2 border-gray-200 rounded-xl p-4 focus:border-blue-500 outline-none transition"
                        />

                        <button
                            disabled={loading}
                            className={`w-full p-4 rounded-xl text-white font-semibold transition ${
                                selectedRole === "ADMIN"
                                    ? "bg-blue-600 hover:bg-blue-700"
                                    : "bg-green-600 hover:bg-green-700"
                            }`}
                        >
                            {loading ? "Logging In..." : "Login"}
                        </button>

                    </form>

                </div>

            </div>

        </div>

    );

}

export default Login;