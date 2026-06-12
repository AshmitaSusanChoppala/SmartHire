import { useState, useEffect } from "react";
import axiosInstance from "../api/axiosInstance";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";

const RecruiterDashboard = () => {
  const { user } = useAuth();
  const [jobs, setJobs] = useState([]);
  const [selectedJobId, setSelectedJobId] = useState(null);
  const [applicants, setApplicants] = useState([]);
  const [loadingJobs, setLoadingJobs] = useState(true);
  const [loadingApplicants, setLoadingApplicants] = useState(false);

  useEffect(() => {
    const fetchRecruiterJobs = async () => {
      try {
        const response = await axiosInstance.get("/jobs");

        const myJobs = response.data.filter(
          (job) =>
            job.postedBy?._id === user?._id || job.postedBy === user?._id,
        );
        setJobs(myJobs);
      } catch (error) {
        toast.error("Failed to load jobs");
        console.error(error);
      } finally {
        setLoadingJobs(false);
      }
    };
    if (user) fetchRecruiterJobs();
  }, [user]);

  const handleViewApplicants = async (jobId) => {
    setSelectedJobId(jobId);
    setLoadingApplicants(true);
    try {
      const response = await axiosInstance.get(
        `/applications/${jobId}/applicants`,
      );
      setApplicants(response.data);
    } catch (error) {
      toast.error("Error fetching applicants");
      console.error(error);
    } finally {
      setLoadingApplicants(false);
    }
  };

  const handleStatusChange = async (applicationId, newStatus) => {
    try {
      const response = await axiosInstance.put(
        `/applications/${applicationId}/status`,
        { status: newStatus },
      );

      setApplicants((prev) =>
        prev.map((app) =>
          app._id === applicationId
            ? { ...app, status: response.data.status }
            : app,
        ),
      );
      toast.success(`Status updated to ${newStatus}`);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to update status");
    }
  };

  const statusBadgeColor = (status) => {
    switch (status) {
      case "applied":
        return "bg-blue-100 text-blue-700 border border-blue-300";
      case "shortlisted":
        return "bg-yellow-100 text-yellow-700 border border-yellow-300";
      case "hired":
        return "bg-green-100 text-green-700 border border-green-300";
      case "rejected":
        return "bg-red-100 text-red-700 border border-red-300";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header banner */}
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
            Recruiter Workspace, {user?.name}! 👔
          </h1>
          <Link
            to="/post-job"
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 text-sm font-medium"
          >
            + Post New Job
          </Link>
          <p className="text-gray-500 mt-1">
            Manage your active job postings and evaluate talent pools.
          </p>
        </div>

        {/* Dashboard grid layout split into two panes */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Pane: Job list */}
          <div className="lg:col-span-1">
            <h2 className="text-xl font-bold text-gray-800 mb-4">
              Your Postings ({jobs.length})
            </h2>
            {loadingJobs ? (
              <p className="text-gray-400 animate-pulse">Loading jobs...</p>
            ) : jobs.length === 0 ? (
              <div className="bg-white p-6 rounded-xl border border-gray-200 text-center text-gray-500">
                No jobs posted yet. Create an opening to see applicants!
              </div>
            ) : (
              <div className="space-y-3">
                {jobs.map((job) => (
                  <button
                    key={job._id}
                    onClick={() => handleViewApplicants(job._id)}
                    className={`w-full text-left p-4 rounded-xl border transition-all ${
                      selectedJobId === job._id
                        ? "bg-indigo-50 border-indigo-500 shadow-sm"
                        : "bg-white border-gray-200 hover:border-gray-300 shadow-sm"
                    }`}
                  >
                    <h3 className="font-semibold text-gray-900">{job.title}</h3>
                    <p className="text-gray-500 text-sm mt-1">
                      {job.company} • {job.location}
                    </p>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Pane: Candidate evaluation workspace */}
          <div className="lg:col-span-2">
            <h2 className="text-xl font-bold text-gray-800 mb-4">
              Candidate Tracking Board
            </h2>

            {!selectedJobId ? (
              <div className="bg-white rounded-xl border border-dashed border-gray-300 p-12 text-center text-gray-400">
                👈 Select a job posting from the left pane to view and manage
                applicants.
              </div>
            ) : loadingApplicants ? (
              <p className="text-gray-400 animate-pulse">
                Retrieving applicant profiles...
              </p>
            ) : applicants.length === 0 ? (
              <div className="bg-white rounded-xl border border-gray-200 p-8 text-center text-gray-500 shadow-sm">
                No applications submitted for this role yet.
              </div>
            ) : (
              <div className="space-y-4">
                {applicants.map((app) => (
                  <div
                    key={app._id}
                    className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4"
                  >
                    <div>
                      <h4 className="font-semibold text-gray-900 text-lg">
                        {app.applicant?.name}
                      </h4>
                      <p className="text-gray-500 text-sm">
                        {app.applicant?.email}
                      </p>
                      <p className="text-xs text-gray-400 mt-2">
                        Applied on:{" "}
                        {new Date(app.createdAt).toLocaleDateString()}
                      </p>
                    </div>

                    {/* Status Evaluation controls */}
                    <div className="flex items-center gap-3">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold capitalize ${statusBadgeColor(app.status)}`}
                      >
                        {app.status}
                      </span>

                      <select
                        value={app.status}
                        onChange={(e) =>
                          handleStatusChange(app._id, e.target.value)
                        }
                        className="bg-gray-50 border border-gray-300 text-gray-700 text-sm rounded-lg p-1.5 focus:ring-indigo-500 focus:border-indigo-500"
                      >
                        <option value="applied">Applied</option>
                        <option value="shortlisted">Shortlist</option>
                        <option value="hired">Hire</option>
                        <option value="rejected">Reject</option>
                      </select>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecruiterDashboard;
