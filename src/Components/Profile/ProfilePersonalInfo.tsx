import React from "react";
import { ProfileUser, EmployeeProfile,EmployerProfile} from "../../Types/user";

interface ProfilePersonalInfoProps {
  profile: ProfileUser;
  employeeData: EmployeeProfile;
    employerData:EmployerProfile;
  userType: "Employee" | "Employer" | null;
  isEditing: boolean;
  handleInputChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => void;
}

const ProfilePersonalInfo: React.FC<ProfilePersonalInfoProps> = ({
  profile,
  userType,
  isEditing,
  handleInputChange,
  employerData,
  employeeData
}) => {
  return (
    <div className="w-full max-w-5xl min-h-screen bg-gray-50 p-6">
      {userType === "Employee" && (
        <div className="space-y-6">
          <div className="bg-white p-4 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold text-gray-800">Kỹ năng</h3>
            {isEditing ? (
              <textarea
                name="Skills"
                value={employeeData.Skills}
                onChange={handleInputChange}
                className="w-full border p-2 rounded"
              />
            ) : (
              <p className="text-gray-600">{employeeData.Skills}</p>
            )}
          </div>
          <div className="bg-white p-4 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold text-gray-800">Học vấn</h3>
            {isEditing ? (
              <textarea
                name="Education"
                value={employeeData.Education}
                onChange={handleInputChange}
                className="w-full border p-2 rounded"
              />
            ) : (
              <p className="text-gray-600">{employeeData.Education}</p>
            )}
          </div>
          <div className="bg-white p-4 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold text-gray-800">Điện thoại</h3>
            {isEditing ? (
              <input
                type="text"
                name="Phone"
                value={employeeData.Phone}
                onChange={handleInputChange}
                className="w-full border p-2 rounded"
              />
            ) : (
              <p className="text-gray-600">{employeeData.Phone}</p>
            )}
          </div>
        </div>
      )}
      {userType === "Employer" && (
        <div className="space-y-6">
          <div className="bg-white p-4 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold text-gray-800">Tên công ty</h3>
            {isEditing ? (
              <input
                type="text"
                name="CompanyName"
                value={employerData.CompanyName}
                onChange={handleInputChange}
                className="w-full border p-2 rounded"
              />
            ) : (
              <p className="text-gray-600">{employerData.CompanyName}</p>
            )}
          </div>
          <div className="bg-white p-4 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold text-gray-800">Mô tả</h3>
            {isEditing ? (
              <textarea
                name="CompanyDescription"
                value={employerData.CompanyDescription}
                onChange={handleInputChange}
                className="w-full border p-2 rounded"
              />
            ) : (
              <p className="text-gray-600">{employerData.Description}</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfilePersonalInfo;
