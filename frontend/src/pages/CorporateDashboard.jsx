import { useState, useEffect } from 'react';
import api from '../utils/api';

const CorporateDashboard = () => {
    const [campaigns, setCampaigns] = useState([]);
    const [newCampaign, setNewCampaign] = useState({ title: '', description: '', targetAmount: '', duration: '' });

    useEffect(() => {
        fetchCampaigns();
    }, []);

    const fetchCampaigns = async () => {
        try {
            const { data } = await api.get('/campaigns');
            // Filter only my campaigns? API returns all. For now filtering on frontend or just showing all.
            // Ideally backend should have /campaigns/my. But 'getAllCampaigns' is what I implemented generally.
            // Let's just show all for simplicity or add filter if user object available.
            setCampaigns(data);
        } catch (error) {
            console.error(error);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/campaigns', newCampaign);
            setNewCampaign({ title: '', description: '', targetAmount: '', duration: '' });
            fetchCampaigns();
            alert('Campaign Created!');
        } catch (error) {
            alert('Error creating campaign');
        }
    };

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold">Corporate Sponsor Dashboard</h1>

            <div className="bg-white p-6 rounded shadow">
                <h2 className="text-xl font-bold mb-4">Launch New Campaign</h2>
                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input
                        type="text" placeholder="Campaign Title"
                        value={newCampaign.title} onChange={(e) => setNewCampaign({ ...newCampaign, title: e.target.value })}
                        className="p-2 border rounded" required
                    />
                    <input
                        type="number" placeholder="Target Amount (INR)"
                        value={newCampaign.targetAmount} onChange={(e) => setNewCampaign({ ...newCampaign, targetAmount: e.target.value })}
                        className="p-2 border rounded" required
                    />
                    <input
                        type="text" placeholder="Duration (e.g. 30 days)"
                        value={newCampaign.duration} onChange={(e) => setNewCampaign({ ...newCampaign, duration: e.target.value })}
                        className="p-2 border rounded" required
                    />
                    <textarea
                        placeholder="Description"
                        value={newCampaign.description} onChange={(e) => setNewCampaign({ ...newCampaign, description: e.target.value })}
                        className="p-2 border rounded md:col-span-2" required
                    />
                    <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded md:col-span-2">Create Campaign</button>
                </form>
            </div>

            <div className="bg-white p-6 rounded shadow">
                <h2 className="text-xl font-bold mb-4">Active Campaigns</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {campaigns.map(c => (
                        <div key={c._id} className="border p-4 rounded hover:shadow-lg transition">
                            <h3 className="font-bold text-lg">{c.title}</h3>
                            <p className="text-sm text-gray-600 mb-2">By: {c.corporateId?.name || 'Unknown'}</p>
                            <p className="text-gray-700 mb-2">{c.description}</p>
                            <div className="w-full bg-gray-200 rounded-full h-2.5 mb-2">
                                <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: `${Math.min((c.raisedAmount / c.targetAmount) * 100, 100)}%` }}></div>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span>₹{c.raisedAmount} Raised</span>
                                <span>Target: ₹{c.targetAmount}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default CorporateDashboard;
