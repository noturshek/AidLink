import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Register = () => {
    const [formData, setFormData] = useState({
        name: '', email: '', password: '', role: 'donor', city: '', pincode: ''
    });
    const { register } = useAuth();
    const navigate = useNavigate();
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await register(formData);
            navigate('/dashboard');
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed');
        }
    };

    return (
        <div className="container mx-auto px-4 py-8 pt-24 max-w-md">
            <div className="p-6 bg-white rounded shadow-md">
                <h2 className="text-2xl font-bold mb-4">Register</h2>
                {error && <p className="text-red-500 mb-4">{error}</p>}
                <form onSubmit={handleSubmit} className="space-y-4">
                    <input
                        type="text" placeholder="Name"
                        value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full p-2 border rounded" required
                    />
                    <input
                        type="email" placeholder="Email"
                        value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full p-2 border rounded" required
                    />
                    <input
                        type="password" placeholder="Password"
                        value={formData.password} onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                        className="w-full p-2 border rounded" required
                    />
                    <select
                        value={formData.role} onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                        className="w-full p-2 border rounded"
                    >
                        <option value="donor">Donor</option>
                        <option value="ngo">NGO / Relief Center</option>
                        <option value="corporate">Corporate Sponsor</option>
                        <option value="admin">Admin</option>
                    </select>
                    <input
                        type="text" placeholder="City"
                        value={formData.city} onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        className="w-full p-2 border rounded" required
                    />
                    <input
                        type="text" placeholder="Pincode"
                        value={formData.pincode} onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                        className="w-full p-2 border rounded" required
                    />
                    <button type="submit" className="w-full bg-green-600 text-white py-2 rounded">Register</button>
                </form>
            </div>
        </div>
    );
};

export default Register;
