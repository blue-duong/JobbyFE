import { useState } from "react";
import {
  FiMenu,
  FiBarChart2,
  FiUsers,
  FiFolder,
  FiShoppingCart,
  FiFileText, // Add this import for blog icon
} from "react-icons/fi";
import { Outlet, Link, useLocation } from "react-router-dom";
import { User } from "../../Types/user";
import { useEffect } from "react";
import { API_GET_USERS } from "../../Service/UserAPI";
import { API_GET_JOBS } from "../../Service/JobAPI";
import { JobList_Response, JobAppliedList_Response } from "../../Types/job";
import { API_ALL_JOB_APPLIES, API_ALL_JOB_HIRED } from "../../Service/JobAPI";
import { API_GET_ALL_ORDERS} from "../../Service/OrderAPI";
import { Order } from "../../Types/order";
export interface HiredByDate {
  Date: string;   // định dạng "YYYY-MM-DD"
  Count: number;  // số lượt tuyển dụng trong ngày đó
}
const AdminLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const location = useLocation();
  const [users, setUsers] = useState<User[]>([]);
  const [jobs, setJobs] = useState<JobList_Response[]>([]);
  const [jobApplied, setJobApplied] = useState<JobAppliedList_Response[]>([]);
  const [jobHired, setJobHired] = useState<HiredByDate[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  useEffect(() => {
    const fetchData = async () => {
      try {
        const users = await API_GET_USERS() as User[];
        setUsers(users);
      } catch (error) {
        console.error("Error fetching Users:", error);
      }

    };
    fetchData();
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const fetchJobs = (await API_GET_JOBS({
          pageNumber: 0,
          pageSize: 6,
        })) as unknown as JobList_Response[];
        setJobs(fetchJobs);

      } catch (error) {
        console.error("Error fetching Users:", error);
      }

    };
    fetchData();
  }, []);
  useEffect(() => {
    const fetchData = async () => {
      try {
        const fetchJobApplied = (await API_ALL_JOB_APPLIES()) as unknown as JobAppliedList_Response[];
        setJobApplied(fetchJobApplied);
      } catch (error) {
        console.error("Error fetching Users:", error);
      }

    };
    fetchData();
  }, []);
  useEffect(() => {
    const fetchData = async () => {
      try {
        const fetchHiredCount = (await API_ALL_JOB_HIRED()) as unknown as HiredByDate[];
        setJobHired(fetchHiredCount);
      } catch (error) {
        console.error("Error fetching Users:", error);
      }

    };
    fetchData();
  }, []);
  useEffect(() => {
    const fetchData = async () => {
      try {
        const orders = await API_GET_ALL_ORDERS() as Order[];
        setOrders(orders);
      } catch (error) {
        console.error("Error fetching Users:", error);
      }

    };
    fetchData();
  }, []);

  return (
    <div className="flex h-screen bg-gray-100">
      <div
        className={`${isSidebarOpen ? "w-64" : "w-20"
          } bg-white shadow-lg transition-all duration-300`}
      >
        <div className="flex items-center justify-between p-4 border-b">
          <h2
            className={`${!isSidebarOpen && "hidden"
              } font-bold text-xl text-gray-800`}
          >
            Admin Panel
          </h2>
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="p-2 rounded-lg hover:bg-gray-100"
          >
            <FiMenu className="w-6 h-6" />
          </button>
        </div>

        <nav className="p-4">
          <ul className="space-y-2">
            <li>
              <Link
                to="/admin/dashboard"
                className={`flex items-center p-3 rounded-lg hover:bg-blue-50 hover:text-blue-600 
                                    ${location.pathname === "/admin/dashboard"
                    ? "bg-blue-50 text-blue-600"
                    : "text-gray-700"
                  }`}
              >
                <FiBarChart2 className="w-5 h-5" />
                <span className={`${!isSidebarOpen && "hidden"} ml-3`}>
                  Dashboard
                </span>
              </Link>
            </li>
            <li>
              <Link
                to="/admin/users"
                className={`flex items-center p-3 rounded-lg hover:bg-blue-50 hover:text-blue-600 
                                    ${location.pathname === "/admin/users"
                    ? "bg-blue-50 text-blue-600"
                    : "text-gray-700"
                  }`}
              >
                <FiUsers className="w-5 h-5" />
                <span className={`${!isSidebarOpen && "hidden"} ml-3`}>
                  Users
                </span>
              </Link>
            </li>
            <li>
              <Link
                to="/admin/jobs"
                className={`flex items-center p-3 rounded-lg hover:bg-blue-50 hover:text-blue-600 
                                    ${location.pathname === "/admin/jobs"
                    ? "bg-blue-50 text-blue-600"
                    : "text-gray-700"
                  }`}
              >
                <FiFolder className="w-5 h-5" />
                <span className={`${!isSidebarOpen && "hidden"} ml-3`}>
                  Jobs
                </span>
              </Link>
            </li>
            <li>
              <Link
                to="/admin/orders"
                className={`flex items-center p-3 rounded-lg hover:bg-blue-50 hover:text-blue-600 
                                    ${location.pathname === "/admin/orders"
                    ? "bg-blue-50 text-blue-600"
                    : "text-gray-700"
                  }`}
              >
                <FiShoppingCart className="w-5 h-5" />
                <span className={`${!isSidebarOpen && "hidden"} ml-3`}>
                  Orders
                </span>
              </Link>
            </li>
            <li>
              <Link
                to="/admin/blogs"
                className={`flex items-center p-3 rounded-lg hover:bg-blue-50 hover:text-blue-600 
                                    ${location.pathname === "/admin/blogs"
                    ? "bg-blue-50 text-blue-600"
                    : "text-gray-700"
                  }`}
              >
                <FiFileText className="w-5 h-5" />
                <span className={`${!isSidebarOpen && "hidden"} ml-3`}>
                  Blogs
                </span>
              </Link>
            </li>
          </ul>
        </nav>
      </div>
      <Outlet context={{ users, jobs, jobApplied,jobHired,orders }} />
    </div>
  );
};

export default AdminLayout;
