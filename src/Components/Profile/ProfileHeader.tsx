import React from "react";
import { ProfileUser, EmployeeProfile,EmployerProfile} from "../../Types/user";
import { Link } from "react-router-dom";

interface ProfileHeaderProps {
  profile: ProfileUser;
  employeeData: EmployeeProfile;
  employerData: EmployerProfile;
  userType: "Employee" | "Employer" | null;
  isEditing: boolean;
  handleInputChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => void;
  handleSubmit: (e: React.FormEvent) => Promise<void>;
  setIsEditing: (isEditing: boolean) => void;
  loggedInUserId: string;
  id?: string;
  onStartChat: (targetUserId: number) => Promise<void>; // Add this line
}

const ProfileHeader: React.FC<ProfileHeaderProps> = ({
  userType,
  isEditing,
  handleInputChange,
  handleSubmit,
  setIsEditing,
  loggedInUserId,
  id,
  employerData,
  employeeData,
  onStartChat // Add this line
}) => {
  return (
    <div className="pt-20 w-full max-w-5xl bg-gray-100">
      <div className="relative w-full max-w-5xl ">
        <img
          src={
            "https://images.pexels.com/photos/1029604/pexels-photo-1029604.jpeg?auto=compress&cs=tinysrgb&w=600"
          }
          alt="Cover"
          className="w-full h-60 object-cover rounded-t-lg"
        />
      </div>
      <div className="relative -mt-16 w-full max-w-5xl bg-white p-6 rounded-b-lg shadow-lg">
        <div className="relative sm:flex items-center space-x-4 ">
          <div className="relative w-32 h-48 mx-auto">
            <img
              src={employeeData?.Avt || "https://i.pinimg.com/236x/5e/e0/82/5ee082781b8c41406a2a50a0f32d6aa6.jpg"}
              alt="Avatar"
              className="w-32 h-48 rounded-xl border-4 border-white object-cover"
            />
            {/* Add verification badge */}
            {userType === "Employee" && employeeData?.IsIDCardVerified && (
              <div className="absolute -top-2 -right-2 bg-greenlogo text-bluelogo p-1 rounded-full">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span className="absolute -right-20 top-0 bg-greenlogo text-bluelogo text-xs px-2 py-1 rounded whitespace-nowrap">
                  Đã xác thực CCCD
                </span>
              </div>
            )}
          </div>
          <div className="flex-1">
            {isEditing ? (
              <div className="space-y-2">
                {userType === "Employer" ? (
                  <input
                    type="text"
                    name="Name"
                    value={employerData.Name}
                    onChange={handleInputChange}
                    className="text-2xl font-bold w-full border p-2 rounded"
                  />
                ) : (
                  <div className="space-y-2">
                    <input
                      type="text"
                      name="FirstName"
                      value={employeeData.FirstName}
                      onChange={handleInputChange}
                      className="text-2xl font-bold w-full border p-2 rounded"
                      placeholder="Tên"
                    />
                    <input
                      type="text"
                      name="LastName"
                      value={employeeData.LastName}
                      onChange={handleInputChange}
                      className="text-2xl font-bold w-full border p-2 rounded"
                      placeholder="Họ"
                    />
                  </div>
                )}
              </div>
            ) : (
              <h1 className="text-2xl font-bold">
                {userType === "Employer"
                  ? employerData.Name
                  : `${employeeData.FirstName} ${employeeData.LastName}`}
              </h1>
            )}
  
            { userType === "Employer"?
                <>
                {isEditing ? (
                <textarea
                  name="Description"
                  value={employerData.Description}
                  onChange={handleInputChange}
                  className="bg-gray-100 rounded-l h-auto min-h-40 w-full  mt-6 p-2 text-gray-700 shadow-md overflow-hidden text-ellipsis line-clamp-5 text-sm sm:text-base md:text-md lg:text-md"
                />
              ) : (
                <div className="bg-gray-100 rounded-l h-auto min-h-40 w-full  mt-6 p-2 text-gray-700 shadow-md overflow-hidden text-ellipsis line-clamp-5 text-sm sm:text-base md:text-md lg:text-md">
                  {employerData.Description}
                </div>
              )}
              </> : 
            <>
              {isEditing ? (
              <textarea
                name="Description"
                value={employeeData.Description}
                onChange={handleInputChange}
                className="bg-gray-100 rounded-l h-auto min-h-40 w-full mt-6 p-2 text-gray-700 shadow-md overflow-hidden text-ellipsis line-clamp-5 text-sm sm:text-base md:text-md lg:text-md"
              />
            ) : (
              <div className="bg-gray-100 rounded-l h-auto w-full min-h-40 mt-6 p-2 text-gray-700 shadow-md overflow-hidden text-ellipsis line-clamp-5 text-sm sm:text-base md:text-md lg:text-md">
                {employeeData.Description}
              </div>
            )}
            </>

            }
            <div className="flex justify-end">
              {!id || id == loggedInUserId ? (
                <button
                  className="bg-bluelogo text-white h-8 px-4 rounded m-4 text-sm sm:text-base md:text-md lg:text-md"
                  onClick={isEditing ? handleSubmit : () => setIsEditing(true)}
                >
                  {isEditing ? "Lưu thay đổi" : "Chỉnh sửa hồ sơ"}
                </button>
              ) : (
                <button
                  onClick={() => onStartChat(Number(id))}
                  className="bg-green-500 text-white px-4 py-2 rounded m-4 text-sm sm:text-base md:text-md lg:text-md"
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
                <h4 className="p-2">Kinh nghiệm làm việc</h4>
                {isEditing ? (
                  <textarea
                    name="Experience"
                    value={employeeData.Experience}
                    onChange={handleInputChange}
                    className="bg-gray-100 rounded-l w-60 h-6 text-gray-500 text-sm shadow-md pl-4 overflow-hidden"
                  />
                ) : (
                  <div className="bg-gray-100 rounded-l w-60 h-6 text-gray-500 text-sm shadow-md pl-4 overflow-hidden">
                    {employeeData.Experience}
                  </div>
                )}
              </div>
              <div>
                <h4 className="p-2">Công việc mong muốn</h4>
                {isEditing ? (
                  <textarea
                    name="Interest"
                    value={employeeData.Interest}
                    onChange={handleInputChange}
                    className="bg-gray-100 rounded-l w-60 h-6 text-gray-500 text-sm shadow-md pl-4 overflow-hidden"
                  />
                ) : (
                  <div className="bg-gray-100 rounded-l w-60 h-6 text-gray-500 text-sm shadow-md pl-4 overflow-hidden">
                    {employeeData.Interest}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfileHeader;
