import React, { useEffect, useState } from "react";
import {
  API_GET_USER_PROFILE,
  API_GET_EMPLOYEE_INFO,
  API_GET_EMPLOYER_INFO,
  API_UPDATE_EMPLOYER,
  API_UPDATE_EMPLOYEE,
} from "../../Service/UserAPI";
import { API_GET_MY_APPLIED_JOBS, API_DELETE_APPLIED_JOB } from "../../Service/JobAPI";
import { useNavigate, useParams } from "react-router-dom";
import { ProfileUser, defaultProfile } from "../../Types/user";
import { JobAppliedList_Response } from "../../Types/job";
import dayjs from "dayjs";
import { JobType } from "../../Types/constant";
import { useError } from "../../Context/ErrorProvider";
import Carousel from "../../Components/Carousel/carousel";
const Profile: React.FC = () => {
  const { setError } = useError();
  const { id } = useParams<{ id?: string }>();
  const [profile, setProfile] = useState<ProfileUser | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [employeeData, setEmployeeData] = useState<ProfileUser>(defaultProfile);
  const [, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("personal");
  const [appliedJobs, setAppliedJobs] = useState<JobAppliedList_Response[]>([]);
  const [hiredJobs, setHiredJobs] = useState<JobAppliedList_Response[]>([]);
  const tabs = [
    { id: "personal", label: "Thông tin cá nhân" },
    { id: "applied", label: "Việc làm đã ứng tuyển" },
    { id: "approved", label: "Việc làm đã được tuyển" },
    { id: "reviews", label: "Đánh giá" },
  ];

  // const userType = JSON.parse(localStorage.getItem("User") || "{}").UserType;
  const [userType, setUserType] = useState<"Employee" | "Employer" | null>(
    null
  );
  const navigate = useNavigate();
  const loggedInUserId = JSON.parse(
    localStorage.getItem("User") || "{}"
  ).UserId;

  useEffect(() => {

    const fetchProfile = async () => {
      try {
        const userProfileData: ProfileUser = await API_GET_USER_PROFILE(
          id ? Number(id) : undefined
        );
        setProfile(userProfileData);
        console.log({ userProfileData })

        // Dựa trên dữ liệu trả về, xác định userType
        // if ("employer" in userProfileData) {
        //   setUserType("Employee");
        // } else {
        //   setUserType("Employer");
        // }
        if (userProfileData?.UserType === 'Employee') {
          setUserType("Employee");
        } else {
          setUserType("Employer");
        }
      } catch (error) {
        console.error("Error fetching profile:", error);
        setError("Không tìm thấy thông tin người dùng");
      }
    };
    fetchProfile();


  }, [id, userType]);

  useEffect(() => {
    if (tabActions[activeTab]) {
      tabActions[activeTab](); // Gọi hàm tương ứng với tab đang active
    }
  }, [activeTab]);

  // useEffect(() => {
  //   const fetchProfile = async () => {
  //     try {
  //       if (userType === "Employee") {
  //         const employeeData: Profile = id
  //           ? await API_GET_EMPLOYEE_INFO(Number(id))
  //           : await API_GET_USER_PROFILE();
  //         setProfile(employeeData);
  //         setEmployeeData(employeeData);
  //       } else if (userType === "Employer") {
  //         const employerData: Profile = id
  //           ? await API_GET_EMPLOYER_INFO(Number(id))
  //           : await API_GET_USER_PROFILE();
  //         setProfile(employerData);
  //       }
  //     } catch (error) {
  //       console.error("Error fetching profile:", error);
  //     }
  //   };
  //   fetchProfile();
  // }, [id, userType]);
  const fetchAppliedJobs = async () => {
    try {
      const fetchJobs = (await API_GET_MY_APPLIED_JOBS({ success: 'Pending' })) as JobAppliedList_Response[];

      if (fetchJobs) {
        setAppliedJobs(fetchJobs);
      }


      // Dựa trên dữ liệu trả về, xác định userType
      // if ("employer" in userProfileData) {
      //   setUserType("Employee");
      // } else {
      //   setUserType("Employer");
      // }

    } catch (error) {
      console.error("Error fetching jobs:", error);
    }
  };
  const fetchHiredJobs = async () => {
    try {
      const fetchHiredJobs = (await API_GET_MY_APPLIED_JOBS({ success: 'Accepted' })) as JobAppliedList_Response[];

      if (fetchHiredJobs) {
        setHiredJobs(fetchHiredJobs)
      }


      // Dựa trên dữ liệu trả về, xác định userType
      // if ("employer" in userProfileData) {
      //   setUserType("Employee");
      // } else {
      //   setUserType("Employer");
      // }

    } catch (error) {
      console.error("Error fetching jobs:", error);
    }
  };
  const handleUnapplyJob = async (jobAppliedId: number) => {
    if (!jobAppliedId) {
      console.error("Lỗi: jobAppliedId không hợp lệ");
      alert("Có lỗi xảy ra, vui lòng thử lại!");
      return;
    }

    try {
      API_DELETE_APPLIED_JOB(jobAppliedId);

      // Cập nhật lại danh sách appliedJobs sau khi huỷ thành công
      setAppliedJobs((prevJobs) => prevJobs.filter(job => job.JobApplyId !== jobAppliedId));

      alert("Bạn đã huỷ ứng tuyển thành công!");
    } catch (error) {
      console.error("Lỗi huỷ ứng tuyển:", error);
      alert("Có lỗi xảy ra khi huỷ ứng tuyển, vui lòng thử lại.");
    }
  };

  const handlePersonalTab = () => {
    console.log("Xử lý tab Thông tin cá nhân");
  };

  const handleAppliedTab = () => {
    fetchAppliedJobs();
    console.log(appliedJobs)
  };

  const handleApprovedTab = () => {
    fetchHiredJobs();
    console.log(hiredJobs)
  };

  const handleReviewsTab = () => {
    console.log("Xử lý tab Đánh giá");
  };

  const tabActions: Record<string, () => void> = {
    personal: handlePersonalTab,
    applied: handleAppliedTab,
    approved: handleApprovedTab,
    reviews: handleReviewsTab,
  };
  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    if (userType === "Employee") {
      setEmployeeData((prev) => ({
        ...prev,
        [name]: value,
      }));
    } else if (userType === "Employer" && profile) {
      setProfile((prev) => {
        if (!prev) return prev;
        return {
          ...prev,
          [name]: value,
        };
      });
    }
  };
  const handleViewDetails = (jobId: number) => {
    navigate(`/job/${jobId}`);
  };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const formData = new FormData();

      // Prepare form data based on user type
      if (userType === "Employee") {
        // Append only non-null and defined employee fields to formData
        Object.entries(employeeData).forEach(([key, value]) => {
          if (value !== null && value !== undefined) {
            formData.append(key, value as Blob);
          }
        });
        // Call the employee update API
        await API_UPDATE_EMPLOYEE(formData);
      } else if (userType === "Employer" && profile) {
        // Append only non-null and defined employer fields to formData
        Object.entries(profile).forEach(([key, value]) => {
          if (value !== null && value !== undefined) {
            formData.append(key, value as Blob);
          }
        });
        // Call the employer update API
        await API_UPDATE_EMPLOYER(formData);
      }

      // Re-fetch the updated profile to display updated information
      const updatedProfile: ProfileUser = id
        ? userType === "Employee"
          ? await API_GET_EMPLOYEE_INFO(Number(id))
          : await API_GET_EMPLOYER_INFO(Number(id))
        : await API_GET_USER_PROFILE();

      // Set profile and employee data with updated information
      setProfile(updatedProfile);
      if (userType === "Employee") {
        setEmployeeData(updatedProfile as ProfileUser);
      }
      setIsEditing(false); // Exit editing mode
    } catch (error) {
      console.error("Error updating profile:", error);
    } finally {
      setLoading(false);
    }
  };
  const renderEmployeeDetails = (profile: ProfileUser) => (
    <div className="space-y-6">
      <div className="bg-white p-4 rounded-lg shadow-md">
        <h3 className="text-xl font-semibold text-gray-800">Skills</h3>
        {isEditing ? (
          <textarea
            name="Skills"
            value={employeeData.employee?.Skills}
            onChange={handleInputChange}
            className="w-full border p-2 rounded"
          />
        ) : (
          <p className="text-gray-600">{profile.employee?.Skills}</p>
        )}
      </div>
      <div className="bg-white p-4 rounded-lg shadow-md">
        <h3 className="text-xl font-semibold text-gray-800">Education</h3>
        {isEditing ? (
          <textarea
            name="Education"
            value={employeeData.employee?.Education}
            onChange={handleInputChange}
            className="w-full border p-2 rounded"
          />
        ) : (
          <p className="text-gray-600">{profile.employee?.Education}</p>
        )}
      </div>
      <div className="bg-white p-4 rounded-lg shadow-md">
        <h3 className="text-xl font-semibold text-gray-800">Phone</h3>
        {isEditing ? (
          <input
            type="text"
            name="Phone"
            value={employeeData.employee?.Phone}
            onChange={handleInputChange}
            className="w-full border p-2 rounded"
          />
        ) : (
          <p className="text-gray-600">{profile.Phone}</p>
        )}
      </div>
    </div>
  );

  const renderEmployerDetails = (profile: ProfileUser) => (
    <div className="space-y-6">
      <div className="bg-white p-4 rounded-lg shadow-md">
        <h3 className="text-xl font-semibold text-gray-800">Company Name</h3>
        {isEditing ? (
          <input
            type="text"
            name="CompanyName"
            value={profile.employer?.CompanyName}
            onChange={handleInputChange}
            className="w-full border p-2 rounded"
          />
        ) : (
          <p className="text-gray-600">{profile.employer?.CompanyName}</p>
        )}
      </div>
      <div className="bg-white p-4 rounded-lg shadow-md">
        <h3 className="text-xl font-semibold text-gray-800">Description</h3>
        {isEditing ? (
          <textarea
            name="Description"
            value={profile.employer?.Description}
            onChange={handleInputChange}
            className="w-full border p-2 rounded"
          />
        ) : (
          <p className="text-gray-600">{profile.employer?.Description}</p>
        )}
      </div>
    </div>
  );

  const renderAppliedJobs = () => {
    if (!appliedJobs.length) {
      return <p className="text-gray-500 text-center">Chưa có công việc nào được ứng tuyển.</p>;
    }
    console.log(appliedJobs)
    appliedJobs.map((job) => { console.log(job) })
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
        {appliedJobs.map((job) => (
          <div
            key={job.JobApplyId}
            className="bg-white p-4 border rounded-lg shadow hover:shadow-lg transition-shadow h-full flex justify-between items-center"
          >
            {/* Thông tin công việc (Bên trái) */}
            <div className="flex-1 pr-4">
              <h2 className="text-xl font-bold">{job.JobTitle}</h2>
              <span
                className={`inline-block px-3 py-1 rounded-full text-xs ${job.JobDetail.JobType === JobType.FullTime
                    ? "bg-green-500 text-white"
                    : "bg-yellow-500 text-white"
                  }`}
              >
                {job.JobDetail.JobType}
              </span>
              <p className="text-gray-500 mb-2">
                Lương: {job.JobSalary?.toLocaleString("en-US")} VND
              </p>
              <p className="text-gray-500 mb-2">Địa điểm: {job.JobDetail.Location}</p>

              <div className="flex flex-row mt-2">
                {dayjs(job.JobDetail.DateFrom).isSame(job.JobDetail.DateTo, "day") ? (
                  <p className="text-gray-500">
                    Thời gian: {dayjs(job.JobDetail.DateFrom).format("DD/MM/YYYY")}
                  </p>
                ) : (
                  <>
                    <p className="text-gray-500">
                      Thời gian: {dayjs(job.JobDetail.DateFrom).format("DD/MM/YYYY")}
                    </p>
                    <span className="text-gray-500 mx-2">-</span>
                    <p className="text-gray-500">
                      {dayjs(job.JobDetail.DateTo).format("DD/MM/YYYY")}
                    </p>
                  </>
                )}
              </div>
            </div>

            {/* Cột chứa các nút (Bên phải) */}
            <div className="flex flex-col gap-2">
              <button
                className="bg-gray-200 text-gray-800 px-4 py-2 rounded-lg hover:bg-gray-300"
                onClick={() => handleViewDetails(job.JobId)}
              >
                Xem chi tiết
              </button>
              <button
                className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
                onClick={() => handleUnapplyJob(job.JobApplyId)}
              >
                Hủy ứng tuyển
              </button>
            </div>
          </div>
        ))}
      </div>

    );
  };
  const renderHiredJobs = () => {
    if (!hiredJobs.length) {
      return <p className="text-gray-500 text-center">Chưa có công việc nào được tuyển.</p>;
    }
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
        {hiredJobs.map((job) => (
          <div
            key={job.JobApplyId}
            className="bg-white p-4 border rounded-lg shadow hover:shadow-lg transition-shadow h-full flex justify-between items-center"
          >
            {/* Thông tin công việc (Bên trái) */}
            <div className="flex-1 pr-4">
              <h2 className="text-xl font-bold">{job.JobTitle}</h2>
              <span
                className={`inline-block px-3 py-1 rounded-full text-xs ${job.JobDetail.JobType === JobType.FullTime
                    ? "bg-green-500 text-white"
                    : "bg-yellow-500 text-white"
                  }`}
              >
                {job.JobDetail.JobType}
              </span>
              <p className="text-gray-500 mb-2">
                Lương: {job.JobSalary?.toLocaleString("en-US")} VND
              </p>
              <p className="text-gray-500 mb-2">Địa điểm: {job.JobDetail.Location}</p>

              <div className="flex flex-row mt-2">
                {dayjs(job.JobDetail.DateFrom).isSame(job.JobDetail.DateTo, "day") ? (
                  <p className="text-gray-500">
                    Thời gian: {dayjs(job.JobDetail.DateFrom).format("DD/MM/YYYY")}
                  </p>
                ) : (
                  <>
                    <p className="text-gray-500">
                      Thời gian: {dayjs(job.JobDetail.DateFrom).format("DD/MM/YYYY")}
                    </p>
                    <span className="text-gray-500 mx-2">-</span>
                    <p className="text-gray-500">
                      {dayjs(job.JobDetail.DateTo).format("DD/MM/YYYY")}
                    </p>
                  </>
                )}
              </div>
            </div>

            {/* Cột chứa các nút (Bên phải) */}
            <div className="flex flex-col gap-2">
              <button
                className="bg-gray-200 text-gray-800 px-4 py-2 rounded-lg hover:bg-gray-300"
                onClick={() => handleViewDetails(job.JobId)}
              >
                Xem chi tiết
              </button>
            </div>
          </div>
        ))}
      </div>

    );
  };
  return (
    <div className="pt-20 min-h-screen flex flex-col items-center bg-gray-100">
      {profile && (
        <>
  
          <div className="relative w-full max-w-5xl">
            <img
              src={
                "https://images.pexels.com/photos/1029604/pexels-photo-1029604.jpeg?auto=compress&cs=tinysrgb&w=600"
              }
              alt="Cover"
              className="w-full h-60 object-cover rounded-t-lg"
            />
          </div>
          {/* Avatar and Profile Info Section */}
          <div className="relative -mt-16 w-full max-w-5xl bg-white p-6 rounded-b-lg shadow-lg">
            <div className="relative lg:flex  items-center space-x-4">
              <div className="relative w-32 h-48">
                <img
                  src={
                    "https://i.pinimg.com/236x/5e/e0/82/5ee082781b8c41406a2a50a0f32d6aa6.jpg"
                  }
                  alt="Avatar"
                  className="w-32 h-48 rounded-xl border-4 border-white object-cover"
                />

              </div>
              <div className="flex-1">
                <h1 className="text-2xl font-bold">
                  {userType === "Employer"
                    ? (profile as ProfileUser)?.employer?.Name
                    : `${(profile as ProfileUser)?.employee?.FirstName} ${(profile as ProfileUser)?.employee?.LastName
                    }`}
                </h1>

                {/* <p className="bg-gray-100 rounded-l h-auto min-h-40 mt-6 p-2 text-gray-700 shadow-md overflow-hidden text-ellipsis line-clamp-5 text-sm sm:text-base md:text-md lg:text-md">
            </p> */}
                {isEditing ? (
                  <textarea
                    name="Description"
                    value={employeeData.employee?.Description}
                    onChange={handleInputChange}
                    className="bg-gray-100 rounded-l h-auto min-h-40 w-full mt-6 p-2 text-gray-700 shadow-md overflow-hidden text-ellipsis line-clamp-5 text-sm sm:text-base md:text-md lg:text-md"
                  />
                ) : (
                  <div className="bg-gray-100 rounded-l h-auto min-h-40 mt-6 p-2 text-gray-700 shadow-md overflow-hidden text-ellipsis line-clamp-5 text-sm sm:text-base md:text-md lg:text-md">{profile.employee?.Description}</div>
                )}
                <div className="flex justify-end">
                  {!id || id == loggedInUserId ? (
                    <button
                      className="bg-blue-500 text-white h-8 px-4 rounded m-4 text-sm sm:text-base md:text-md lg:text-md"
                      onClick={isEditing ? handleSubmit : () => setIsEditing(true)}
                    >
                      {isEditing ? "Lưu thay đổi" : "Chỉnh sửa hồ sơ"}
                    </button>
                  ) : (
                    <button
                      className="bg-green-500 text-white px-4 py-2 rounded m-4 text-sm sm:text-base md:text-md lg:text-md"
                      onClick={() => navigate(`/chat/${id}`)}
                    >
                      Nhắn tin
                    </button>
                  )}
                </div>
              </div>
              <div className="flex flex-col items-center gap-y-2">
                <h1 className="text-2l font-bold">Điểm đánh giá</h1>
                <div className="bg-gray-100 rounded-l w-20 h-20 text-green-500 text-4xl shadow-md flex items-center justify-center">
                  5.0
                </div>
              </div>
              {userType === "Employee" && (
                <div>
                  <div>
                    <h4 className="p-2"> Kinh nghiệm làm việc</h4>

                    {isEditing ? (
                      <textarea
                        name="Experience"
                        value={employeeData.employee?.Experience}
                        onChange={handleInputChange}
                        className="bg-gray-100 rounded-l w-60 h-6 text-gray-500 text-sm shadow-md pl-4 overflow-hidden"
                      />
                    ) : (
                      <div className="bg-gray-100 rounded-l w-60 h-6 text-gray-500 text-sm shadow-md pl-4 overflow-hidden">{profile.employee?.Experience}</div>
                    )}
                  </div>
                  <div >
                    <h4 className="p-2"> Công việc mong muốn</h4>

                    {isEditing ? (
                      <textarea
                        name="Interest"
                        value={employeeData.employee?.Interest}
                        onChange={handleInputChange}
                        className="bg-gray-100 rounded-l w-60 h-6 text-gray-500 text-sm shadow-md pl-4 overflow-hidden"
                      />
                    ) : (
                      <div className="bg-gray-100 rounded-l w-60 h-6 text-gray-500 text-sm shadow-md pl-4 overflow-hidden">{profile.employee?.Interest}</div>
                    )}
                  </div>
               
                </div>
              )}

            </div>
          </div>
          <div className="relative w-full max-w-5xl rounded-b-lg">
            <div className="mx-auto">
              {/* Tabs */}
              <div className="flex flex-wrap border-b border-gray-300">
                {tabs.filter((tab) => profile.employee?.UserId === loggedInUserId || !["applied", "approved"].includes(tab.id)) // Ẩn "applied" và "approved" nếu không phải profile của chính mình
                  .map((tab) => (
                    <button
                      key={tab.id}
                      className={`lg:flex-1 md:flex-1 py-2 text-center text-md font-semibold
                  ${activeTab === tab.id
                          ? "border-b-4 rounded-tl-xl rounded-tr-xl bg-green-500 border-green-500 text-white max-w-64"
                          : "text-white border-gray-400 bg-gray-300 rounded-tl-xl rounded-tr-xl border max-w-64 "}
        
                        sm:flex-1 sm:text-sm sm:min-w-24 
                        md:flex-1 md:text-sm md:min-w-32
                        lg:flex-1 lg:text-md lg:min-w-48
                        xl:flex-1 xl:text-lg xl:min-w-64
                      `}
                      onClick={() => setActiveTab(tab.id)}
                    >
                      {tab.label}
                    </button>
                  ))}
              </div>


              {/* Tab Content */}
              <div className="p-4 bg-gray-100 rounded-lg mt-4 shadow-md">
                {activeTab === "personal" && (
                  <div className=" w-full max-w-5xl min-h-screen bg-gray-50 p-6">
                    {userType === "Employee" &&
                      renderEmployeeDetails(profile as ProfileUser)}
                    {userType === "Employer" &&
                      renderEmployerDetails(profile as ProfileUser)}
                  </div>
                )}
                {activeTab === "applied" && renderAppliedJobs()}
                {activeTab === "approved" && renderHiredJobs()}
                {activeTab === "reviews" && <p>⭐ Đánh giá của bạn và từ nhà tuyển dụng...</p>}
              </div>
            </div>
          </div>


        </>
      )}
    </div>
  );
};

export default Profile;
