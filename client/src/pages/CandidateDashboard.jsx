import { useState, useEffect } from "react";
import axiosInstance from "../api/axiosInstance";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";

const CandidateDashboard = () => {
  const { user } = useAuth();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [recommendations, setRecommendations] = useState("");
  const [aiLoading, setAiLoading] = useState(false);

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const response = await axiosInstance.get("/applications/my");
        setApplications(response.data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };
    fetchApplications();
  }, []);

  const handleGetRecommendations = async () => {
    setAiLoading(true);
    try {
      const response = await axiosInstance.get("/ai/recommendations");
      setRecommendations(response.data.recommendations);
    } catch (error) {
      toast.error("Failed to get recommendations");
    } finally {
      setAiLoading(false);
    }
  };

  const statusColor = (status) => {
    switch (status) {
      case "applied":
        return "bg-blue-100 text-blue-700";
      case "shortlisted":
        return "bg-yellow-100 text-yellow-700";
      case "hired":
        return "bg-green-100 text-green-700";
      case "rejected":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          Welcome, {user?.name}! 👋
        </h1>
        <p className="text-gray-500 mb-8">Track your job applications here</p>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {["applied", "shortlisted", "hired", "rejected"].map((status) => (
            <div
              key={status}
              className="bg-white p-4 rounded-xl shadow-sm text-center"
            >
              <p className="text-2xl font-bold text-gray-800">
                {applications.filter((a) => a.status === status).length}
              </p>
              <p className="text-gray-500 text-sm capitalize">{status}</p>
            </div>
          ))}
        </div>

        {/* Applications List */}
        <h2 className="text-xl font-semibold text-gray-700 mb-4">
          My Applications
        </h2>
        {loading ? (
          <p className="text-gray-500">Loading...</p>
        ) : applications.length === 0 ? (
          <p className="text-gray-500">You haven't applied to any jobs yet.</p>
        ) : (
          <div className="grid gap-4">
            {applications.map((app) => (
              <div
                key={app._id}
                className="bg-white p-5 rounded-xl shadow-sm flex justify-between items-center"
              >
                <div>
                  <h3 className="font-semibold text-gray-800">
                    {app.job?.title}
                  </h3>
                  <p className="text-gray-500 text-sm">
                    {app.job?.company} • {app.job?.location}
                  </p>
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-sm font-medium capitalize ${statusColor(app.status)}`}
                >
                  {app.status}
                </span>
              </div>
            ))}
          </div>
        )}
        {/* AI Recommendations Section */}
        <div className="mt-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-700">
              🤖 AI Job Recommendations
            </h2>
            <button
              onClick={handleGetRecommendations}
              disabled={aiLoading}
              className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition duration-200 text-sm font-medium disabled:opacity-50"
            >
              {aiLoading
                ? "Getting recommendations..."
                : "Get AI Recommendations"}
            </button>
          </div>

          {recommendations && (
            <div className="bg-white rounded-xl shadow-sm p-6 border-l-4 border-indigo-500">
              <pre className="whitespace-pre-wrap text-gray-700 text-sm leading-relaxed font-sans">
                {recommendations}
              </pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CandidateDashboard;
