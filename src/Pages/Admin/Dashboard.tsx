import { FiUser, FiBarChart2, FiUsers, FiFolder } from 'react-icons/fi';

const Dashboard = () => {
    return (
        <div className="flex-1 overflow-auto">
            <header className="bg-white shadow-sm sticky top-0">
                <div className="flex items-center justify-between px-6 py-4">
                    <h1 className="text-2xl font-semibold text-gray-800">Dashboard Overview</h1>
                    <div className="flex items-center space-x-4">
                        <button className="p-2 rounded-full hover:bg-gray-100">
                            <FiUser className="w-6 h-6" />
                        </button>
                    </div>
                </div>
            </header>

            <main className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
                    {/* Stats Cards */}
                    <div className="bg-white rounded-lg shadow-sm p-6">
                        <div className="flex items-center justify-between">
                            <h3 className="text-gray-500 text-sm">Total Users</h3>
                            <FiUsers className="w-5 h-5 text-blue-500" />
                        </div>
                        <p className="text-2xl font-semibold mt-2">1,234</p>
                        <p className="text-green-500 text-sm mt-2">+12% from last month</p>
                    </div>

                    <div className="bg-white rounded-lg shadow-sm p-6">
                        <div className="flex items-center justify-between">
                            <h3 className="text-gray-500 text-sm">Active Projects</h3>
                            <FiFolder className="w-5 h-5 text-purple-500" />
                        </div>
                        <p className="text-2xl font-semibold mt-2">42</p>
                        <p className="text-green-500 text-sm mt-2">+7% from last month</p>
                    </div>

                    <div className="bg-white rounded-lg shadow-sm p-6">
                        <div className="flex items-center justify-between">
                            <h3 className="text-gray-500 text-sm">Total Revenue</h3>
                            <FiBarChart2 className="w-5 h-5 text-green-500" />
                        </div>
                        <p className="text-2xl font-semibold mt-2">$52,000</p>
                        <p className="text-red-500 text-sm mt-2">-3% from last month</p>
                    </div>

                    <div className="bg-white rounded-lg shadow-sm p-6">
                        <div className="flex items-center justify-between">
                            <h3 className="text-gray-500 text-sm">Tasks Complete</h3>
                            <FiBarChart2 className="w-5 h-5 text-yellow-500" />
                        </div>
                        <p className="text-2xl font-semibold mt-2">89%</p>
                        <p className="text-green-500 text-sm mt-2">+4% from last month</p>
                    </div>
                </div>

                {/* Recent Activity Section */}
                <div className="bg-white rounded-lg shadow-sm p-6">
                    <h2 className="text-lg font-semibold mb-4">Recent Activity</h2>
                    <div className="space-y-4">
                        {[1, 2, 3, 4, 5].map((item) => (
                            <div key={item} className="flex items-center p-4 border-b last:border-b-0">
                                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center mr-4">
                                    <FiUser className="w-5 h-5 text-blue-500" />
                                </div>
                                <div>
                                    <p className="text-sm font-medium">New user registered</p>
                                    <p className="text-xs text-gray-500">2 hours ago</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Dashboard;
