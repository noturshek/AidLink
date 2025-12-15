import { Link } from 'react-router-dom';

const Landing = () => {
    return (
        <div className="font-sans text-gray-900">
            {/* 1. HERO SECTION */}
            <section className="relative bg-gradient-to-br from-blue-900 to-indigo-800 text-white min-h-screen flex items-center pt-20">
                <div className="absolute inset-0 bg-black opacity-40"></div>
                <div className="container mx-auto px-6 relative z-10 text-center md:text-left">
                    <div className="md:w-2/3">
                        <span className="inline-block py-1 px-3 rounded-full bg-blue-500 bg-opacity-30 text-blue-100 text-sm font-semibold mb-6 border border-blue-400">
                            Disaster Relief Platform
                        </span>
                        <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-6">
                            Connecting <span className="text-blue-300">Hope</span> to Real Needs.
                        </h1>
                        <p className="text-xl md:text-2xl text-gray-200 mb-10 leading-relaxed font-light">
                            AidLink bridges the gap between generous hearts and urgent disaster requirements through smart matching, transparency, and AI prediction.
                        </p>
                        <div className="flex flex-col md:flex-row gap-4">
                            <Link to="/register" className="px-8 py-4 bg-blue-500 hover:bg-blue-600 text-white rounded-lg text-lg font-bold transition shadow-xl transform hover:-translate-y-1">
                                Start Donating
                            </Link>
                            <Link to="/register" className="px-8 py-4 bg-white text-gray-900 hover:bg-gray-100 rounded-lg text-lg font-bold transition shadow-xl">
                                Join as NGO / Corporate
                            </Link>
                        </div>

                        <div className="mt-12 flex items-center space-x-8 text-gray-300 text-sm font-medium">
                            <div className="flex items-center">
                                <span className="bg-green-500 w-2 h-2 rounded-full mr-2"></span>
                                Real-time Tracking
                            </div>
                            <div className="flex items-center">
                                <span className="bg-blue-400 w-2 h-2 rounded-full mr-2"></span>
                                AI Need Prediction
                            </div>
                            <div className="flex items-center">
                                <span className="bg-yellow-400 w-2 h-2 rounded-full mr-2"></span>
                                Verified NGOs
                            </div>
                        </div>
                    </div>
                </div>
                {/* Decorative Shapes */}
                <div className="absolute bottom-0 right-0 w-1/3 h-full bg-gradient-to-l from-white opacity-5 pointer-events-none skew-x-12"></div>
            </section>

            {/* 2. STATS SECTION (Trust Building) */}
            <section className="py-10 bg-white border-b shadow-sm -mt-10 relative z-20 container mx-auto rounded-lg grid grid-cols-2 md:grid-cols-4 gap-8 divide-x text-center">
                <div>
                    <h3 className="text-4xl font-bold text-blue-600">500+</h3>
                    <p className="text-gray-500 text-sm mt-1 uppercase tracking-wide">Donations Matched</p>
                </div>
                <div>
                    <h3 className="text-4xl font-bold text-blue-600">50+</h3>
                    <p className="text-gray-500 text-sm mt-1 uppercase tracking-wide">NGOs Onboarded</p>
                </div>
                <div>
                    <h3 className="text-4xl font-bold text-blue-600">₹10M+</h3>
                    <p className="text-gray-500 text-sm mt-1 uppercase tracking-wide">Funds Raised</p>
                </div>
                <div>
                    <h3 className="text-4xl font-bold text-blue-600">24/7</h3>
                    <p className="text-gray-500 text-sm mt-1 uppercase tracking-wide">Support Active</p>
                </div>
            </section>

            {/* 3. PROBLEM SECTION */}
            <section className="py-24 bg-gray-50">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Why AidLink?</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto">Disasters bring chaos. Traditional relief efforts often face coordination gaps that delay help where it's needed most.</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {/* Card 1 */}
                        <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition">
                            <div className="w-14 h-14 bg-red-100 rounded-full flex items-center justify-center mb-6">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold mb-3">The Problem: Chaos</h3>
                            <p className="text-gray-600 leading-relaxed">
                                Unverified requests and lack of coordination lead to piled-up clothes where food is needed, and vice versa.
                            </p>
                        </div>
                        {/* Card 2 */}
                        <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition">
                            <div className="w-14 h-14 bg-orange-100 rounded-full flex items-center justify-center mb-6">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold mb-3">The Gap: Speed</h3>
                            <p className="text-gray-600 leading-relaxed">
                                Manual matching of donors to relief centers is slow. Every minute lost during a disaster costs lives.
                            </p>
                        </div>
                        {/* Card 3 */}
                        <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition">
                            <div className="w-14 h-14 bg-purple-100 rounded-full flex items-center justify-center mb-6">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold mb-3">The Fix: Precision</h3>
                            <p className="text-gray-600 leading-relaxed">
                                AidLink ensures the right resource reaches the right place at the right time using smart algorithms.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* 4. SOLUTION / FEATURES */}
            <section className="py-24 bg-white">
                <div className="container mx-auto px-6">
                    <div className="flex flex-col md:flex-row items-center gap-16">
                        <div className="md:w-1/2">
                            <h2 className="text-4xl font-bold mb-6 text-gray-900">Capabilities that Save Lives</h2>
                            <p className="text-gray-600 text-lg mb-8">
                                We went beyond basic donation pages. AidLink is a full-stack logistics and prediction suite for disaster management.
                            </p>

                            <ul className="space-y-4">
                                {[
                                    "Algorithm-based Donor-NGO Matching",
                                    "In-Kind and Monetary Donation Channels",
                                    "Corporate Sponsored Campaigns",
                                    "AI-Driven High Need Zone Prediction",
                                    "End-to-End Transparency Dashboard"
                                ].map((item, i) => (
                                    <li key={i} className="flex items-center text-gray-700 font-medium">
                                        <svg className="w-6 h-6 text-green-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                                        {item}
                                    </li>
                                ))}
                            </ul>

                            <div className="mt-10">
                                <Link to="/register" className="text-blue-600 font-bold hover:underline inline-flex items-center">
                                    Explore Features
                                    <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
                                </Link>
                            </div>
                        </div>
                        <div className="md:w-1/2 grid grid-cols-2 gap-4">
                            <div className="space-y-4">
                                <div className="bg-blue-50 p-6 rounded-xl h-40 flex flex-col justify-center">
                                    <span className="text-3xl">🤝</span>
                                    <span className="font-bold mt-2 block">Matching</span>
                                </div>
                                <div className="bg-indigo-50 p-6 rounded-xl h-48 flex flex-col justify-center">
                                    <span className="text-3xl">🤖</span>
                                    <span className="font-bold mt-2 block">AI Prediction</span>
                                </div>
                            </div>
                            <div className="space-y-4 pt-8">
                                <div className="bg-green-50 p-6 rounded-xl h-48 flex flex-col justify-center">
                                    <span className="text-3xl">📦</span>
                                    <span className="font-bold mt-2 block">Inventory</span>
                                </div>
                                <div className="bg-orange-50 p-6 rounded-xl h-40 flex flex-col justify-center">
                                    <span className="text-3xl">📊</span>
                                    <span className="font-bold mt-2 block">Analytics</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 5. HOW IT WORKS */}
            <section className="py-24 bg-gray-900 text-white">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-16">
                        <span className="text-blue-400 font-bold tracking-wider uppercase text-sm">Workflow</span>
                        <h2 className="text-3xl md:text-4xl font-bold mt-2">How AidLink Works</h2>
                    </div>

                    <div className="flex flex-col md:flex-row justify-between items-center relative">
                        {/* Connecting Line (Desktop) */}
                        <div className="hidden md:block absolute top-1/2 left-0 w-full h-1 bg-gray-700 -z-10 transform -translate-y-1/2"></div>

                        {[
                            { step: "01", title: "Join", desc: "Register as Donor, NGO or Corporate." },
                            { step: "02", title: "Action", desc: "Donors give, NGOs request items." },
                            { step: "03", title: "Match", desc: "System auto-links needs to supplies." },
                            { step: "04", title: "Track", desc: "Monitor status till delivery." }
                        ].map((item, idx) => (
                            <div key={idx} className="bg-gray-800 p-8 rounded-xl w-full md:w-64 text-center border border-gray-700 hover:border-blue-500 transition mb-6 md:mb-0 relative z-10">
                                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                                    {item.step}
                                </div>
                                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                                <p className="text-gray-400 text-sm">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 6. CALL TO ACTION */}
            <section className="py-24 bg-blue-600 text-white text-center">
                <div className="container mx-auto px-6">
                    <h2 className="text-3xl md:text-5xl font-bold mb-6">Ready to Make an Impact?</h2>
                    <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
                        Join hundreds of volunteers and organizations streamlining disaster relief today.
                    </p>
                    <Link to="/register" className="inline-block bg-white text-blue-600 font-bold text-lg px-10 py-4 rounded-full shadow-lg hover:bg-gray-100 transition transform hover:scale-105">
                        Get Started Now
                    </Link>
                </div>
            </section>

            {/* 7. FOOTER */}
            <footer className="bg-gray-900 text-gray-400 py-12 border-t border-gray-800">
                <div className="container mx-auto px-6 text-center md:text-left">
                    <div className="grid md:grid-cols-4 gap-8">
                        <div className="col-span-1 md:col-span-2">
                            <h3 className="text-2xl font-bold text-white mb-4">AidLink</h3>
                            <p className="mb-4">
                                A Final-Year Academic Project demonstrating full-stack capabilities in Disaster Management.
                            </p>
                        </div>
                        <div>
                            <h4 className="text-white font-bold mb-4">Quick Links</h4>
                            <ul className="space-y-2">
                                <li><Link to="/" className="hover:text-white">Home</Link></li>
                                <li><Link to="/login" className="hover:text-white">Login</Link></li>
                                <li><Link to="/register" className="hover:text-white">Register</Link></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="text-white font-bold mb-4">Tech Provided By</h4>
                            <ul className="space-y-2">
                                <li>React & Node.js</li>
                                <li>MongoDB</li>
                                <li>Tailwind CSS</li>
                            </ul>
                        </div>
                    </div>
                    <div className="border-t border-gray-800 mt-12 pt-8 text-center text-sm">
                        &copy; {new Date().getFullYear()} AidLink Project. All rights reserved.
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Landing;
