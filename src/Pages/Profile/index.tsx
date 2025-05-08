import React, { useEffect, useState } from "react";
import {
  API_GET_USER_PROFILE,
  API_GET_EMPLOYEE_INFO,
  API_GET_EMPLOYER_INFO,
  API_UPDATE_EMPLOYER,
  API_UPDATE_EMPLOYEE,
} from "../../Service/UserAPI";
import {
  API_GET_MY_APPLIED_JOBS,
  API_DELETE_APPLIED_JOB,
} from "../../Service/JobAPI";
import { useNavigate, useParams } from "react-router-dom";
import { ProfileUser, EmployeeProfile, EmployerProfile } from "../../Types/user";
import { JobAppliedList_Response } from "../../Types/job";
import { useError } from "../../Context/ErrorProvider";
import ProfileHeader from "../../Components/Profile/ProfileHeader";
import ProfileTabs from "../../Components/Profile/ProfileTabs";
import ProfilePersonalInfo from "../../Components/Profile/ProfilePersonalInfo";
import ProfileAppliedJobs from "../../Components/Profile/ProfileAppliedJobs";
import ProfileHiredJobs from "../../Components/Profile/ProfileHiredJobs";
import ProfileReviews from "../../Components/Profile/ProfileReviews";
import ManageJobs from "../ManageJob";
import { API_GET_CHAT_ROOM, API_CREATE_CHAT_ROOM, ChatRoomResponse } from "../../Service/ChatAPI";

const Profile: React.FC = () => {
  const { setError } = useError();
  const { id } = useParams<{ id?: string }>();
  const [profile, setProfile] = useState<ProfileUser | null>(null);
  const [EmployeeProfile, setEmployeeProfile] = useState<EmployeeProfile | null>(null);
  const [EmployerProfile, setEmployerProfile] = useState<EmployerProfile | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("personal");
  const [appliedJobs, setAppliedJobs] = useState<JobAppliedList_Response[]>([]);
  const [hiredJobs, setHiredJobs] = useState<JobAppliedList_Response[]>([]);

  const [userType, setUserType] = useState<"Employee" | "Employer" | null>(
    null
  );
  const navigate = useNavigate();
  const loggedInUserId = JSON.parse(
    localStorage.getItem("User") || "{}"
  ).UserId;
  const isOwnProfile = loggedInUserId === profile?.UserId;

  const tabs = [
    { id: "personal", label: "Thông tin cá nhân" },
    ...(userType === "Employer" && isOwnProfile
      ? [{ id: "jobsposted", label: "Việc làm đã đăng" }]
      : []),
    { id: "applied", label: "Việc làm đã ứng tuyển" },
    { id: "approved", label: "Việc làm đã được tuyển" },
    { id: "reviews", label: "Đánh giá" },
  ];
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const userProfileData: ProfileUser = await API_GET_USER_PROFILE(
          id ? Number(id) : undefined
        );
        setProfile(userProfileData);
        if (userProfileData?.UserType === "Employee") {
          setUserType("Employee");
          setEmployeeProfile(userProfileData.employee || null)
        } else {
          setUserType("Employer");
          setEmployerProfile(userProfileData.employer || null)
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
      tabActions[activeTab]();
    }
  }, [activeTab]);

  const fetchAppliedJobs = async () => {
    try {
      const fetchJobs = (await API_GET_MY_APPLIED_JOBS({
        success: "Pending",
      })) as JobAppliedList_Response[];
      if (fetchJobs) {
        setAppliedJobs(fetchJobs);
      }
    } catch (error) {
      console.error("Error fetching jobs:", error);
    }
  };

  const fetchHiredJobs = async () => {
    try {
      const fetchHiredJobs = (await API_GET_MY_APPLIED_JOBS({
        success: "Accepted",
      })) as JobAppliedList_Response[];
      if (fetchHiredJobs) {
        setHiredJobs(fetchHiredJobs);
      }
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
      await API_DELETE_APPLIED_JOB(jobAppliedId);
      setAppliedJobs((prevJobs) =>
        prevJobs.filter((job) => job.JobApplyId !== jobAppliedId)
      );
      alert("Bạn đã huỷ ứng tuyển thành công!");
    } catch (error) {
      console.error("Lỗi huỷ ứng tuyển:", error);
      alert("Có lỗi xảy ra khi huỷ ứng tuyển, vui lòng thử lại.");
    }
  };

  const handleViewDetails = (jobId: number) => {
    navigate(`/job/${jobId}`);
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    if (userType === "Employee" && profile) {
      setEmployeeProfile((prev) => {
        if (!prev) return prev;
        // Special handling for boolean values
        if (name === 'IsIDCardVerified') {
          return {
            ...prev,
            [name]: value === 'true',
          };
        }
        return {
          ...prev,
          [name]: value,
        };
      });
    } else if (userType === "Employer" && profile) {
      setEmployerProfile((prev) => {
        if (!prev) return prev;
        return {
          ...prev,
          [name]: value,
        };
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      if (userType === "Employee" && EmployeeProfile) {
        // Chuẩn bị dữ liệu dạng object thay vì FormData
        const updateData = {
          ...EmployeeProfile,
          IsIDCardVerified: Boolean(EmployeeProfile.IsIDCardVerified), // Đảm bảo là boolean
        };
        
        await API_UPDATE_EMPLOYEE(updateData); // Gửi dạng JSON
      } else if (userType === "Employer" && EmployerProfile) {
        // Phần Employer giữ nguyên dùng FormData nếu cần upload file
        const formData = new FormData();
        Object.entries(EmployerProfile).forEach(([key, value]) => {
          if (value !== null && value !== undefined) {
            formData.append(key, value as Blob);
          }
        });
        await API_UPDATE_EMPLOYER(formData);
      }
  
      // Cập nhật lại profile sau khi chỉnh sửa
      const updatedProfile: ProfileUser = id
        ? userType === "Employee"
          ? await API_GET_EMPLOYEE_INFO(Number(id))
          : await API_GET_EMPLOYER_INFO(Number(id))
        : await API_GET_USER_PROFILE();
  
      setProfile(updatedProfile);
      setIsEditing(false);
    } catch (error) {
      console.error("Error updating profile:", error);
    } finally {
      setLoading(false);
    }
  };
  const handleStartChat = async (targetUserId: number) => {
    try {
      const response = await API_CREATE_CHAT_ROOM({ ToUserId: targetUserId });
      if (response) {
        console.log("Chat room created:", response);
        navigate('/chat', { state: { roomId: response } });
      } else {
        setError("Không thể tạo phòng chat");
      }
    } catch (error) {
      console.error("Error creating chat room:", error);
      setError("Có lỗi xảy ra khi tạo phòng chat");
    }
  };
  
  // Pass this function to ProfileHeader
  

  const tabActions: Record<string, () => void> = {
    personal: () => { }, // Không cần xử lý gì thêm
    applied: fetchAppliedJobs,
    approved: fetchHiredJobs,
    reviews: () => { }, // Không cần xử lý gì thêm
  };

  return (
    <div className="flex flex-col items-center">
      {profile && (
        <>
          <ProfileHeader
    profile={profile}
    employeeData={EmployeeProfile ?? {} as EmployeeProfile}
    employerData={EmployerProfile ?? {} as EmployerProfile}
    userType={userType}
    isEditing={isEditing}
    handleInputChange={handleInputChange}
    handleSubmit={handleSubmit}
    setIsEditing={setIsEditing}
    loggedInUserId={loggedInUserId}
    id={id}
    onStartChat={handleStartChat}
    />
          <div className="relative w-full max-w-5xl rounded-b-lg ">
            <div className="mx-auto">
              <ProfileTabs
                activeTab={activeTab}
                setActiveTab={setActiveTab}
                tabs={tabs}
                loggedInUserId={loggedInUserId}
                profile={profile}
              />
              <div className="p-4 bg-gray-100 rounded-lg shadow-md">
                {activeTab === "personal" && (
                  <ProfilePersonalInfo
                    profile={profile}
                    employeeData={EmployeeProfile ?? {} as EmployeeProfile}
                    employerData={EmployerProfile ?? {} as EmployerProfile}
                    userType={userType}
                    isEditing={isEditing}
                    handleInputChange={handleInputChange}
                  />
                )}
                {activeTab === "jobsposted" && isOwnProfile && <ManageJobs />}
                {activeTab === "applied" && (
                  <ProfileAppliedJobs
                    appliedJobs={appliedJobs}
                    handleUnapplyJob={handleUnapplyJob}
                    handleViewDetails={handleViewDetails}
                  />
                )}
                {activeTab === "approved" && (
                  <ProfileHiredJobs
                    hiredJobs={hiredJobs}
                    handleViewDetails={handleViewDetails}
                  />
                )}
                {activeTab === "reviews" && <ProfileReviews />}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Profile;
