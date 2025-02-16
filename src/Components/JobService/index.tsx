import React from "react";
import { JobServiceListProps } from "../../Types/jobService";

const JobServiceList: React.FC<
  JobServiceListProps & { onOpenModal: (jobId: number) => void }
> = ({ jobServices, onOpenModal }) => {
  return (
    <>
      {jobServices.map((service) => (
        // <div
        //   key={service.JobServiceId}
        //   className="w-full flex flex-col items-center justify-center border border-gray-300 rounded-lg p-4 shadow-md text-center transition-transform transform hover:scale-105"
        // >
        //   <img
        //     src={service.Image || "default-image-url.jpg"}
        //     alt={service.ServiceName}
        //     className="w-full aspect-square object-cover rounded-lg mb-4"
        //   />
        //   <h3 className="text-lg font-semibold">{service.ServiceName}</h3>
        //   <p className="text-sm text-gray-600">
        //     Loại: {service.jobServiceType}
        //   </p>
        //   <p className="text-green-600 font-semibold">Giá: {service.Price}đ</p>
        //   {service.Duration && (
        //     <p className="text-gray-500 text-sm">
        //       Thời hạn: {service.Duration} ngày
        //     </p>
        //   )}
        //   <button
        //     className="bg-green-500 text-white py-2 px-4 rounded mt-4 hover:bg-green-600 transition duration-300"
        //     onClick={() => onOpenModal(service.JobServiceId)}
        //   >
        //     Xem chi tiết
        //   </button>
        // </div>
        <div className="max-w-xs mx-auto bg-white text-center relative min-w-80 font-anton mb-12">
          {/* Header */}
          <div className="bg-[#6B5755] text-white text-3xl uppercase py-2 px-8">
            {service.ServiceName}
          </div>

          {/* Khung giữa chứa giá + số lượng bài đăng */}
          <div className="border-4 border-black p-4 mt-4">
            {/* Giá */}
            <div className="text-7xl text-black">
              {service.Price.toLocaleString("vi-VN")}<span className="text-6xl">đ</span>
            </div>

            {/* Số lượng bài đăng */}
            <p className="text-2xl font-medium mt-6">Số lượng bài đăng:</p>
            <p className="text-5xl mt-4 mb-6">{service.Count} <span> bài</span> </p> 
          </div>

          {/* Nút đăng ký */}
          <button className="absolute whitespace-nowrap -bottom-6 left-1/2 transform -translate-x-1/2 bg-black text-white text-2xl uppercase py-3 px-6 hover:scale-105 transition duration-300"
          onClick={() => onOpenModal(service.JobServiceId)}>
          Đăng ký ngay!
        </button>
        </div>
      ))}
    </>
  );
};

export default JobServiceList;
