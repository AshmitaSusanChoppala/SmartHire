import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (
        <nav className="bg-white shadow-md px-6 py-4 flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="text-2xl font-bold text-blue-600">
                SmartHire
            </Link>

            {/* Nav Links */}
            <div className="flex items-center gap-6">
                <Link to="/jobs" className="text-gray-600 hover:text-blue-600 font-medium">
                    Jobs
                </Link>

                {/* Show these only when logged in */}
                {user && (
                    <>
                        {user.role === "candidate" && (
                            <Link to="/candidate/dashboard" className="text-gray-600 hover:text-blue-600 font-medium">
                                Dashboard
                            </Link>
                        )}
                        {user.role === "recruiter" && (
                            <Link to="/recruiter/dashboard" className="text-gray-600 hover:text-blue-600 font-medium">
                                Dashboard
                            </Link>
                        )}
                        {user.role === "admin" && (
                            <Link to="/admin/dashboard" className="text-gray-600 hover:text-blue-600 font-medium">
                                Dashboard
                            </Link>
                        )}
                        <Link to="/profile" className="text-gray-600 hover:text-blue-600 font-medium">
                            Profile
                        </Link>
                        <button
                            onClick={handleLogout}
                            className="bg-red-500 text-white px-4 py-1.5 rounded-lg hover:bg-red-600 transition duration-200 font-medium"
                        >
                            Logout
                        </button>
                    </>
                )}

                {/* Show these only when logged out */}
                {!user && (
                    <>
                        <Link to="/login" className="text-gray-600 hover:text-blue-600 font-medium">
                            Login
                        </Link>
                        <Link to="/register" className="bg-blue-600 text-white px-4 py-1.5 rounded-lg hover:bg-blue-700 transition duration-200 font-medium">
                            Register
                        </Link>
                    </>
                )}
            </div>
        </nav>
    );
};

export default Navbar;