import React from "react";

const ProfileReviews: React.FC = () => {
  return (
    <div className="p-4 bg-white rounded-lg shadow-md">
      <h2 className="text-xl font-bold mb-4">Đánh giá</h2>
      <p className="text-gray-600">
        ⭐ Đánh giá của bạn và từ nhà tuyển dụng...
      </p>
      {/* Thêm các đánh giá cụ thể ở đây */}
      <div className="mt-4">
        <div className="bg-gray-100 p-4 rounded-lg">
          <p className="text-gray-700">"Rất tốt, làm việc chuyên nghiệp!"</p>
          <p className="text-gray-500 text-sm mt-2">- Nhà tuyển dụng ABC</p>
        </div>
        <div className="bg-gray-100 p-4 rounded-lg mt-2">
          <p className="text-gray-700">"Hoàn thành công việc đúng hạn."</p>
          <p className="text-gray-500 text-sm mt-2">- Nhà tuyển dụng XYZ</p>
        </div>
      </div>
    </div>
  );
};

export default ProfileReviews;
