import React, { useEffect, useState } from "react";
import { API_GET_JOB_CATEGORIES, API_POST_JOB } from "../../Service/JobAPI"; // API để post job
import { Link, useNavigate } from "react-router-dom";
import { JobCategory_Response } from "../../Types/job";
import useUser from "../../Hooks/useUser";
import { JobLocation, SalaryUnit } from "../../Types/constant";

interface PostJobForm {
  title: string;
  description?: string;
  salary: string;
  dateFrom: string;
  dateTo?: string;
  jobType: string;
  jobCategoryId: number;
  workingHours?: string;
  requirements?: string;
  benefits?: string;
  salaryUnit: SalaryUnit;
  employerId: number;
  location: string;
}

const PostJob: React.FC = () => {
  const [formData, setFormData] = useState<PostJobForm>({
    title: "",
    description: "",
    salary: "",
    dateFrom: "",
    dateTo: "",
    jobType: "FullTime",
    jobCategoryId: 0,
    employerId: 0,
    location: "HaNoi",
    workingHours: "",
    requirements: "",
    benefits: "",
    salaryUnit: "PerHour" as SalaryUnit,
  });

  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [jobCategories, setJobCategories] = useState<JobCategory_Response[]>(
    []
  );
  const { user, loading, logout } = useUser();
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
  const [showLoginPrompt, setShowLoginPrompt] = useState(false);
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);
  const [isEmployee, setIsEmployee] = useState(false);
  const [showServiceRedirect, setShowServiceRedirect] = useState(false);

  const userData = localStorage.getItem("User");
  const parsedUser = userData ? JSON.parse(userData) : null;

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const categories = await API_GET_JOB_CATEGORIES();
        setJobCategories(categories as unknown as JobCategory_Response[]);
      } catch (error) {
        console.error("Error fetching job categories:", error);
      }
    };

    fetchCategories();
  }, []);
  useEffect(() => {
    if (user && user.UserType === "Employer") {
      setFormData((prev) => ({
        ...prev,
      }));
    }
    if (user && user.UserType === "Employee") {
      setIsEmployee(user.UserType === "Employee");
    }
  }, [user]);
  const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const categoryId = Number(e.target.value);
    setSelectedCategory(categoryId);
    setFormData((prev) => ({
      ...prev,
      jobCategoryId: categoryId,
    }));
  };
  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => {
      let newValue: any = value;

      switch (name) {
        case "salary":
          // Loại bỏ ký tự không phải số và chuyển thành số
          const numericValue = value.replace(/[^0-9]/g, "");
          newValue = numericValue ? parseFloat(numericValue) : "";
          return { ...prev, salary: numericValue };

        case "jobCategoryId":
          newValue = isNaN(parseFloat(value)) ? "" : parseFloat(value);
          break;

        case "salaryUnit":
          newValue =
            (Object.keys(SalaryUnit) as (keyof typeof SalaryUnit)[]).find(
              (key) => SalaryUnit[key] === value
            ) || value;
          break;

        case "jobLocation":
          newValue = Object.values(JobLocation).includes(value as JobLocation)
            ? (value as JobLocation)
            : value;
          break;

        default:
          break;
      }

      return { ...prev, [name]: newValue };
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    if (!user || parsedUser.UserType !== "Employer") {
      if (isEmployee) {
        setError(
          "Bạn đang đăng nhập với tư cách là người tìm việc. Hãy đăng nhập lại với vai trò người tuyển dụng."
        );
      } else {
        setShowLoginPrompt(true);
      }
      setIsSubmitting(false);
      return;
    }
    try {
      const response = await API_POST_JOB<PostJobForm>(formData);

      if (response) {
        setShowSuccessPopup(true);
      }
    } catch (error) {
      if (error instanceof Error) {
        console.log(error.message);
        if (error.message == "403") {
          setShowServiceRedirect(true);
          console.log(showServiceRedirect);
        }
      }
      throw new Error("Đã xảy ra lỗi không xác định.");
    } finally {
      setIsSubmitting(false);
    }
  };
  const handleLoginRedirect = () => {
    navigate("/login");
  };
  const handleHomeRedirect = () => {
    setShowSuccessPopup(false);
    navigate("/");
  };
  const handleLogoutAndRedirect = () => {
    logout();
    setTimeout(() => {
      window.location.href = "/login";
    },100 );
  };
  if (loading) return <div>Loading...</div>;

  return (
    <div className="min-h-screen pt-20 flex items-center justify-center bg-gray-100 bg-gradient-to-br from-green-100 to-blue-200 pb-6">
      <div className="bg-white shadow-lg rounded-lg overflow-hidden w-full max-w-4xl">
        {/* Left Side - Form */}
        <div className="p-10">
          <h1 className="text-3xl font-bold text-gray-900 text-center">
            Đăng bài tuyển dụng
          </h1>
          <p className="text-gray-600 mt-2">
            Bạn đang tìm kiếm những ứng viên tài năng để gia nhập đội ngũ của
            mình? Hãy đăng tin tuyển dụng trên nền tảng của chúng tôi và tiếp
            cận hàng nghìn ứng viên chất lượng.{" "}
          </p>

          <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="title" className="block font-semibold text-gray-700 mb-2">
                Tên công việc <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                placeholder="Nhập tên công việc"
                id="title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                required
                className="w-full p-3 border rounded-md  focus:outline-none focus:ring-1 focus:ring-darkgreen"
              />
            </div>
            <div>
              <label
                htmlFor="description"
                className="block font-semibold text-gray-700 mb-2"
              >
                Mô tả công việc
              </label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                className="w-full p-3 border rounded-lg focus:outline-none focus:ring-1 focus:ring-darkgreen"
                placeholder="Nhập mô tả công việc"
                rows={3}
              />
            </div>
            <div>
              <label
                htmlFor="requirements"
                className="block text-gray-700 font-medium mb-2"
              >
                Yêu cầu công việc
              </label>
              <textarea
                id="requirements"
                name="requirements"
                value={formData.requirements}
                onChange={handleChange}
                className="w-full p-3 border rounded-lg focus:outline-none focus:ring-1 focus:ring-darkgreen"
                placeholder="Nhập yêu cầu công việc"
                rows={3}
              />
            </div>
            <div>
              <label
                htmlFor="benefits"
                className="block text-gray-700 font-medium mb-2"
              >
                Quyền lợi
              </label>
              <textarea
                id="benefits"
                name="benefits"
                value={formData.benefits}
                onChange={handleChange}
                className="w-full p-3 border rounded-lg focus:outline-none focus:ring-1 focus:ring-darkgreen"
                placeholder="Nhập quyền lợi"
                rows={3}
              />
            </div>
            <div>
              <label
                htmlFor="salary"
                className="block text-gray-700 font-medium mb-2"
              >
                Mức lương <span className="text-red-500">*</span>
              </label>
              <div className="relative flex items-center">
                <input
                  type="text"
                  id="salary"
                  name="salary"
                  value={
                    formData.salary
                      ? Number(formData.salary).toLocaleString("en-US")
                      : ""
                  }
                  onChange={handleChange}
                  className="w-full p-3 pr-16 border rounded-lg focus:outline-none focus:ring-1 focus:ring-darkgreen"
                  placeholder="Nhập mức lương"
                  required
                />
                <span className="absolute right-36 top-1/2 transform -translate-y-1/2 text-gray-500">
                  VND
                </span>
                <select
                  name="salaryUnit"
                  value={formData.salaryUnit}
                  onChange={handleChange}
                  className="ml-2 p-3 border rounded-lg focus:outline-none focus:ring-1 focus:ring-darkgreen"
                >
                  {Object.entries(SalaryUnit).map(([key, value]) => (
                    <option key={key} value={key}>
                      {value}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mb-4">
              <label
                htmlFor="workingHours"
                className="block text-gray-700 font-medium mb-2"
              >
                Giờ làm việc
              </label>
              <input
                type="text"
                id="workingHours"
                name="workingHours"
                value={formData.workingHours}
                onChange={handleChange}
                className="w-full p-3 border rounded-lg focus:outline-none focus:ring-1 focus:ring-darkgreen"
                placeholder="Ví dụ: 8:00 - 17:00"
              />
            </div>

            <div className="mb-4">
              <label
                htmlFor="dateFrom"
                className="block text-gray-700 font-medium mb-2"
              >
                Ngày bắt đầu<span className="text-red-500">*</span>
              </label>
              <input
                type="date"
                id="dateFrom"
                name="dateFrom"
                value={formData.dateFrom}
                onChange={handleChange}
                className="w-full p-3 border rounded-lg focus:outline-none focus:ring-1 focus:ring-darkgreen"
                required
              />
            </div>

            <div className="mb-4">
              <label
                htmlFor="dateTo"
                className="block text-gray-700 font-medium mb-2"
              >
                Ngày kết thúc
                <span className="text-red-500">*</span>
              </label>
              <input
                type="date"
                id="dateTo"
                name="dateTo"
                value={formData.dateTo}
                onChange={handleChange}
                className="w-full p-3 border rounded-lg focus:outline-none focus:ring-1 focus:ring-darkgreen"
                required
              />
            </div>
            <div className="mb-4 text-xs text-gray-500">
              Nếu ở trên, bạn chọn Mức lương "Theo giờ", "Theo ngày" thì Ngày bắt đầu, Ngày kết thúc là dành cho thời gian làm việc của ứng viên.
              <br />
              Nếu ở trên, bạn chọn Mức lương "Theo tháng", "Theo năm", "Theo dự án" thì Ngày bắt đầu, Ngày kết thúc là thời gian bạn nhận hồ sơ.
              </div>
            <div className="mb-4">
              <label
                htmlFor="location"
                className="block text-gray-700 font-medium mb-2"
              >
                Địa điểm<span className="text-red-500">*</span>
              </label>
              <select
                name="location"
                className="w-full p-3 border rounded-lg focus:outline-none focus:ring-1 focus:ring-green-50"
                onChange={handleChange}
                value={formData.location}
              >
                {Object.entries(JobLocation).map(([key, value]) => (
                  <option key={key} value={key}>
                    {value}
                  </option>
                ))}
              </select>
            </div>

            <div className="mb-4">
              <label
                htmlFor="jobCategoryId"
                className="block text-gray-700 font-medium mb-2"
              >
                Danh mục công việc<span className="text-red-500">*</span>
              </label>
              <select
                className="w-full p-3 border rounded-lg focus:outline-none focus:ring-1 focus:ring-darkgreen"
                value={selectedCategory || ""}
                onChange={handleCategoryChange}
              >
                <option value="" disabled>
                  Chọn danh mục
                </option>
                {jobCategories.map((category) => (
                  <option
                    key={category.JobCategoryId}
                    value={category.JobCategoryId}
                  >
                    {category.JobCategoryName}
                  </option>
                ))}
              </select>
            </div>
            {/* <div>
              <label className="font-semibold text-gray-700">Company Logo (optional)</label>
              <input type="file" className="w-full p-2 border rounded-md" />
            </div> */}
            <button
              type="submit"
              className={`w-full py-3 bg-greenlogo text-bluelogo rounded-md font-medium ${
                isSubmitting ? "opacity-50" : "hover:bg-bluelogo hover:text-white hover:scale-105  transition duration-300 ease-in-out"
              } transition duration-300`}
              disabled={isSubmitting}
            >
              {isSubmitting ? "Đang đăng..." : "Đăng bài"}
            </button>
          </form>
        </div>
        {showSuccessPopup && (
          <div className="fixed inset-0 flex items-center justify-center bg-gray-900 bg-opacity-75">
            <div className="bg-white rounded-lg p-6 shadow-lg max-w-sm w-full">
              <h2 className="text-xl font-semibold text-center mb-4">
                Đăng bài tuyển dụng thành công!
              </h2>
              <button
                onClick={handleHomeRedirect}
                className="bg-greenlogo text-bluelogo w-full py-2 rounded-lg font-semibold  hover:bg-bluelogo hover:text-greenlogo hover:scale-105 transition duration-300"
              >
                Trở về trang chủ
              </button>
            </div>
          </div>
        )}
        {showLoginPrompt && (
          <div className="fixed inset-0 flex items-center justify-center bg-gray-900 bg-opacity-75">
            <div className="bg-white rounded-lg p-6 shadow-lg max-w-sm w-full">
              <h2 className="text-xl font-semibold text-center mb-4">
                Bạn phải đăng nhập để đăng bài tuyển dụng
              </h2>
              <button
                onClick={handleLoginRedirect}
                className="bg-greenlogo text-bluelogo w-full py-2 rounded-lg font-semibold  hover:bg-bluelogo hover:text-greenlogo hover:scale-105 transition duration-300"
              >
                Đăng nhập
              </button>
            </div>
          </div>
        )}

        {showServiceRedirect && (
          <div className="fixed inset-0 flex items-center justify-center bg-gray-900 bg-opacity-75">
            <div className="bg-white rounded-lg p-6 shadow-lg max-w-sm w-full">
              <h2 className="text-xl font-semibold text-center mb-4">
                Bạn không còn dịch vụ đăng tuyển nào. Hãy mua thêm dịch vụ.
              </h2>
              <div className="flex justify-center">
                <Link
                  className="bg-greenlogo text-bluelogo w-full py-2 rounded-lg font-semibold  hover:bg-bluelogo hover:text-greenlogo hover:scale-105 transition duration-300 text-center max-w-xs"
                  to="/dich-vu"
                >
                  Đi đến Dịch vụ
                </Link>
              </div>
            </div>
          </div>
        )}
        {/* Message for employee */}
        {isEmployee && error && (
          <div className="fixed inset-0 flex items-center justify-center bg-gray-900 bg-opacity-75">
            <div className="bg-white rounded-lg p-6 shadow-lg max-w-sm w-full">
              <h2 className="text-xl font-semibold text-center mb-4">
                {error}
              </h2>
              <button
                onClick={handleLogoutAndRedirect}
                className="bg-greenlogo text-bluelogo w-full py-2 rounded-lg font-semibold  hover:bg-bluelogo hover:text-greenlogo hover:scale-105 transition duration-300"
              >
                Đăng nhập lại
              </button>
            </div>
          </div>
        )}
        {/* Right Side - Testimonials */}
        {/* <div
          id="parent-container"
          className="bg-gradient-to-br from-green-100 to-blue-200 md:flex flex-col items-center justify-center p-10 flex"
        >
          <div className="space-y-4 max-w-md md:top-1/2 md:transform md:-translate-y-1/2">
            <div className="bg-white shadow-md p-4 rounded-lg opacity-70 hover:opacity-100 hover:shadow-lg hover:scale-105 transition duration-300  ">
              <p className="text-gray-900 text-sm md:text-md font-semibold">
                "Nhờ có Jobby, mình đã nhanh chóng tìm được một công việc bán
                thời gian phù hợp với lịch học và sở thích. Giao diện dễ dùng,
                bộ lọc thông minh giúp mình chọn được công việc ưng ý, và chỉ
                sau 24 giờ đã nhận được phản hồi từ nhà tuyển dụng. Nếu bạn đang
                tìm việc làm thêm, Jobby là lựa chọn tuyệt vời!"
              </p>
              <p className="text-gray-600 mt-2">
                Thu Ngân, Nhân viên tại{" "}
                <span className="text-blue-600">Quán Cafe S20</span>
              </p>
            </div>
            <div className="bg-white shadow-md p-4 rounded-lg opacity-70 hover:opacity-100 hover:shadow-lg hover:scale-105 transition duration-300 ">
              <p className="text-gray-900 text-sm md:text-md font-semibold">
                "Jobby giúp mình tìm được một công việc bán thời gian đúng với
                chuyên môn, lương tốt và môi trường làm việc chuyên nghiệp. Quá
                trình ứng tuyển nhanh gọn, nhà tuyển dụng phản hồi sớm, rất đáng
                tin cậy!"
              </p>
              <p className="text-gray-600 mt-2">
                Hồng Hà, Quản lý Fanpage{" "}
                <span className="text-blue-600"> </span>
              </p>
            </div>
            <div className="bg-white shadow-md p-4 rounded-lg opacity-70 hover:opacity-100 hover:shadow-lg hover:scale-105 transition duration-300 ">
              <p className="text-gray-900 text-sm md:text-md font-semibold">
                "Không ngờ việc tìm việc bán thời gian lại đơn giản đến vậy! Nhờ
                Jobby, mình đã có một công việc ưng ý mà không mất quá nhiều
                thời gian tìm kiếm. Rất tiện lợi và dễ sử dụng! "
              </p>
              <p className="text-gray-600 mt-2">
                Dương, Gia sư <span className="text-blue-600"> </span>
              </p>
            </div>
          </div>
        </div> */}
      </div>
    </div>
  );
};

export default PostJob;
