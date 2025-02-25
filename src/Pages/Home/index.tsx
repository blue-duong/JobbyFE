import React, { useEffect, useState } from "react";
import { API_GET_JOB_CATEGORIES, API_GET_JOBS } from "../../Service/JobAPI";
import { SalaryUnit } from "../../Types/constant";
import dayjs from "dayjs";
import { JobCategory_Response, JobList_Response } from "../../Types/job";
import { Link, useNavigate } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import "../../../node_modules/swiper/swiper-bundle.min.css";
import { Autoplay } from "swiper/modules";
import { applyForJob } from "../../utils/jobUtils";
import Carousel from "../../Components/Carousel/carousel";
import employeesvg from "../../assets/svg/employee.svg";
import employersvg from "../../assets/svg/employer.svg";
import defaultImg from "../../assets/carousel/2.png"
import { useError } from "../../Context/ErrorProvider";
import { useSuccess } from "../../Context/SuccessProvider";

const Home: React.FC = () => {
  const nav = useNavigate();
  const [featuredJobs, setFeaturedJobs] = useState<JobList_Response[]>([]);
  const [jobCategories, setJobCategories] = useState<JobCategory_Response[]>(
    []
  );
  const { setError } = useError();
  const { setSuccess } = useSuccess();
  const handleApply = async (jobId: number) => {
    const success = await applyForJob(jobId);
    if (success) {
      setSuccess("Chúc mừng bạn đã ứng tuyển thành công!");
    } else {
      setError("Có lỗi xảy ra trong quá trình ứng tuyển. Vui lòng thử lại.");
    }
  };
  useEffect(() => {
    const fetchData = async () => {
      const fetchJobs = (await API_GET_JOBS({
        pageNumber: 0,
        pageSize: 6,
      })) as unknown as JobList_Response[];

      if (fetchJobs) {
        setFeaturedJobs(fetchJobs);
      }

      const fetchJobCategories =
        (await API_GET_JOB_CATEGORIES()) as unknown as JobCategory_Response[];

      if (fetchJobCategories) {
        const categoriesWithDefaultSelected = fetchJobCategories.map(
          (category) => ({
            ...category,
            Selected: category.Selected ?? false,
          })
        );
        setJobCategories(categoriesWithDefaultSelected);
      }
    };
    fetchData();
  }, []);
 

  // const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
  //   e.preventDefault();
  //   nav("/tim-cong-viec", { state: { search: "search" } });
  //   // console.log(e.currentTarget);
  // };
  const handleViewDetails = (jobId: number) => {
    nav(`/job/${jobId}`);
  };
  const getCategoryImage = (JobCategoryId?: number) => {
    if (!JobCategoryId) {
      console.warn("jobCategoryId undefined or empty!");
      return defaultImg; // Ảnh mặc định
    }

    const category = jobCategories.find(
      (cat) => cat.JobCategoryId === JobCategoryId
    );

    // console.log("Category found:", category);
    return category?.Image || defaultImg; // Nếu không tìm thấy thì trả về ảnh mặc định
  };

  return (
    <div className="pt-[60px] bg-white min-h-screen flex flex-col items-center justify-center text-center">
      {/* Header Section */}
      {/* <h1 className="text-5xl font-extrabold text-gray-800 mt-10 font-big-shoulders">
        Jobby
      </h1> */}
      <div className="w-full">
        <Carousel />
      </div>
      <div className="container mx-auto py-16">
        <h2 className="text-3xl font-bold text-darkgreen mb-4">Sứ mệnh</h2>
        <p className="text-xl text-gray-700 mb-10">
          Kết nối người lao động và nhà tuyển dụng lao động một cách dễ dàng
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[
            {
              title: 'Người lao động',
              description: [
                'Dễ dàng tiếp cận các cơ hội việc làm thông qua một nền tảng duy nhất',
                'Tìm kiếm công việc một cách nhanh chóng và thuận tiện',
                'Thiết kế thân thiện với người dùng giúp người lao động dễ dàng sử dụng'
              ],
              icon: <img src={employeesvg} alt="employeesvg" className="w-20 h-20 mx-auto" />
            },
            {
              title: 'Nhà tuyển dụng',
              description: [
                'Tìm kiếm lao động tạm thời nhanh chóng',
                'Giải pháp linh hoạt trong việc quản lý nguồn nhân lực mà không cần cam kết dài hạn',
                'Giảm tỷ lệ luân chuyển lao động và tác động tiêu cực của việc thiếu tính chuyên nghiệp'
              ],
              icon: <img src={employersvg} alt="employersvg" className="w-20 h-20 mx-auto" />
            }
          ].map(({ title, description, icon }) => (
            <div
              key={title}
              className="p-6 border border-darkgreen rounded-lg shadow-sm h-full flex flex-col group hover:bg-bluelogo hover:scale-105 transition duration-300"
            >
              <h3 className="text-xl font-semibold text-darkgreen mb-2 group-hover:text-greenlogo">{title}</h3>
              <div className="text-4xl mb-4">{icon}</div>
              <div className="flex-grow">
                {description.map((line, index) => (
                  <p key={index} className="text-gray-600 group-hover:text-white">{line}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* <img src={logo} alt="logo" className="mt-6 max-w-40 mb-[-60px] " />
      <p className="text-3xl font-bold text-gray-800 mt-2 font-big-shoulders ">
        Việc làm mê ly
      </p>
      <p className="text-gray-500 mt-2">
        Uy tín - Tận tâm - Nhanh chóng - Thuận tiện
      </p> */}

      {/* Search Bar */}
      {/* <form onSubmit={handleSearch} className="relative mt-8 w-full max-w-2xl">
        <input
          type="text"
          placeholder="Tên công việc"
          className="w-full h-14 px-6 pl-12 rounded-full border border-gray-300 focus:outline-none focus:border-green-500"
        /> */}
      {/* <img
          src={}
          alt="search icon"
          className="absolute left-4 top-3 h-8 w-8 text-gray-500"
        /> */}
      {/* <button className="absolute right-2 top-2 h-10 px-6 bg-green-500 text-white font-semibold rounded-full hover:scale-105 transition duration-300 hover:bg-black">
          Tìm
        </button>
      </form> */}
      {/* Job People Illustration */}
      {/* <div className="mt-10 px-6">
       
        <img
          src={jobImage}
          alt="Jobs People"
          className="w-full max-w-[60rem] mx-auto h-auto"
        />
      </div> */}
      {/* Featured Jobs Section */}
      <div className="mt-20 px-2 xs:px-10">
        <div className="flex justify-center items-center mb-8">
        <h2 className="text-3xl font-bold text-darkgreen mb-4">Việc làm nổi bật</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-8">
          {featuredJobs.map((job) => (
            <div
              key={job.JobId}
              className="border max-w-80 rounded-lg shadow-md flex flex-col transition-all duration-300 ease-in-out hover:shadow-lg group overflow-hidden"
            >
              <div className="mb-4">
                <div className="flex items-center justify-center w-full h-60 overflow-hidden bg-gray-100 ">
                  <img
                    src={getCategoryImage(Number(job.JobCategoryId))}
                    alt={job.Title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-300 ease-in-out"
                  />
                </div>

                <div className="mx-4 overflow-hidden">
                  <h3 className="text-xl font-semibold h-16 pt-2 max-w-full overflow-hidden text-ellipsis line-clamp-2">
                    {job.Title}
                  </h3>
                  <div className="flex mt-4 items-center">
                    <p className="text-gray-500">Lương:</p>
                    <p className="ml-2 font-medium">
                      {(job.Salary ?? 0).toLocaleString("en-US", {
                        minimumFractionDigits: 0,
                        useGrouping: true,
                      })}{" "}
                      VND - {SalaryUnit[job.SalaryUnit as unknown as keyof typeof SalaryUnit] ?? "N/A"}
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap items-center mx-4 mb-4 text-gray-500">
                <span className="whitespace-nowrap">Thời gian: &nbsp;</span>
                <div className="inline-flex flex-wrap">
                  <p className="font-medium text-black">{dayjs(job.DateFrom).format("DD/MM/YYYY")}</p>
                  <span className="font-medium mx-2 text-black">-</span>
                  <p className="font-medium text-black">{dayjs(job.DateTo).format("DD/MM/YYYY")}</p>
                </div>
              </div>


              <div className="flex flex-col items-center sm:flex-row sm:justify-between px-4 mb-4 mt-auto">
                <button
                  className="bg-white text-sm md:text-md font-semibold text-bluelogo px-4 py-2 rounded-lg hover:bg-greenlogo hover:scale-105 transition duration-300 ease-in-out"
                  onClick={() => handleViewDetails(job.JobId)}
                >
                  Xem chi tiết
                </button>
                <button
                  className="bg-greenlogo text-sm font-semibold md:text-md text-bluelogo px-4 py-2 rounded-lg hover:bg-bluelogo hover:text-greenlogo hover:scale-105 transition duration-300 ease-in-out"
                  onClick={() => handleApply(job.JobId)}
                >
                  Ứng tuyển ngay
                </button>
              </div>

            </div>

          ))}
        </div>
        <div className=" text-darkgreen hover:text-bluelogo hover:scale-105 transition duration-300 ease-in-out font-semibold text-lg mt-8">
          <Link
            to="/tim-cong-viec"
            className=" "
          >
            Xem tất cả &rarr;
          </Link>
        </div>

      </div>
      <section className="py-10 w-full">
        <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-darkgreen mb-4">Danh mục công việc</h2>
        <p className="text-xl text-gray-700">Phân loại các công việc theo lĩnh vực, ngành nghề, đặc điểm chung </p>
        <p className="text-xl text-gray-700 mb-8">giúp người tìm việc dễ dàng lựa chọn công việc phù hợp với kỹ năng và kinh nghiệm </p>
          <Swiper
            speed={1200}
            autoplay={{
              delay: 1500,
            }}
            modules={[Autoplay]}
            breakpoints={{
              360: {
                slidesPerView: 3,
                spaceBetween: 5,
              },
              600: {
                slidesPerView: 4,
                spaceBetween: 5,
              },
              1200: {
                slidesPerView: 8,
                spaceBetween: 5,
              },
            }}
          >
            {jobCategories.map((category, index) => (
              <SwiperSlide key={index}>
                <div
                  className={`flex flex-col items-center justify-center border p-4 w-36 h-32 rounded-lg justify-between ${category.Selected ? "bg-green-500 text-white" : "bg-white"
                    }`}
                >
                  <img
                    src={category.Image}
                    alt={category.JobCategoryDescription}
                    className="h-16 w-16 mb-4 rounded-full"
                  />
                  <p>{category.JobCategoryName}</p>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* <section className="py-10">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold text-center mb-8">Về chúng tôi</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {blogs.map((item, index) => (
              <div
                key={index}
                className="border rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
              >
                <img
                  src={item.imgSrc}
                  alt="About"
                  className="w-30 h-auto object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                  <p className="text-gray-500 mb-4">{item.description}</p>
                  <a
                    href="#"
                    className="text-green-500 hover:text-green-700 flex items-center"
                  >
                    READ MORE
                    <span className="ml-2">→</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section> */}
    </div>
  );
};

export default Home;
