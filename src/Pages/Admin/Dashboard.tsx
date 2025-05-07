import { FiUser, FiBarChart2, FiUsers, FiFolder } from 'react-icons/fi';
import { useOutletContext } from "react-router-dom";
import { User } from "../../Types/user";
import { JobList_Response, JobAppliedList_Response } from "../../Types/job";
import { PieChart, Pie, Cell, Legend, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from "recharts";
const COLORS = ["#2A3652", "#669d7a"]; // Tùy chỉnh màu sắc
import dayjs from "dayjs";
export interface HiredByDate {
    Date: string;   // định dạng "YYYY-MM-DD"
    Count: number;  // số lượt tuyển dụng trong ngày đó
}
type AdminContextType = {
    users: User[];
    jobs: JobList_Response[];
    jobApplied: JobAppliedList_Response[];
    jobHired: HiredByDate[];
};
type ApplyByDateChartProps = {
    applies: JobAppliedList_Response[]; // hoặc { ApplyDate: string }[]
};

const Dashboard = () => {
    const context = useOutletContext<AdminContextType>();
    const users = context?.users ?? [];
    const totalUsers = users.length;
    const jobs = context?.jobs ?? [];
    const totalJobs = jobs.length;
    const jobApplied = context?.jobApplied ?? [];
    const totalJobApplied = jobApplied.length;
    const employerCount = users.filter(u => u.UserType == 'Employer').length;
    const employeeCount = users.filter(u => u.UserType === "Employee").length;
    const jobHired = context?.jobHired ?? [];
    const totalHired = jobHired.reduce((sum, item) => sum + item.Count, 0);

    const countAppliesByDate = (applies: any[]) => {
        const grouped: Record<string, number> = {};

        applies.forEach((item) => {
            const date = dayjs(item.ApplyDate).format("YYYY-MM-DD");
            grouped[date] = (grouped[date] || 0) + 1;
        });

        // Convert to array
        return Object.entries(grouped).map(([date, count]) => ({ date, count }));
    };
    const ApplyByDateChart = ({ applies }: ApplyByDateChartProps) => {
        const data = countAppliesByDate(applies);

        return (
            <BarChart width={700} height={300} data={data}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="count" fill="#2A3652" name="Số lượt ứng tuyển" />
            </BarChart>
        );
    };
    const RolePieChart = () => {
        const data = [
            { name: "Employer", value: employerCount },
            { name: "Employee", value: employeeCount }
        ];

        return (
            <PieChart width={400} height={300}>
                <Pie
                    data={data}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    fill="#8884d8"
                    label
                >
                    {data.map((_, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                </Pie>
                <Tooltip />
                <Legend />
            </PieChart>
        );
    };
    const HiredChart = () => {
        return (
            <BarChart width={700} height={300} data={jobHired}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="Date" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="Count" fill="#2A3652" name="Số lượt tuyển dụng" />
            </BarChart>
        );
    };
    return (
        <div className="flex-1 overflow-auto">
            <header className="bg-white shadow-sm sticky top-0 z-10">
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
                        <p className="text-2xl font-semibold mt-2">{totalUsers}</p>
                        {/* <p className="text-green-500 text-sm mt-2">+36% from last month</p> */}
                    </div>

                    <div className="bg-white rounded-lg shadow-sm p-6">
                        <div className="flex items-center justify-between">
                            <h3 className="text-gray-500 text-sm">Total Jobs</h3>
                            <FiFolder className="w-5 h-5 text-purple-500" />
                        </div>
                        <p className="text-2xl font-semibold mt-2">{totalJobs}</p>
                        {/* <p className="text-green-500 text-sm mt-2">+50% from last month</p> */}
                    </div>

                    <div className="bg-white rounded-lg shadow-sm p-6">
                        <div className="flex items-center justify-between">
                            <h3 className="text-gray-500 text-sm">Total Job Apply</h3>
                            <FiBarChart2 className="w-5 h-5 text-green-500" />
                        </div>
                        <p className="text-2xl font-semibold mt-2">{totalJobApplied}</p>
                        {/* <p className="text-red-500 text-sm mt-2">-3% from last month</p> */}
                    </div>

                    <div className="bg-white rounded-lg shadow-sm p-6">
                        <div className="flex items-center justify-between">
                            <h3 className="text-gray-500 text-sm">Total Job Hire</h3>
                            <FiBarChart2 className="w-5 h-5 text-yellow-500" />
                        </div>
                        <p className="text-2xl font-semibold mt-2">{totalHired}</p>
                        {/* <p className="text-green-500 text-sm mt-2">+4% from last month</p> */}
                    </div>
                </div>

                {/* Recent Activity Section */}
                <div className="bg-white rounded-lg shadow-sm p-6">
                    <h2 className="text-lg font-semibold mb-4">Thống kê</h2>

                    {/* Hàng 1: 2 biểu đồ nhỏ nằm cạnh nhau */}
                    <div className="flex gap-6 mb-6">
                        <div className="bg-white rounded-lg shadow-sm p-6">
                            <RolePieChart />
                        </div>
                        <div className="bg-white rounded-lg shadow-sm p-6">
                            <ApplyByDateChart applies={jobApplied} />
                        </div>
                    </div>

                    {/* Hàng 2: Biểu đồ lớn nằm riêng */}
                    <div className="bg-white rounded-lg shadow-sm p-6 flex  justify-center">
                        <HiredChart />
                    </div>
                </div>

            </main>
        </div>
    );
};

export default Dashboard;



