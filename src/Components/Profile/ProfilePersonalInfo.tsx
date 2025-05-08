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
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => void;
  onVerificationSuccess?: (verified: boolean) => void; // Add this prop
}

const ProfilePersonalInfo: React.FC<ProfilePersonalInfoProps> = ({
  userType,
  isEditing,
  handleInputChange,
  employerData,
  employeeData,
  onVerificationSuccess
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

      if (result.information_extraction) {
        const info = result.information_extraction;
        
        const updateField = (name: string, value: string) => {
          const event = {
            target: { name, value }
          } as React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>;
          handleInputChange(event);
        };

        if (userType === "Employee") {
          // Update existing fields with correct format
          const fullName = `${info.Surname} ${info.Name}`.trim();
          const nameParts = fullName.split(' ');
          const lastName = nameParts[0];
          const firstName = nameParts.slice(1).join(' ');
          // Update the date display format
          <p className="text-gray-600">
            {employeeData.DayOfBirth ? new Date(employeeData.DayOfBirth).toLocaleDateString('vi-VN') : ''}
          </p>
          
          // Update the date input handling in handleVerifyIDCard
          const [day, month, year] = info.DateOfBirth.split('/');
          const centuryPrefix = info.YearRange.split('-')[0].slice(0, 2);
          const fullYear = `${centuryPrefix}${year}`;
          const formattedDate = `${fullYear}-${month}-${day}`;
          
          updateField('FirstName', firstName);
          updateField('LastName', lastName);
          updateField('DayOfBirth', formattedDate);
          updateField('Gender', info.Gender === 'Nam' ? 'Male' : 'Female');
          updateField('Address', info.PlaceOfBirth);
          updateField('IDCardNumber', info.FullPersonalIdentificationNumber);
          updateField('IsIDCardVerified', 'true');
          
          onVerificationSuccess?.(true);
        }
      }
    } catch (err) {
      console.error('Verification error:', err);
      setError(err instanceof Error ? err.message : "Xác thực CCCD thất bại. Vui lòng thử lại.");
      setVerificationResult(null);
      setFaceImage(null);
      onVerificationSuccess?.(false);
    }
  };

  return (
    <div className="w-full max-w-5xl min-h-screen bg-gray-50 p-6">
      {userType === "Employee" && (
        <div className="space-y-6">
          {!employeeData.IsIDCardVerified && (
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
          )}
          
          <div className="bg-white p-4 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold text-gray-800">Thông tin cá nhân</h3>
            <div className="space-y-4">
              
            <div className="bg-white p-4 rounded-lg shadow-md">
          <h3 className="text-xl font-semibold text-gray-800">Thông tin cá nhân</h3>
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Ngày sinh</label>
                {isEditing ? (
                  <input
                    type="date"
                    name="DayOfBirth"
                    value={employeeData.DayOfBirth?.split('T')[0]}
                    onChange={handleInputChange}
                    className="w-full border p-2 rounded"
                  />
                ) : (
                  <p className="text-gray-600">
                    {employeeData.DayOfBirth ? new Date(employeeData.DayOfBirth).toLocaleDateString('vi-VN') : ''}
                  </p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Giới tính</label>
                {isEditing ? (
                  <select
                    name="Gender"
                    value={employeeData.Gender}
                    onChange={handleInputChange}
                    className="w-full border p-2 rounded"
                  >
                    <option value="">Chọn giới tính</option>
                    <option value="0">Nam</option>
                    <option value="1">Nữ</option>
                    <option value="2">Khác</option>
                  </select>
                ) : (
                  <p className="text-gray-600">{employeeData.Gender}</p>
                )}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Địa chỉ</label>
              {isEditing ? (
                <input
                  type="text"
                  name="Address"
                  value={employeeData.Address}
                  onChange={handleInputChange}
                  className="w-full border p-2 rounded"
                />
              ) : (
                <p className="text-gray-600">{employeeData.Address}</p>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Số điện thoại</label>
                {isEditing ? (
                  <input
                    type="tel"
                    name="Phone"
                    value={employeeData.Phone}
                    onChange={handleInputChange}
                    className="w-full border p-2 rounded"
                  />
                ) : (
                  <p className="text-gray-600">{employeeData.Phone}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Email</label>
                {isEditing ? (
                  <input
                    type="email"
                    name="Email"
                    value={employeeData.Email}
                    onChange={handleInputChange}
                    className="w-full border p-2 rounded"
                  />
                ) : (
                  <p className="text-gray-600">{employeeData.Email}</p>
                )}
              </div>
            </div>

            {/* Existing fields for DateOfBirth, Gender, Address, Phone, Email remain unchanged */}

            <div>
              <label className="block text-sm font-medium text-gray-700">Thành phố</label>
              {isEditing ? (
                <input
                  type="text"
                  name="City"
                  value={employeeData.City}
                  onChange={handleInputChange}
                  className="w-full border p-2 rounded"
                />
              ) : (
                <p className="text-gray-600">{employeeData.City}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Quốc gia</label>
              {isEditing ? (
                <input
                  type="text"
                  name="Country"
                  value={employeeData.Country}
                  onChange={handleInputChange}
                  className="w-full border p-2 rounded"
                />
              ) : (
                <p className="text-gray-600">{employeeData.Country}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Mã bưu chính</label>
              {isEditing ? (
                <input
                  type="text"
                  name="PostalCode"
                  value={employeeData.PostalCode}
                  onChange={handleInputChange}
                  className="w-full border p-2 rounded"
                />
              ) : (
                <p className="text-gray-600">{employeeData.PostalCode}</p>
              )}
            </div>
          </div>
        </div>

        {/* Existing sections for Skills, Education, Experience remain unchanged */}

            </div>
          </div>

          <div className="bg-white p-4 rounded-lg shadow-md">
          <h3 className="text-xl font-semibold text-gray-800">Ngôn ngữ</h3>
          {isEditing ? (
            <textarea
              name="Language"
              value={employeeData.Language}
              onChange={handleInputChange}
              className="w-full border p-2 rounded"
              rows={3}
            />
          ) : (
            <p className="text-gray-600 whitespace-pre-line">{employeeData.Language}</p>
          )}
        </div>

        <div className="bg-white p-4 rounded-lg shadow-md">
          <h3 className="text-xl font-semibold text-gray-800">Sở thích</h3>
          {isEditing ? (
            <textarea
              name="Interest"
              value={employeeData.Interest}
              onChange={handleInputChange}
              className="w-full border p-2 rounded"
              rows={3}
            />
          ) : (
            <p className="text-gray-600 whitespace-pre-line">{employeeData.Interest}</p>
          )}
        </div>

        <div className="bg-white p-4 rounded-lg shadow-md">
          <h3 className="text-xl font-semibold text-gray-800">Mạng xã hội</h3>
          {isEditing ? (
            <textarea
              name="SocialMedia"
              value={employeeData.SocialMedia}
              onChange={handleInputChange}
              className="w-full border p-2 rounded"
              rows={3}
            />
          ) : (
            <p className="text-gray-600 whitespace-pre-line">{employeeData.SocialMedia}</p>
          )}
        </div>

        <div className="bg-white p-4 rounded-lg shadow-md">
          <h3 className="text-xl font-semibold text-gray-800">Mô tả bản thân</h3>
          {isEditing ? (
            <textarea
              name="Description"
              value={employeeData.Description}
              onChange={handleInputChange}
              className="w-full border p-2 rounded"
              rows={4}
            />
          ) : (
            <p className="text-gray-600 whitespace-pre-line">{employeeData.Description}</p>
          )}
        </div>
          <div className="bg-white p-4 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold text-gray-800">Kỹ năng</h3>
            {isEditing ? (
              <textarea
                name="Skills"
                value={employeeData.Skills}
                onChange={handleInputChange}
                className="w-full border p-2 rounded"
                rows={4}
              />
            ) : (
              <p className="text-gray-600 whitespace-pre-line">{employeeData.Skills}</p>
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
                rows={4}
              />
            ) : (
              <p className="text-gray-600 whitespace-pre-line">{employeeData.Education}</p>
            )}
          </div>
          <div className="bg-white p-4 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold text-gray-800">Kinh nghiệm làm việc</h3>
            {isEditing ? (
              <textarea
                name="Experience"
                value={employeeData.Experience}
                onChange={handleInputChange}
                className="w-full border p-2 rounded"
                rows={4}
              />
            ) : (
              <p className="text-gray-600 whitespace-pre-line">{employeeData.Experience}</p>
            )}
          </div>
        </div>
      )}
      {userType === "Employer" && (
        <div className="space-y-6">
          <div className="bg-white p-4 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold text-gray-800">Thông tin công ty</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Tên công ty</label>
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
              <div>
                <label className="block text-sm font-medium text-gray-700">Địa chỉ công ty</label>
                {isEditing ? (
                  <input
                    type="text"
                    name="CompanyAddress"
                    value={employerData.CompanyLocation}
                    onChange={handleInputChange}
                    className="w-full border p-2 rounded"
                  />
                ) : (
                  <p className="text-gray-600">{employerData.CompanyLocation}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Số điện thoại</label>
                {isEditing ? (
                  <input
                    type="text"
                    name="Phone"
                    value={employerData.CompanyPhone}
                    onChange={handleInputChange}
                    className="w-full border p-2 rounded"
                  />
                ) : (
                  <p className="text-gray-600">{employerData.CompanyPhone}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Email</label>
                {isEditing ? (
                  <input
                    type="email"
                    name="Email"
                    value={employerData.CompanyEmail}
                    onChange={handleInputChange}
                    className="w-full border p-2 rounded"
                  />
                ) : (
                  <p className="text-gray-600">{employerData.CompanyEmail}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Website</label>
                {isEditing ? (
                  <input
                    type="url"
                    name="Website"
                    value={employerData.CompanyWebsite}
                    onChange={handleInputChange}
                    className="w-full border p-2 rounded"
                  />
                ) : (
                  <p className="text-gray-600">{employerData.CompanyWebsite}</p>
                )}
              </div>
            </div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold text-gray-800">Mô tả công ty</h3>
            {isEditing ? (
              <textarea
                name="CompanyDescription"
                value={employerData.CompanyDescription}
                onChange={handleInputChange}
                className="w-full border p-2 rounded"
                rows={6}
              />
            ) : (
              <p className="text-gray-600 whitespace-pre-line">{employerData.CompanyDescription}</p>
            )}
          </div>
          <div className="bg-white p-4 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold text-gray-800">Quy mô công ty</h3>
            {isEditing ? (
              <input
                type="text"
                name="CompanySize"
                value={employerData.CompanySize}
                onChange={handleInputChange}
                className="w-full border p-2 rounded"
              />
            ) : (
              <p className="text-gray-600">{employerData.CompanySize}</p>
            )}
          </div>
          <div className="bg-white p-4 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold text-gray-800">Lĩnh vực hoạt động</h3>
            {isEditing ? (
              <input
                type="text"
                name="Industry"
                value={employerData.CompanyIndustry}
                onChange={handleInputChange}
                className="w-full border p-2 rounded"
              />
            ) : (
              <p className="text-gray-600">{employerData.CompanyIndustry}</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfilePersonalInfo;
