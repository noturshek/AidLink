import { useState, useEffect } from 'react';
import api from '../utils/api';

const DonorDashboard = () => {
    const [requests, setRequests] = useState([]);
    const [donations, setDonations] = useState([]);
    const [campaigns, setCampaigns] = useState([]);
    const [itemDonation, setItemDonation] = useState({ itemType: '', quantity: '' });
    const [moneyDonation, setMoneyDonation] = useState({ amount: '', campaignId: '' });
    const [activeTab, setActiveTab] = useState('item');

    useEffect(() => {
        fetchDonations();
        fetchCampaigns();
        fetchRequests();
    }, []);

    const fetchRequests = async () => {
        try {
            const { data } = await api.get('/requests');
            setRequests(data);
        } catch (error) {
            console.error(error);
        }
    };

    const fetchDonations = async () => {
        try {
            const { data } = await api.get('/donations/my');
            setDonations(data);
        } catch (error) {
            console.error(error);
        }
    };

    const fetchCampaigns = async () => {
        try {
            const { data } = await api.get('/campaigns');
            setCampaigns(data);
        } catch (error) {
            console.error(error);
        }
    };

    const handleItemSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/donations', { ...itemDonation, type: 'item' });
            setItemDonation({ itemType: '', quantity: '' });
            fetchDonations();
            alert('Donation Created!');
        } catch (error) {
            alert('Error creating donation');
        }
    };

    const handleMoneySubmit = async (e) => {
        e.preventDefault();
        try {
            // Mocking Razorpay for now or implementing basic flow
            // If real flow: open razorpay modal. 
            // Here: Just create record with 'pending' -> 'collected' simulation
            const { data } = await api.post('/donations', { ...moneyDonation, type: 'money' });

            // Simulate Payment Success immediately for project demo
            await api.post('/donations/payment/verify', {
                razorpay_payment_id: `pay_mock_${Date.now()}`,
                razorpay_order_id: data.razorpayOrderId,
                razorpay_signature: 'valid_sig',
                donationId: data._id
            });

            setMoneyDonation({ amount: '', campaignId: '' });
            fetchDonations();
            alert('Monetary Donation Successful!');
        } catch (error) {
            alert('Error processing donation');
        }
    };

    const handleQuickDonate = (request) => {
        setItemDonation({ itemType: request.itemType, quantity: request.quantity });
        setActiveTab('item');
    };

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold">Donor Dashboard</h1>

            {/* Visible Requests Section */}
            <div className="bg-blue-50 p-6 rounded shadow border border-blue-200">
                <h2 className="text-xl font-bold mb-4 text-blue-800">Available Requests (Nearby)</h2>
                {requests.length === 0 ? (
                    <p className="text-gray-600">No requests found near your location.</p>
                ) : (
                    <div className="grid md:grid-cols-2 gap-4">
                        {requests.map(req => (
                            <div key={req._id} className="bg-white p-4 rounded shadow flex justify-between items-center">
                                <div>
                                    <h3 className="font-bold text-lg">{req.itemType}</h3>
                                    <p className="text-sm text-gray-600">{req.description}</p>
                                    <p className="text-sm font-semibold mt-1">Qty Needed: {req.quantity}</p>
                                    <div className="mt-2">
                                        <span className={`text-xs px-2 py-1 rounded font-bold uppercase ${req.type === 'monetary' ? 'bg-green-100 text-green-800' : 'bg-orange-100 text-orange-800'
                                            }`}>
                                            {req.type === 'monetary' ? 'Monetary (Global)' : 'Item Request (Local Pickup Required)'}
                                        </span>
                                    </div>
                                </div>
                                <button
                                    onClick={() => handleQuickDonate(req)}
                                    className="px-3 py-1 bg-blue-600 text-white text-sm rounded hover:bg-blue-700"
                                >
                                    Donate
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <div className="bg-white p-6 rounded shadow">
                <div className="flex space-x-4 mb-4 border-b">
                    <button onClick={() => setActiveTab('item')} className={`pb-2 ${activeTab === 'item' ? 'border-b-2 border-blue-500 font-bold' : ''}`}>Donate Items</button>
                    <button onClick={() => setActiveTab('money')} className={`pb-2 ${activeTab === 'money' ? 'border-b-2 border-blue-500 font-bold' : ''}`}>Donate Money</button>
                </div>

                {activeTab === 'item' ? (
                    <form onSubmit={handleItemSubmit} className="space-y-4">
                        <input
                            type="text" placeholder="Item Type (e.g. Rice, Water)"
                            value={itemDonation.itemType} onChange={(e) => setItemDonation({ ...itemDonation, itemType: e.target.value })}
                            className="w-full p-2 border rounded" required
                        />
                        <input
                            type="number" placeholder="Quantity"
                            value={itemDonation.quantity} onChange={(e) => setItemDonation({ ...itemDonation, quantity: e.target.value })}
                            className="w-full p-2 border rounded" required
                        />
                        <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">Donate Item</button>
                    </form>
                ) : (
                    <form onSubmit={handleMoneySubmit} className="space-y-4">
                        <input
                            type="number" placeholder="Amount (INR)"
                            value={moneyDonation.amount} onChange={(e) => setMoneyDonation({ ...moneyDonation, amount: e.target.value })}
                            className="w-full p-2 border rounded" required
                        />
                        <select
                            value={moneyDonation.campaignId} onChange={(e) => setMoneyDonation({ ...moneyDonation, campaignId: e.target.value })}
                            className="w-full p-2 border rounded"
                        >
                            <option value="">Select Campaign (Optional)</option>
                            {campaigns.map(c => (
                                <option key={c._id} value={c._id}>{c.title}</option>
                            ))}
                        </select>
                        <button type="submit" className="px-4 py-2 bg-green-600 text-white rounded">Pay & Donate</button>
                    </form>
                )}
            </div>

            <div className="bg-white p-6 rounded shadow">
                <h2 className="text-xl font-bold mb-4">My Donations</h2>
                <table className="min-w-full text-left">
                    <thead>
                        <tr className="border-b">
                            <th className="p-2">Type</th>
                            <th className="p-2">Item/Amount</th>
                            <th className="p-2">Status</th>
                            <th className="p-2">Date</th>
                        </tr>
                    </thead>
                    <tbody>
                        {donations.map(d => (
                            <tr key={d._id} className="border-b">
                                <td className="p-2 capitalize">{d.type}</td>
                                <td className="p-2">{d.type === 'item' ? `${d.itemType} (x${d.quantity})` : `₹${d.amount}`}</td>
                                <td className="p-2">
                                    <span className={`px-2 py-1 rounded text-xs ${d.status === 'matched' ? 'bg-purple-100 text-purple-800' :
                                        d.status === 'collected' ? 'bg-yellow-100 text-yellow-800' :
                                            d.status === 'delivered' ? 'bg-green-100 text-green-800' :
                                                'bg-gray-100 text-gray-800'
                                        }`}>
                                        {d.status.toUpperCase()}
                                    </span>
                                </td>
                                <td className="p-2">{new Date(d.createdAt).toLocaleDateString()}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default DonorDashboard;
