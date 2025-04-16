import React, { useState } from "react";
import { ProfileUser, EmployeeProfile, EmployerProfile } from "../../Types/user";
import { API_VERIFY_ID_CARD, IDCardResponse } from "../../Service/IDCardAPI";

interface ProfilePersonalInfoProps {
  profile: ProfileUser;
  employeeData: EmployeeProfile;
  employerData: EmployerProfile;
  userType: "Employee" | "Employer" | null;
  isEditing: boolean;
  handleInputChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => void;
}

const ProfilePersonalInfo: React.FC<ProfilePersonalInfoProps> = ({
  userType,
  isEditing,
  handleInputChange,
  employerData,
  employeeData
}) => {
  const [frontImage, setFrontImage] = useState<File | null>(null);
  const [backImage, setBackImage] = useState<File | null>(null);
  const [verificationResult, setVerificationResult] = useState<IDCardResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [faceImage, setFaceImage] = useState<string | null>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>, type: 'front' | 'back') => {
    if (e.target.files && e.target.files[0]) {
      if (type === 'front') {
        setFrontImage(e.target.files[0]);
      } else {
        setBackImage(e.target.files[0]);
      }
    }
  };

  const handleVerifyIDCard = async () => {
    if (!frontImage || !backImage) {
      setError("Vui lòng tải lên cả ảnh mặt trước và mặt sau của CCCD");
      return;
    }

    try {
      setError(null);
      const result = await API_VERIFY_ID_CARD(frontImage, backImage);
      setVerificationResult(result);
      if (result.face_img_base64) {
        setFaceImage(`data:image/jpeg;base64,${result.face_img_base64}`);
      }
    } catch (err) {
      console.error('Verification error:', err);
      setError(err instanceof Error ? err.message : "Xác thực CCCD thất bại. Vui lòng thử lại.");
      setVerificationResult(null);
      setFaceImage(null);
    }
  };

  return (
    <div className="w-full max-w-5xl min-h-screen bg-gray-50 p-6">
      {userType === "Employee" && (
        <div className="space-y-6">
          <div className="bg-white p-4 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold text-gray-800">Xác thực CCCD</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Ảnh mặt trước CCCD</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleImageChange(e, 'front')}
                  className="mt-1 block w-full"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Ảnh mặt sau CCCD</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleImageChange(e, 'back')}
                  className="mt-1 block w-full"
                />
              </div>
              <button
                onClick={handleVerifyIDCard}
                className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
              >
                Xác thực CCCD
              </button>
              {error && <p className="text-red-500">{error}</p>}
              {verificationResult && (
                <div className="mt-4 p-4 bg-green-50 rounded">
                  <p className="text-green-700">Xác thực thành công!</p>
                  <p className="text-gray-600">Họ tên: {verificationResult.information_extraction.Surname} {verificationResult.information_extraction.Name}</p>
                  <p className="text-gray-600">Ngày sinh: {verificationResult.information_extraction.DateOfBirth}</p>
                  <p className="text-gray-600">Giới tính: {verificationResult.information_extraction.Gender}</p>
                  <p className="text-gray-600">Quê quán: {verificationResult.information_extraction.PlaceOfBirth}</p>
                  
                  {faceImage && (
                    <div className="mt-4">
                      <p className="text-gray-700 font-medium mb-2">Ảnh chân dung từ CCCD:</p>
                      <img 
                        src={faceImage} 
                        alt="Ảnh chân dung CCCD" 
                        className="max-w-xs rounded-lg shadow-md"
                      />
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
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
              <p className="text-gray-600">{employerData.CompanyDescription}</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfilePersonalInfo;
