import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useEffect, useState } from 'react';

const Navbar = () => {
    const { user, logout } = useAuth();
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();

    // Handle scroll effect for fixed navbar
    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 20) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const isLanding = location.pathname === '/';

    return (
        <nav
            className={`fixed w-full z-50 transition-all duration-300 ${scrolled || !isLanding ? 'bg-white shadow-md py-3 text-gray-800' : 'bg-transparent py-5 text-white'
                }`}
        >
            <div className="container mx-auto px-6 flex justify-between items-center">
                <Link
                    to="/"
                    className={`text-2xl font-bold tracking-tight ${scrolled || !isLanding ? 'text-blue-600' : 'text-white'
                        }`}
                >
                    AidLink
                </Link>

                <div className="flex items-center space-x-6">
                    <Link
                        to="/campaigns"
                        className={`font-medium hover:text-blue-500 transition ${scrolled || !isLanding ? 'text-gray-600' : 'text-gray-100'
                            }`}
                    >
                        Campaigns
                    </Link>
                    {!user && (
                        <Link
                            to="/"
                            className={`font-medium hover:text-blue-500 transition ${scrolled || !isLanding ? 'text-gray-600' : 'text-gray-100'
                                }`}
                        >
                            Home
                        </Link>
                    )}

                    {user ? (
                        <div className="flex items-center space-x-4">
                            <span className={`hidden md:inline-block font-medium ${scrolled || !isLanding ? 'text-gray-600' : 'text-gray-100'
                                }`}>
                                Hi, {user.name}
                            </span>
                            <Link
                                to="/dashboard"
                                className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition shadow-sm"
                            >
                                Dashboard
                            </Link>
                            <button
                                onClick={logout}
                                className="text-sm font-medium text-red-500 hover:text-red-700 transition"
                            >
                                Logout
                            </button>
                        </div>
                    ) : (
                        <>
                            <Link
                                to="/login"
                                className={`font-medium transition hover:text-blue-500 ${scrolled || !isLanding ? 'text-gray-600' : 'text-gray-100'
                                    }`}
                            >
                                Login
                            </Link>
                            <Link
                                to="/register"
                                className={`px-5 py-2.5 rounded-full font-medium transition shadow-lg ${scrolled || !isLanding
                                    ? 'bg-blue-600 text-white hover:bg-blue-700'
                                    : 'bg-white text-blue-600 hover:bg-gray-100'
                                    }`}
                            >
                                Register Now
                            </Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
