import { useState, useEffect } from "react";
import axiosInstance from "../api/axiosInstance";
import toast from "react-hot-toast";

const AdminDashboard = () => {
    const [users, setUsers] = useState([]);
    const [jobs, setJobs] = useState([]);
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [usersRes, jobsRes, applicationsRes] = await Promise.all([
                    axiosInstance.get("/users/all"),
                    axiosInstance.get("/jobs"),
                    axiosInstance.get("/applications/all"),
                ]);
                setUsers(usersRes.data);
                setJobs(jobsRes.data);
                setApplications(applicationsRes.data);
            } catch (error) {
                toast.error("Failed to load dashboard data");
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const stats = [
        { label: "Total Users", value: users.length, icon: "👥", color: "bg-blue-50 text-blue-700" },
        { label: "Total Jobs", value: jobs.length, icon: "💼", color: "bg-green-50 text-green-700" },
        { label: "Applications", value: applications.length, icon: "📋", color: "bg-yellow-50 text-yellow-700" },
        { label: "Hired", value: applications.filter(a => a.status === "hired").length, icon: "🎉", color: "bg-purple-50 text-purple-700" },
    ];

    if (loading) return (
        <div className="min-h-screen flex items-center justify-center">
            <p className="text-gray-500">Loading dashboard...</p>
        </div>
    );

    return (
        <div className="min-h-screen bg-gray-50 py-8 px-4">
            <div className="max-w-6xl mx-auto">
                <h1 className="text-3xl font-bold text-gray-800 mb-2">Admin Dashboard</h1>
                <p className="text-gray-500 mb-8">Manage users, jobs and applications</p>

                {/* Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                    {stats.map((stat, i) => (
                        <div key={i} className={`p-6 rounded-xl ${stat.color} text-center`}>
                            <div className="text-3xl mb-2">{stat.icon}</div>
                            <p className="text-3xl font-bold">{stat.value}</p>
                            <p className="text-sm font-medium mt-1">{stat.label}</p>
                        </div>
                    ))}
                </div>

                {/* Users Table */}
                <div className="bg-white rounded-xl shadow-sm mb-8">
                    <div className="p-6 border-b">
                        <h2 className="text-xl font-semibold text-gray-800">All Users</h2>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Role</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Joined</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {users.map(user => (
                                    <tr key={user._id} className="hover:bg-gray-50">
                                        <td className="px-6 py-4 font-medium text-gray-800">{user.name}</td>
                                        <td className="px-6 py-4 text-gray-500">{user.email}</td>
                                        <td className="px-6 py-4">
                                            <span className={`px-2 py-1 rounded-full text-xs font-medium capitalize
                                                ${user.role === 'admin' ? 'bg-red-100 text-red-700' :
                                                user.role === 'recruiter' ? 'bg-blue-100 text-blue-700' :
                                                'bg-green-100 text-green-700'}`}>
                                                {user.role}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-gray-500 text-sm">
                                            {new Date(user.createdAt).toLocaleDateString()}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Jobs Table */}
                <div className="bg-white rounded-xl shadow-sm">
                    <div className="p-6 border-b">
                        <h2 className="text-xl font-semibold text-gray-800">All Jobs</h2>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Title</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Company</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Location</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {jobs.map(job => (
                                    <tr key={job._id} className="hover:bg-gray-50">
                                        <td className="px-6 py-4 font-medium text-gray-800">{job.title}</td>
                                        <td className="px-6 py-4 text-gray-500">{job.company}</td>
                                        <td className="px-6 py-4 text-gray-500">{job.location}</td>
                                        <td className="px-6 py-4 text-gray-500 capitalize">{job.jobType}</td>
                                        <td className="px-6 py-4">
                                            <span className={`px-2 py-1 rounded-full text-xs font-medium
                                                ${job.status === 'open' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                                {job.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;