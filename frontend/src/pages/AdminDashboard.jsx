import { useState, useEffect } from 'react';
import api from '../utils/api';

const AdminDashboard = () => {
    const [stats, setStats] = useState(null);
    const [prediction, setPrediction] = useState(null);
    const [donations, setDonations] = useState([]);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const statsRes = await api.get('/admin/stats');
            setStats(statsRes.data);

            const aiRes = await api.get('/admin/predict');
            setPrediction(aiRes.data);

            const donationsRes = await api.get('/donations');
            setDonations(donationsRes.data);
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold">Admin Transparency Dashboard</h1>

            {/* Stats Grid */}
            {stats && (
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="bg-white p-4 rounded shadow border-l-4 border-blue-500">
                        <h3 className="text-gray-500">Total Donations</h3>
                        <p className="text-2xl font-bold">{stats.totalDonations}</p>
                    </div>
                    <div className="bg-white p-4 rounded shadow border-l-4 border-green-500">
                        <h3 className="text-gray-500">Total Requests</h3>
                        <p className="text-2xl font-bold">{stats.totalRequests}</p>
                    </div>
                    <div className="bg-white p-4 rounded shadow border-l-4 border-purple-500">
                        <h3 className="text-gray-500">Matched</h3>
                        <p className="text-2xl font-bold">{stats.matchedDonations}</p>
                    </div>
                    <div className="bg-white p-4 rounded shadow border-l-4 border-yellow-500">
                        <h3 className="text-gray-500">Delivered</h3>
                        <p className="text-2xl font-bold">{stats.deliveredDonations}</p>
                    </div>
                </div>
            )}

            {/* AI Prediction */}
            {prediction && (
                <div className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white p-6 rounded shadow">
                    <h2 className="text-xl font-bold mb-2">AI Need Prediction</h2>
                    <p className="text-lg">
                        ⚠️ High Need Detected in <span className="font-bold underline">{prediction.region}</span>
                    </p>
                    <p className="text-sm opacity-90">Reason: {prediction.reason}</p>
                </div>
            )}

            {/* Recent Donations Table */}
            <div className="bg-white p-6 rounded shadow">
                <h2 className="text-xl font-bold mb-4">All Donations Log</h2>
                <div className="overflow-x-auto">
                    <table className="min-w-full text-left">
                        <thead>
                            <tr className="border-b">
                                <th className="p-2">Donor</th>
                                <th className="p-2">Type</th>
                                <th className="p-2">Details</th>
                                <th className="p-2">Status</th>
                                <th className="p-2">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {donations.map(d => (
                                <tr key={d._id} className="border-b">
                                    <td className="p-2">{d.donorId?.name}</td>
                                    <td className="p-2 capitalize">{d.type}</td>
                                    <td className="p-2">{d.type === 'item' ? d.itemType : `₹${d.amount}`}</td>
                                    <td className="p-2">
                                        <span className={`px-2 py-1 rounded text-xs ${d.status === 'matched' ? 'bg-green-100 text-green-800' : 'bg-gray-100'}`}>
                                            {d.status}
                                        </span>
                                    </td>
                                    <td className="p-2 text-xs text-gray-500">{d._id}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
