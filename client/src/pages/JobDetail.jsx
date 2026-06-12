import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axiosInstance from "../api/axiosInstance";
import { useAuth } from "../context/AuthContext";

const JobDetail = () => {
    const { id } = useParams(); 
    const { user } = useAuth();
    const navigate = useNavigate();
    const [job, setJob] = useState(null);
    const [loading, setLoading] = useState(true);
    const [applied, setApplied] = useState(false);
    const [message, setMessage] = useState("");

    useEffect(() => {
        const fetchJob = async () => {
            try {
                const response = await axiosInstance.get(`/jobs/${id}`);
                setJob(response.data);
            } catch (error) {
                console.log(error);
            } finally {
                setLoading(false);
            }
        };
        fetchJob();    
    }, [id]);

    const handleApply = async () => {
        if (!user) {
            navigate("/login");
            return;
        }
        try{
            await axiosInstance.post(`/applications/${id}/apply`);
            setApplied(true);
            setMessage("Successfully applied!");
        } catch (error) {
            setMessage(error.response?.data?.message || "Failed to apply");
        }
    };

    if (loading) return <div>Loading...</div>;
    if (!job) return <div>Job not found</div>;

    return (
        <div className="min-h-screen bg-gray-100 py-8 px-4">
            <div className="max-w-3xl mx-auto bg-white p-6 rounded-xl shadow-sm">
                <h1 className="text-2xl font-bold text-gray-800 mb-4">{job.title}</h1>
                <p className="text-lg text-gray-600 mb-2">{job.company}</p>
                <p className="text-md text-gray-500 mb-4">{job.location}</p>
                <p className="text-xl font-semibold text-green-600 mb-4">₹{job.salary?.toLocaleString()}</p>
                <p className="text-md text-gray-500 mb-4">{job.jobType}</p>
                <p className="text-md text-gray-700 mb-4">{job.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                    {job.skillsRequired?.map((skill, index) => (
                        <span key={index} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                            {skill}
                        </span>
                    ))}
                </div>
                {user?.role === "candidate" && (
                    <button
                        onClick={handleApply}
                        disabled={applied}
                        className={`px-6 py-3 rounded-lg font-medium ${applied ? 'bg-green-500' : 'bg-blue-500 hover:bg-blue-600'} text-white`}
                    >
                        {applied ? 'Applied' : 'Apply'}
                    </button>
                )}
                {message && (
                    <div className={`mt-4 p-4 rounded-lg ${message.includes('Successfully') ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                        {message}
                    </div>
                )}
            </div>
        </div>
    );
};

export default JobDetail;