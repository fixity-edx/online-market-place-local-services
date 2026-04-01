import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthContext from '../context/AuthContext';

const Navbar = () => {
    const { isAuthenticated, logout, user } = useContext(AuthContext);
    const navigate = useNavigate();

    const onLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <nav className="bg-white shadow-sm sticky top-0 z-50 backdrop-blur-md bg-opacity-80">
            <div className="container mx-auto px-6 py-4 flex justify-between items-center">
                <Link to="/" className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
                    Marketplace
                </Link>
                <div className="space-x-4 flex items-center">
                    <Link to="/services" className="text-gray-600 hover:text-indigo-600 font-medium transition-colors">Find Services</Link>

                    {isAuthenticated ? (
                        <>
                            <Link to="/dashboard" className="text-gray-600 hover:text-indigo-600 font-medium transition-colors">
                                Dashboard
                            </Link>
                            <span className="text-gray-400">|</span>
                            <span className="font-bold text-indigo-600">{user?.name}</span>
                            <button
                                onClick={onLogout}
                                className="px-4 py-2 text-red-500 font-bold hover:bg-red-50 rounded-lg transition-colors"
                            >
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="px-4 py-2 text-indigo-600 font-bold hover:bg-indigo-50 rounded-lg transition-colors">Login</Link>
                            <Link to="/register" className="px-4 py-2 bg-indigo-600 text-white font-bold rounded-lg shadow hover:bg-indigo-700 transition-all hover:-translate-y-0.5">Get Started</Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
