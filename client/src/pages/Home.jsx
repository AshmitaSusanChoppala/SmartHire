import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Home = () => {
    const { user } = useAuth();

    const features = [
        {
            icon: "🤖",
            title: "AI-Powered Recommendations",
            description: "Get personalized job recommendations based on your skills and experience using advanced AI."
        },
        {
            icon: "🎯",
            title: "Smart Matching",
            description: "Our intelligent system matches candidates with the most relevant job opportunities automatically."
        },
        {
            icon: "📊",
            title: "Real-Time Tracking",
            description: "Track your application status in real-time and stay updated on every stage of the hiring process."
        },
        {
            icon: "🏢",
            title: "Top Companies",
            description: "Connect with leading companies and startups actively looking for talented professionals."
        },
        {
            icon: "⚡",
            title: "Quick Apply",
            description: "Apply to multiple jobs with just one click using your saved profile and resume."
        },
        {
            icon: "🔒",
            title: "Secure & Private",
            description: "Your data is safe with us. We use industry-standard security to protect your information."
        },
    ];

    return (
        <div className="min-h-screen">

            {/* Hero Section */}
            <div className="bg-linear-to-r from-blue-600 to-indigo-700 text-white py-24 px-4">
                <div className="max-w-4xl mx-auto text-center">
                    <h1 className="text-5xl font-extrabold mb-6 leading-tight">
                        Find Your Dream Job with <span className="text-yellow-300">AI</span>
                    </h1>
                    <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
                        SmartHire connects talented candidates with top recruiters using the power of Artificial Intelligence. Your next opportunity is just one click away.
                    </p>
                    <div className="flex gap-4 justify-center flex-wrap">
                        <Link
                            to="/jobs"
                            className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition duration-200 text-lg"
                        >
                            Browse Jobs
                        </Link>
                        {!user && (
                            <Link
                                to="/register"
                                className="bg-yellow-400 text-gray-900 px-8 py-3 rounded-lg font-semibold hover:bg-yellow-300 transition duration-200 text-lg"
                            >
                                Get Started Free
                            </Link>
                        )}
                        {user && (
                            <Link
                                to={`/${user.role}/dashboard`}
                                className="bg-yellow-400 text-gray-900 px-8 py-3 rounded-lg font-semibold hover:bg-yellow-300 transition duration-200 text-lg"
                            >
                                Go to Dashboard
                            </Link>
                        )}
                    </div>
                </div>
            </div>

            {/* Stats Section */}
            <div className="bg-white py-12 px-4 border-b">
                <div className="max-w-4xl mx-auto grid grid-cols-3 gap-8 text-center">
                    <div>
                        <p className="text-4xl font-extrabold text-blue-600">500+</p>
                        <p className="text-gray-500 mt-1">Jobs Posted</p>
                    </div>
                    <div>
                        <p className="text-4xl font-extrabold text-blue-600">1000+</p>
                        <p className="text-gray-500 mt-1">Candidates</p>
                    </div>
                    <div>
                        <p className="text-4xl font-extrabold text-blue-600">200+</p>
                        <p className="text-gray-500 mt-1">Companies</p>
                    </div>
                </div>
            </div>

            {/* Features Section */}
            <div className="bg-gray-50 py-20 px-4">
                <div className="max-w-5xl mx-auto">
                    <h2 className="text-3xl font-bold text-center text-gray-800 mb-4">
                        Why Choose SmartHire?
                    </h2>
                    <p className="text-center text-gray-500 mb-12">
                        Everything you need to land your dream job or find the perfect candidate
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {features.map((feature, index) => (
                            <div key={index} className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition duration-200">
                                <div className="text-4xl mb-4">{feature.icon}</div>
                                <h3 className="text-lg font-semibold text-gray-800 mb-2">{feature.title}</h3>
                                <p className="text-gray-500 text-sm">{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* CTA Section */}
            {!user && (
                <div className="bg-blue-600 py-16 px-4 text-center text-white">
                    <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
                    <p className="text-blue-100 mb-8">Join thousands of candidates and recruiters already using SmartHire</p>
                    <div className="flex gap-4 justify-center">
                        <Link
                            to="/register"
                            className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition duration-200"
                        >
                            Sign Up as Candidate
                        </Link>
                        <Link
                            to="/register"
                            className="bg-yellow-400 text-gray-900 px-8 py-3 rounded-lg font-semibold hover:bg-yellow-300 transition duration-200"
                        >
                            Sign Up as Recruiter
                        </Link>
                    </div>
                </div>
            )}

        </div>
    );
};

export default Home;