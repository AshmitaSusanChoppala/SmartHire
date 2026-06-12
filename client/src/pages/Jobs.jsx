import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axiosInstance from "../api/axiosInstance";

const Jobs = () => {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");

    useEffect(() => {
        const fetchJobs = async () => {
            try {
                const response = await axiosInstance.get("/jobs");
                setJobs(response.data);
            } catch (error) {
                console.log(error);
            } finally {
                setLoading(false);
            }
        };
        fetchJobs();
    }, []);

    const filteredJobs = jobs.filter(job =>
        job.title.toLowerCase().includes(search.toLowerCase()) ||
        job.company.toLowerCase().includes(search.toLowerCase()) ||
        job.location.toLowerCase().includes(search.toLowerCase())
    );

    if (loading) return (
        <div className="min-h-screen flex items-center justify-center">
            <p className="text-gray-500 text-lg">Loading jobs...</p>
        </div>
    );

    return (
        <div className="min-h-screen bg-gray-100 py-8 px-4">
            <div className="max-w-5xl mx-auto">
                <h1 className="text-3xl font-bold text-gray-800 mb-6">Browse Jobs</h1>

                {/* Search Bar */}
                <input
                    type="text"
                    placeholder="Search by title, company or location..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg mb-6 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />

                {/* Jobs List */}
                {filteredJobs.length === 0 ? (
                    <p className="text-gray-500 text-center">No jobs found.</p>
                ) : (
                    <div className="grid gap-4">
                        {filteredJobs.map(job => (
                            <div key={job._id} className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition duration-200">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h2 className="text-xl font-semibold text-gray-800">{job.title}</h2>
                                        <p className="text-gray-500 mt-1">{job.company} • {job.location}</p>
                                        <div className="flex gap-2 mt-2 flex-wrap">
                                            <span className="bg-blue-100 text-blue-700 text-xs px-3 py-1 rounded-full font-medium">
                                                {job.jobType}
                                            </span>
                                            {job.salary && (
                                                <span className="bg-green-100 text-green-700 text-xs px-3 py-1 rounded-full font-medium">
                                                    ₹{job.salary.toLocaleString()}
                                                </span>
                                            )}
                                            {job.skillsRequired?.map((skill, i) => (
                                                <span key={i} className="bg-gray-100 text-gray-600 text-xs px-3 py-1 rounded-full">
                                                    {skill}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                    <Link
                                        to={`/jobs/${job._id}`}
                                        className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition duration-200 text-sm font-medium whitespace-nowrap"
                                    >
                                        View Job
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Jobs;