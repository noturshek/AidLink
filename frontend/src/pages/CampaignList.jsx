import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';

const CampaignList = () => {
    const [campaigns, setCampaigns] = useState([]);

    useEffect(() => {
        fetchCampaigns();
    }, []);

    const fetchCampaigns = async () => {
        try {
            const { data } = await api.get('/campaigns');
            setCampaigns(data);
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div className="container mx-auto p-4">
            <h1 className="text-3xl font-bold mb-6 text-center">Active Relief Campaigns</h1>
            <div className="grid md:grid-cols-3 gap-6">
                {campaigns.map(campaign => (
                    <Link to={`/campaigns/${campaign._id}`} key={campaign._id} className="block">
                        <div className="bg-white p-6 rounded shadow hover:shadow-lg transition cursor-pointer border border-gray-200">
                            <h2 className="text-xl font-bold mb-2">{campaign.title}</h2>
                            <p className="text-gray-600 mb-4">{campaign.description.substring(0, 100)}...</p>

                            <div className="mb-2">
                                <span className="text-sm font-semibold text-gray-500">By: {campaign.corporateId?.name || 'Corporate Partner'}</span>
                            </div>

                            <div className="w-full bg-gray-200 rounded-full h-2.5 mb-2">
                                <div
                                    className="bg-blue-600 h-2.5 rounded-full"
                                    style={{ width: `${Math.min((campaign.raisedAmount / campaign.targetAmount) * 100, 100)}%` }}
                                ></div>
                            </div>

                            <div className="flex justify-between text-sm">
                                <span className="font-bold text-green-600">₹{campaign.raisedAmount} Raised</span>
                                <span className="text-gray-500">Goal: ₹{campaign.targetAmount}</span>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default CampaignList;
