import { Route, Routes } from "react-router-dom";
import Page404 from "./Pages/Error";
import Home from "./Pages/Home";
import JobList from "./Pages/JobList";
import UserLayout from "./Layout/User";
import Login from "./Pages/Auth/Login";
import Register from "./Pages/Auth/Register";
import PostJob from "./Pages/PostJob";
import JobDetail from "./Pages/JobDetail";
import Profile from "./Pages/Profile";
import ManageJobs from "./Pages/ManageJob";
import JobServices from "./Pages/JobServices";
import OrderHistory from "./Pages/Order";
import PaymentSuccess from "./Pages/PaymentStatus/PaymentSuccess";
import PaymentFail from "./Pages/PaymentStatus/PaymentFail";
import ChatPage from "./Pages/Chat";
import AboutUs from "./Pages/AboutUs";
import Policy from "./Pages/Policy";
import Security from "./Pages/Security";
import DeleteAccountPage from "./Pages/DeleteAccount"
import SafetyStandardsPage from "./Pages/Policy/Satety";
import AdminLayout from "./Components/Admin/Layout";
import Dashboard from "./Pages/Admin/Dashboard";
import AdminUsers from "./Pages/Admin/Users";
import AdminPage404 from "./Pages/Admin/Page404";
import AdminJobs from "./Pages/Admin/Jobs";
import AdminOrders from "./Pages/Admin/Orders";
import Blogs from './Pages/Blogs';
import BlogDetail from './Pages/Blogs/BlogDetail';
import AdminBlogs from './Pages/Admin/Blogs';
import ProtectedAdminRoute from './Components/Admin/ProtectedAdminRoute';

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<UserLayout />}>
        <Route index element={<Home />} />
        <Route path="tim-cong-viec" element={<JobList />} />
        <Route path="login" element={<Login />} />
        <Route path="dang-tim-viec" element={<PostJob />} />
        <Route path="register" element={<Register />} />
        <Route path="job/:jobId" element={<JobDetail />} />
        <Route path="profile" element={<Profile />} />
        <Route path="my-posts" element={<ManageJobs />} />
        <Route path="dich-vu" element={<JobServices />} />
        <Route path="profile/:id" element={<Profile />} />
        <Route path="order-history" element={<OrderHistory />} />
        <Route path="payment-success" element={<PaymentSuccess />} />
        <Route path="payment-fail" element={<PaymentFail />} />
        <Route path="chat" element={<ChatPage />} />
        <Route path="ve-chung-toi" element={<AboutUs />} />
        <Route path="blogs" element={<Blogs />} />
        <Route path="blogs/:id" element={<BlogDetail />} />
        <Route path="*" element={<Page404 />} />
        <Route path="chinh-sach" element={<Policy />} />
        <Route path="bao-mat" element={<Security/>}/>
        <Route path="huong-dan-xoa-tai-khoan" element = {<DeleteAccountPage/>}/>
        <Route path="tieu-chuan-an-toan" element = {<SafetyStandardsPage/>}/>
      </Route>
      
      <Route element={<ProtectedAdminRoute />}>
        <Route path="/admin" element={<AdminLayout />}>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="users" element={<AdminUsers />} />
          <Route path="jobs" element={<AdminJobs />} />
          <Route path="orders" element={<AdminOrders />} />
          <Route path="blogs" element={<AdminBlogs />} />
          <Route path="*" element={<AdminPage404 />} />
        </Route>
      </Route>
    </Routes>
  );
};

export default App;
