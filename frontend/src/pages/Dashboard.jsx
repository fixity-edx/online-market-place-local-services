import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import AuthContext from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

const Dashboard = () => {
    const { user, loading: authLoading } = useContext(AuthContext);
    const [bookings, setBookings] = useState([]);
    const [myServices, setMyServices] = useState([]);
    const [providerBookings, setProviderBookings] = useState([]);
    const [users, setUsers] = useState([]); // For Admin
    const [activeTab, setActiveTab] = useState('overview');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            if (!user) return;
            setLoading(true);
            try {
                // Fetch User Bookings (everyone has this)
                const resBookings = await axios.get('http://localhost:5000/api/bookings/my-bookings');
                setBookings(resBookings.data);

                // Fetch Provider Data
                if (user.role === 'provider') {
                    const resServices = await axios.get('http://localhost:5000/api/services/my-services');
                    setMyServices(resServices.data);
                    const resProvBookings = await axios.get('http://localhost:5000/api/bookings/provider-bookings');
                    setProviderBookings(resProvBookings.data);
                    setActiveTab('manage'); // Default to manage for providers
                }

                // Fetch Admin Data
                if (user.role === 'admin') {
                    const resUsers = await axios.get('http://localhost:5000/api/admin/users');
                    setUsers(resUsers.data);
                    setActiveTab('admin');
                }
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [user]);

    const handleStatusUpdate = async (id, status) => {
        try {
            await axios.put(`http://localhost:5000/api/bookings/${id}`, { status });
            // Refresh local state
            setProviderBookings(prev => prev.map(b => b._id === id ? { ...b, status } : b));
        } catch (err) {
            console.error(err);
            alert('Failed to update status');
        }
    };

    const handleDeleteService = async (id) => {
        if (!confirm("Are you sure you want to delete this service?")) return;
        try {
            await axios.delete(`http://localhost:5000/api/services/${id}`);
            setMyServices(prev => prev.filter(s => s._id !== id));
        } catch (err) {
            console.error(err);
            alert('Failed to delete service');
        }
    }

    const handleVerifyUser = async (id) => {
        try {
            const res = await axios.put(`http://localhost:5000/api/admin/verify/${id}`);
            setUsers(prev => prev.map(u => u._id === id ? { ...u, isVerified: res.data.isVerified } : u));
        } catch (err) {
            console.error(err);
            alert('Failed to verify user');
        }
    }


    if (authLoading || loading) return <div className="min-h-screen flex items-center justify-center text-xl font-bold text-gray-400">Loading Dashboard...</div>;

    const TabButton = ({ id, label, icon }) => (
        <button
            onClick={() => setActiveTab(id)}
            className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-bold transition-all ${activeTab === id ? 'bg-indigo-600 text-white shadow-lg transform -translate-y-1' : 'bg-white text-gray-600 hover:bg-gray-100'}`}
        >
            <span>{icon}</span>
            <span>{label}</span>
        </button>
    );

    return (
        <div className="min-h-screen bg-gray-50 p-8">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="mb-8 flex flex-col md:flex-row justify-between items-center bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <div>
                        <h1 className="text-3xl font-extrabold text-gray-800">Hello, {user?.name}!</h1>
                        <p className="text-gray-500 flex items-center gap-2">
                            Role: <span className="uppercase font-bold text-indigo-600">{user?.role}</span>
                            {user?.role === 'provider' && (
                                user.isVerified
                                    ? <span className="bg-green-100 text-green-700 px-2 py-0.5 rounded-full text-xs font-bold">Verified</span>
                                    : <span className="bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded-full text-xs font-bold">Verification Pending</span>
                            )}
                        </p>
                    </div>
                    {user?.role === 'provider' && (
                        <Link to="/create-service" className="px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all">
                            + New Service
                        </Link>
                    )}
                </div>

                {/* Tabs */}
                <div className="flex flex-wrap gap-4 mb-8">
                    {user?.role === 'provider' && (
                        <>
                            <TabButton id="manage" label="Incoming Requests" icon="📥" />
                            <TabButton id="services" label="My Services" icon="🛠️" />
                        </>
                    )}
                    <TabButton id="overview" label="My Bookings" icon="📅" />
                    {user?.role === 'admin' && <TabButton id="admin" label="User Management" icon="🛡️" />}
                </div>

                {/* Content */}
                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeTab}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                    >
                        {/* ----- Provider Bookings (Incoming Requests) ----- */}
                        {activeTab === 'manage' && user?.role === 'provider' && (
                            <div className="grid gap-6">
                                <h2 className="text-2xl font-bold text-gray-800 mb-4">Manage Requests</h2>
                                {providerBookings.length === 0 ? (
                                    <div className="p-8 bg-white rounded-2xl text-center text-gray-400">No booking requests yet.</div>
                                ) : (
                                    providerBookings.map(booking => (
                                        <div key={booking._id} className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 flex flex-col md:flex-row justify-between items-center">
                                            <div className="mb-4 md:mb-0">
                                                <h3 className="font-bold text-lg text-indigo-900">{booking.serviceId?.title}</h3>
                                                <p className="text-gray-600">Customer: <span className="font-semibold">{booking.userId?.name}</span> ({booking.userId?.email})</p>
                                                <p className="text-gray-500 text-sm">Date: {new Date(booking.date).toLocaleDateString()}</p>
                                            </div>
                                            <div className="flex items-center gap-4">
                                                <span className={`px-3 py-1 rounded-full text-sm font-bold capitalize ${booking.status === 'confirmed' ? 'bg-green-100 text-green-700' :
                                                        booking.status === 'cancelled' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'
                                                    }`}>
                                                    {booking.status}
                                                </span>
                                                {booking.status === 'pending' && (
                                                    <div className="flex gap-2">
                                                        <button onClick={() => handleStatusUpdate(booking._id, 'confirmed')} className="px-4 py-2 bg-green-500 text-white font-bold rounded-lg hover:bg-green-600 shadow-md">Accept</button>
                                                        <button onClick={() => handleStatusUpdate(booking._id, 'cancelled')} className="px-4 py-2 bg-red-500 text-white font-bold rounded-lg hover:bg-red-600 shadow-md">Reject</button>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>
                        )}

                        {/* ----- My Bookings (As a customer) ----- */}
                        {activeTab === 'overview' && (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {bookings.length === 0 ? (
                                    <div className="col-span-full p-8 bg-white rounded-2xl text-center text-gray-400">You haven't booked any services yet.</div>
                                ) : (
                                    bookings.map(booking => (
                                        <div key={booking._id} className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all">
                                            <div className="flex justify-between items-start mb-4">
                                                <h3 className="font-bold text-xl text-gray-800">{booking.serviceId?.title}</h3>
                                                <span className={`px-2 py-1 rounded text-xs font-bold uppercase ${booking.status === 'confirmed' ? 'bg-green-100 text-green-600' :
                                                        booking.status === 'cancelled' ? 'bg-red-100 text-red-600' : 'bg-yellow-100 text-yellow-600'
                                                    }`}>
                                                    {booking.status}
                                                </span>
                                            </div>
                                            <p className="text-gray-600 mb-2">{booking.serviceId?.category}</p>
                                            <div className="flex justify-between items-center text-sm text-gray-500 mt-4 pt-4 border-t border-gray-100">
                                                <span>📅 {new Date(booking.date).toLocaleDateString()}</span>
                                                <span className="font-bold text-indigo-600">${booking.serviceId?.price}</span>
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>
                        )}

                        {/* ----- My Services (Provider) ----- */}
                        {activeTab === 'services' && user?.role === 'provider' && (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {myServices.map(service => (
                                    <div key={service._id} className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 relative overflow-hidden group">
                                        <h3 className="font-bold text-xl text-gray-800 mb-2">{service.title}</h3>
                                        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{service.description}</p>
                                        <div className="flex justify-between items-center">
                                            <span className="font-bold text-indigo-600">${service.price}</span>
                                            <button onClick={() => handleDeleteService(service._id)} className="text-red-500 hover:text-red-700 font-bold text-sm">Delete</button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                        {/* ----- Admin Panel ----- */}
                        {activeTab === 'admin' && user?.role === 'admin' && (
                            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
                                <table className="w-full text-left">
                                    <thead className="bg-gray-50 border-b border-gray-100">
                                        <tr>
                                            <th className="p-4 font-bold text-gray-600">Name</th>
                                            <th className="p-4 font-bold text-gray-600">Email</th>
                                            <th className="p-4 font-bold text-gray-600">Role</th>
                                            <th className="p-4 font-bold text-gray-600">Status</th>
                                            <th className="p-4 font-bold text-gray-600">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {users.map(u => (
                                            <tr key={u._id} className="border-b border-gray-50 hover:bg-gray-50">
                                                <td className="p-4">{u.name}</td>
                                                <td className="p-4 text-gray-500">{u.email}</td>
                                                <td className="p-4"><span className="uppercase text-xs font-bold bg-gray-100 px-2 py-1 rounded">{u.role}</span></td>
                                                <td className="p-4">
                                                    {u.isVerified ? <span className="text-green-600 font-bold">Verified</span> : <span className="text-yellow-600">Pending</span>}
                                                </td>
                                                <td className="p-4">
                                                    {u.role === 'provider' && (
                                                        <button
                                                            onClick={() => handleVerifyUser(u._id)}
                                                            className={`px-3 py-1 rounded text-sm font-bold text-white ${u.isVerified ? 'bg-orange-400 hover:bg-orange-500' : 'bg-green-500 hover:bg-green-600'}`}
                                                        >
                                                            {u.isVerified ? 'Revoke' : 'Approve'}
                                                        </button>
                                                    )}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}

                    </motion.div>
                </AnimatePresence>
            </div>
        </div>
    );
};

export default Dashboard;
