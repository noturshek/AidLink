import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';

const CampaignDetail = () => {
    const { id } = useParams();
    const { user } = useAuth();
    const [campaign, setCampaign] = useState(null);
    const [donations, setDonations] = useState([]);

    useEffect(() => {
        fetchCampaignDetails();
    }, [id]);

    const fetchCampaignDetails = async () => {
        try {
            const { data } = await api.get(`/campaigns/${id}`);
            setCampaign(data.campaign);
            setDonations(data.donations);
        } catch (error) {
            console.error(error);
        }
    };

    const handleApproval = async (donationId, status) => {
        try {
            await api.put(`/donations/${donationId}/status`, { status });
            alert(`Donation ${status}`);
            fetchCampaignDetails(); // Refresh to see updated raised amount
        } catch (error) {
            alert('Error updating status');
        }
    };

    if (!campaign) return <div className="p-4">Loading...</div>;

    const isOwner = user && user.role === 'corporate' && campaign.corporateId._id === user._id;

    return (
        <div className="container mx-auto p-4 max-w-4xl">
            <div className="bg-white p-8 rounded shadow mb-6">
                <h1 className="text-3xl font-bold mb-2">{campaign.title}</h1>
                <p className="text-gray-500 mb-4">Organized by {campaign.corporateId.name} ({campaign.corporateId.email})</p>

                <p className="text-lg text-gray-700 mb-6">{campaign.description}</p>

                <div className="w-full bg-gray-200 rounded-full h-4 mb-2">
                    <div
                        className="bg-green-500 h-4 rounded-full"
                        style={{ width: `${Math.min((campaign.raisedAmount / campaign.targetAmount) * 100, 100)}%` }}
                    ></div>
                </div>
                <div className="flex justify-between text-lg font-bold">
                    <span className="text-green-600">Raised: ₹{campaign.raisedAmount}</span>
                    <span className="text-gray-600">Goal: ₹{campaign.targetAmount}</span>
                </div>
            </div>

            <div className="bg-white p-6 rounded shadow">
                <h2 className="text-2xl font-bold mb-4">Recent Donations</h2>
                {donations.length === 0 ? (
                    <p className="text-gray-500">No donations yet. Be the first!</p>
                ) : (
                    <table className="min-w-full text-left">
                        <thead>
                            <tr className="border-b">
                                <th className="p-2">Donor</th>
                                <th className="p-2">Amount</th>
                                <th className="p-2">Status</th>
                                {isOwner && <th className="p-2">Actions</th>}
                            </tr>
                        </thead>
                        <tbody>
                            {donations.map(d => (
                                <tr key={d._id} className="border-b">
                                    <td className="p-2">{d.donorId?.name || 'Anonymous'}</td>
                                    <td className="p-2">₹{d.amount}</td>
                                    <td className="p-2">
                                        <span className={`px-2 py-1 rounded text-xs uppercase font-bold
                                            ${d.status === 'approved' ? 'bg-green-100 text-green-800' :
                                                d.status === 'rejected' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'}`}>
                                            {d.status}
                                        </span>
                                    </td>
                                    {isOwner && d.status === 'pending' && ( // Or collected/paid, depending on flow. Assuming 'collected' means paid but needs approval? Or 'pending'? 
                                        // Usually 'collected' comes from Razorpay. Let's assume Owner approves 'collected' to 'approved'? 
                                        // Or approves 'pending'? 
                                        // Let's allow approving 'collected' or 'pending'.
                                        <td className="p-2 flex space-x-2">
                                            <button
                                                onClick={() => handleApproval(d._id, 'approved')}
                                                className="px-2 py-1 bg-green-600 text-white text-xs rounded"
                                            >
                                                Approve
                                            </button>
                                            <button
                                                onClick={() => handleApproval(d._id, 'rejected')}
                                                className="px-2 py-1 bg-red-600 text-white text-xs rounded"
                                            >
                                                Reject
                                            </button>
                                        </td>
                                    )}
                                    {isOwner && d.status !== 'pending' && <td className="p-2 text-gray-400 text-xs text-center">-</td>}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
};

export default CampaignDetail;
