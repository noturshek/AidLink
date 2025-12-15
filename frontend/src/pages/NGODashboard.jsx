import { useState, useEffect } from 'react';
import api from '../utils/api';

const NGODashboard = () => {
    const [requests, setRequests] = useState([]);
    const [newRequest, setNewRequest] = useState({ itemType: '', quantity: '', description: '', neededWithinDays: '7', type: 'item' });

    useEffect(() => {
        fetchRequests();
    }, []);

    const fetchRequests = async () => {
        try {
            const { data } = await api.get('/requests/my');
            setRequests(data);
        } catch (error) {
            console.error(error);
        }
    };

    const handleRequestSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/requests', newRequest);
            setNewRequest({ itemType: '', quantity: '', description: '', neededWithinDays: '7', type: 'item' });
            fetchRequests();
            alert('Request Created!');
        } catch (error) {
            alert('Error creating request');
        }
    };

    const updateStatus = async (donationId, status) => {
        if (!donationId) return;
        try {
            await api.put(`/donations/${donationId}/status`, { status });
            fetchRequests();
            alert('Status Updated');
        } catch (error) {
            alert('Error updating status');
        }
    };

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold">NGO / Relief Center Dashboard</h1>

            <div className="bg-white p-6 rounded shadow">
                <h2 className="text-xl font-bold mb-4">Create Request</h2>
                <form onSubmit={handleRequestSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <input
                        type="text" placeholder="Item Type"
                        value={newRequest.itemType} onChange={(e) => setNewRequest({ ...newRequest, itemType: e.target.value })}
                        className="p-2 border rounded" required
                    />
                    <input
                        type="number" placeholder="Quantity"
                        value={newRequest.quantity} onChange={(e) => setNewRequest({ ...newRequest, quantity: e.target.value })}
                        className="p-2 border rounded" required
                    />
                    <input
                        type="text" placeholder="Description"
                        value={newRequest.description} onChange={(e) => setNewRequest({ ...newRequest, description: e.target.value })}
                        className="p-2 border rounded" required
                    />
                    <input
                        type="number" placeholder="Need Within (Days)"
                        value={newRequest.neededWithinDays} onChange={(e) => setNewRequest({ ...newRequest, neededWithinDays: e.target.value })}
                        className="p-2 border rounded" required
                    />
                    <select
                        value={newRequest.type} onChange={(e) => setNewRequest({ ...newRequest, type: e.target.value })}
                        className="p-2 border rounded"
                    >
                        <option value="item">Item Request</option>
                        <option value="monetary">Monetary Request</option>
                    </select>
                    <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded md:col-span-3">Create Request</button>
                </form>
            </div>

            <div className="bg-white p-6 rounded shadow">
                <h2 className="text-xl font-bold mb-4">My Requests & Matches</h2>
                <table className="min-w-full text-left">
                    <thead>
                        <tr className="border-b">
                            <th className="p-2">Item</th>
                            <th className="p-2">Desc</th>
                            <th className="p-2">Qty</th>
                            <th className="p-2">Status</th>
                            <th className="p-2">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {requests.map(r => (
                            <tr key={r._id} className="border-b">
                                <td className="p-2">{r.itemType}</td>
                                <td className="p-2">{r.description}</td>
                                <td className="p-2">{r.quantity}</td>
                                <td className="p-2">
                                    <span className={`px-2 py-1 rounded text-xs ${r.status === 'matched' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                                        }`}>
                                        {r.status.toUpperCase()}
                                    </span>
                                </td>
                                <td className="p-2">
                                    {r.status === 'matched' && r.matchedDonationId && (
                                        <div className="flex space-x-2">
                                            <button onClick={() => updateStatus(r.matchedDonationId._id, 'collected')} className="text-xs bg-blue-100 p-1 rounded">Mark Collected</button>
                                            <button onClick={() => updateStatus(r.matchedDonationId._id, 'delivered')} className="text-xs bg-green-100 p-1 rounded">Mark Delivered</button>
                                        </div>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default NGODashboard;
