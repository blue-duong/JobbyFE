import { Link } from "react-router-dom";

const JobPostBanner = () => {
    return (
      <div className="bg-gradient-to-br from-green-100 to-blue-200 container mx-auto py-6 rounded-lg grid grid-cols-1 md:grid-cols-[2fr_1fr] gap-8">
        {/* Nội dung bên trái */}
        <div className="flex flex-col md:pl-12 pl-4 pr-4 flex justify-center">
          <h2 className="text-xl font-bold text-gray-800 md:text-3xl lg:text-5xl pb-4 ">Bạn đang tìm người phụ việc?</h2>
          <p className="text-gray-600 mt-2">
            Đăng tin tuyển dụng ngay để tiếp cận hàng ngàn người phụ việc chất lượng!
          </p>
          <Link
            to="/dang-tim-viec"
            className=" w-2/3 mx-auto mt-4 inline-block px-6 py-2 bg-bluelogo text-greenlogo  font-semibold rounded-lg shadow hover:bg-greenlogo hover:text-bluelogo hover:scale-105 transition  transition duration-300 "
          >
            Đăng công việc
          </Link>
        </div>
  
        {/* Hình ảnh bên phải */}
        <div className="w-2/3 flex flex-col mx-auto">
          <img
            src="https://res.cloudinary.com/dyilvah0c/image/upload/v1741092685/Jobby/hsewjhgvvhcodynkasz7.png"
            alt="Job Posting"
            className="w-full h-auto rounded-lg "
          />
        </div>
      </div>
    );
  };
  
  export default JobPostBanner;
  