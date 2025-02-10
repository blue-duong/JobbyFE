import React from "react";
import { ProfileUser } from "../../Types/user";

interface ProfilePersonalInfoProps {
  profile: ProfileUser;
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
}) => {
  return (
    <div className="w-full max-w-5xl min-h-screen bg-gray-50 p-6">
      {userType === "Employee" && (
        <div className="space-y-6">
          <div className="bg-white p-4 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold text-gray-800">Skills</h3>
            {isEditing ? (
              <textarea
                name="Skills"
                value={profile.employee?.Skills}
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
                value={profile.employee?.Education}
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
                value={profile.employee?.Phone}
                onChange={handleInputChange}
                className="w-full border p-2 rounded"
              />
            ) : (
              <p className="text-gray-600">{profile.Phone}</p>
            )}
          </div>
        </div>
      )}
      {userType === "Employer" && (
        <div className="space-y-6">
          <div className="bg-white p-4 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold text-gray-800">
              Company Name
            </h3>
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
      )}
    </div>
  );
};

export default ProfilePersonalInfo;
