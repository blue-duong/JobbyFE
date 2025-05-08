import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { API_GET_JOB_CATEGORIES, API_GET_JOBS, API_GET_MY_APPLIED_JOBS } from "../../Service/JobAPI";
import { JobList_Response, JobCategory_Response, JobAppliedList_Response, } from "../../Types/job";
import dayjs from "dayjs";
import { applyForJob } from "../../utils/jobUtils";
import { useError } from "../../Context/ErrorProvider";
import { useSuccess } from "../../Context/SuccessProvider";
import defaultImg from "../../assets/carousel/2.png"
import { SalaryUnit, JobLocation } from "../../Types/constant";
import { JobAppliedList_Response } from "../../Types/job";
import { ProfileUser } from "../../Types/user";
import { API_GET_USER_PROFILE } from "../../Service/UserAPI";

const JobList: React.FC = () => {
  const navigate = useNavigate();
  const [jobs, setJobs] = useState<JobList_Response[]>([]);
  const [currentPage, setCurrentPage] = useState(0);
  const [title, setTitle] = useState("");
  const [locationSearch, setLocationSearch] = useState("");
  const [category, setCategory] = useState("");
  const [loading] = useState(false);
  const { setError } = useError();
  const { setSuccess } = useSuccess();
  const [jobCategories, setJobCategories] = useState<JobCategory_Response[]>(
    []
  );
  const [, setProfile] = useState<ProfileUser | null>(null);
  const [visibleCount, setVisibleCount] = useState(8);
  const [isAppliedSuccess, setIsAppliedSuccess] = useState(false);
  const [isApplying, setIsApplying] = useState(false);
  const [appliedJobs, setAppliedJobs] = useState<JobAppliedList_Response[]>([]);
  const loggedInUserId = JSON.parse(
    localStorage.getItem("User") || "{}"
  ).UserId;
  const [userType, setUserType] = useState<"Employee" | "Employer" | null>(null);

  useEffect(() => {
    const fetchAppliedJobs = async () => {
      try {
        const fetchJobs = (await API_GET_MY_APPLIED_JOBS({
          success: "Pending",
        })) as JobAppliedList_Response[];
        if (fetchJobs) {
          setAppliedJobs(fetchJobs);
        }
      } catch (error) {
        console.error("Error fetching jobs:", error);
      }
    };
    fetchAppliedJobs();
  }, [isAppliedSuccess]);
  useEffect(() => {
    const fetchData = async () => {
      const searchJobs = (await API_GET_JOBS({
        title,
        location: locationSearch,
        category,
        pageSize: 8,
        pageNumber: 0,
      })) as unknown as JobList_Response[];
      
      if (searchJobs) {
        setJobs(searchJobs);
        const sortedJobs = searchJobs.filter(job => job.IsClosed === false).sort((a, b) => b.JobId - a.JobId);

        setJobs(sortedJobs);
        setCurrentPage(currentPage);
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
  useEffect(() => {
      const fetchProfile = async () => {
        try {
          const userProfileData: ProfileUser = await API_GET_USER_PROFILE(
            loggedInUserId ? Number(loggedInUserId) : undefined
          );
          setProfile(userProfileData);
          if (userProfileData?.UserType === "Employee") {
            setUserType("Employee");
          } else {
            setUserType("Employer");
          }
        } catch (error) {
          setUserType(null)
        }
      };
      fetchProfile();
    }, [loggedInUserId, userType]);
  const getJobLocationName = (locationKey?: string): string => {
    return locationKey && JobLocation[locationKey as keyof typeof JobLocation]
      ? JobLocation[locationKey as keyof typeof JobLocation]
      : "Địa điểm không xác định";
  };
  const getCategoryName = (JobCategoryId?: number) => {
    if (!JobCategoryId) {
      console.warn("Không xác định được danh mục công việc!");
      return null; // Ảnh mặc định
    }

    const category = jobCategories.find(
      (cat) => cat.JobCategoryId === Number(JobCategoryId)
    );

    // console.log("Category found:", category);
    return category?.JobCategoryName || null; // Nếu không tìm thấy thì trả về ảnh mặc định
  };
  // Lọc danh sách job theo từ khóa
  const filteredJobs = useMemo(() => {
    return jobs.filter(job =>
      (!title || job.Title?.toLowerCase().includes(title.toLowerCase())) &&
      (!locationSearch || getJobLocationName(job.Location).toLowerCase().includes(locationSearch.toLowerCase())) &&
      (!category || getCategoryName(Number(job.JobCategoryId))?.toLowerCase().includes(category.toLowerCase()))
    );
  }, [jobs, title, locationSearch, category]);


  const visibleJobs = filteredJobs.slice(0, visibleCount);

  useEffect(() => {
      const fetchAppliedJobs = async () => {
        try {
          const fetchJobs = (await API_GET_MY_APPLIED_JOBS({
            success: "Pending",
          })) as JobAppliedList_Response[];
          if (fetchJobs) {
            setAppliedJobs(fetchJobs);
          }
        } catch (error) {
          console.error("Error fetching jobs:", error);
        }
      };
      fetchAppliedJobs();
    }, [isAppliedSuccess]);
    useEffect(() => {
        const fetchProfile = async () => {
          try {
            const userProfileData: ProfileUser = await API_GET_USER_PROFILE(
              loggedInUserId ? Number(loggedInUserId) : undefined
            );
            setProfile(userProfileData);
            if (userProfileData?.UserType === "Employee") {
              setUserType("Employee");
            } else {
              setUserType("Employer");
            }
          } catch (error) {
            setUserType(null)
          }
        };
        fetchProfile();
      }, [loggedInUserId, userType]);
  const handleViewDetails = (jobId: number) => {
    navigate(`/job/${jobId}`);
  };
  const isApplied = (jobId: number) => {
    return appliedJobs.some((job) => job.JobId === jobId);
  }
  const handleApply = async (JobId: number) => {

    if (isApplying) return;
    if (isApplied(JobId)) return;

    setIsApplying(true); // bắt đầu loading

    if (!loggedInUserId) {
      setIsApplying(false); // dừng loading nếu chưa login
      setError("Vui lòng đăng nhập với vai trò người tìm việc để ứng tuyển");
      navigate("/login");
      return;
    }

    const success = await applyForJob(JobId); // đợi API chạy xong rồi mới tiếp tục
    console.log(success)
    if (success) {
      setSuccess("Chúc mừng bạn đã ứng tuyển thành công!");
      setIsAppliedSuccess(!isAppliedSuccess);
    } else {
      setError("Có lỗi xảy ra trong quá trình ứng tuyển. Vui lòng thử lại.");
    }


    setIsApplying(false); // ✅ chỉ tắt loading sau khi xử lý xong API
  };
  const getCategoryImage = (JobCategoryId?: number) => {
    if (!JobCategoryId) {
      console.warn("Không xác định được danh mục công việc!");
      return defaultImg; // Ảnh mặc định
    }

    const category = jobCategories.find(
      (cat) => cat.JobCategoryId === JobCategoryId
    );
    // console.log("Category found:", category);
    return category?.Image || defaultImg; // Nếu không tìm thấy thì trả về ảnh mặc định
  };


  return (
    <div className="pt-20 min-h-screen bg-white p-6">
      <div className="max-w-6xl mx-auto">
        {/* Search Section */}
        <div className="bg-white p-6 rounded-lg shadow-md mb-6">
          <h1 className="text-2xl sm:text-3xl font-bold mb-4 text-center">
            Tìm Kiếm Công Việc
          </h1>
          <p className="text-center mb-4 text-sm sm:text-base">
            Tìm công việc phù hợp với kỹ năng của bạn
          </p>
          <div className="flex flex-col sm:flex-row justify-center sm:space-x-4 space-y-4 sm:space-y-0">
            <input
              type="text"
              placeholder="Nhập Tiêu đề Công việc"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
              }}
              className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 w-full sm:w-auto"
            />
            <input
              type="text"
              placeholder="Nhập Địa điểm"
              value={locationSearch}
              onChange={(e) => setLocationSearch(e.target.value)}
              className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 w-full sm:w-auto"
            />
            <input
              type="text"
              placeholder="Danh mục Công việc"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 w-full sm:w-auto"
            />
            {/* Uncomment and add functionality if needed */}
            {/* <button
      className="bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600 w-full sm:w-auto"
      onClick={handleSearch}
    >
      Tìm kiếm
    </button> */}
          </div>
        </div>

        {/* Job List Section */}
        {/* <div className="mb-4">
          <h2 className="text-xl font-bold text-gray-700">
            Tổng số công việc hiện tại ({jobsCount})
          </h2>
        </div> */}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {visibleJobs.map((job) => (
            <div
              key={job.JobId}
              className="border max-w-80 rounded-lg shadow-md flex flex-col transition-all duration-300 ease-in-out hover:shadow-lg group overflow-hidden"
            >
              <div>
                <div className="flex items-center justify-center w-full h-60 overflow-hidden bg-white ">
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
              {/* <div className="mb-2">
                <span
                  className={`inline-block px-3 py-1 rounded-full text-xs ${
                    job.JobType === JobType.FullTime
                      ? "bg-green-500 text-white"
                      : "bg-yellow-500 text-white"
                  }`}
                >
                  {job.JobType}
                </span>
              </div> */}
              <p className="mx-4 text-gray-500">Địa điểm: <span className="font-medium text-black">{getJobLocationName(job.Location)}</span> </p>
              <div className="flex flex-wrap items-center mx-4 mb-4 text-gray-500">
                <span className="whitespace-nowrap">Thời gian: &nbsp;</span>
                {dayjs(job.DateFrom).isSame(job.DateTo, "day") ? (
                  <p className="font-medium text-black">
                    {dayjs(job.DateFrom).format("DD/MM/YYYY")}
                  </p>
                ) : (
                  <div className="inline-flex flex-wrap">
                    <p className="font-medium text-black">{dayjs(job.DateFrom).format("DD/MM/YYYY")}</p>
                    <span className="font-medium mx-2 text-black">-</span>
                    <p className="font-medium text-black">{dayjs(job.DateTo).format("DD/MM/YYYY")}</p>
                  </div>
                )}
              </div>
              <div className="flex flex-col items-center sm:flex-row sm:justify-between px-4 mb-4 mt-auto">
                <button
                  className="bg-white text-sm md:text-md font-semibold text-bluelogo px-2 py-2 rounded-lg hover:bg-greenlogo hover:scale-105 transition duration-300 ease-in-out"
                  onClick={() => handleViewDetails(job.JobId)}
                >
                  Xem chi tiết
                </button>
                {userType === "Employer" ? <></> :
                  <>
                    {!!isApplied(job.JobId) ?
                      <button
                        className="bg-greenlogo text-sm font-semibold md:text-md text-bluelogo px-4 py-2 rounded-lg"
                      >
                        Đã ứng tuyển
                      </button>
                      :
                      <button
                        className="bg-greenlogo text-sm font-semibold md:text-md text-bluelogo px-4 py-2 rounded-lg hover:bg-bluelogo hover:text-greenlogo hover:scale-105 transition duration-300 ease-in-out"
                        onClick={() => handleApply(job.JobId)}
                        disabled={isApplying}
                      >
                        Ứng tuyển ngay
                      </button>}

                  </>
                }
              </div>
            </div>
          ))}
        </div>

        {/* Load more button */}

        <div className="flex justify-center mt-6">
          {visibleCount < filteredJobs.length && (
            <button onClick={() => setVisibleCount(visibleCount + 8)}
              className="text-darkgreen hover:text-bluelogo hover:scale-105 transition duration-300 underline"
              disabled={loading}>
              {loading ? "Đang Tải..." : "Xem Thêm"}
            </button>
          )}
        </div>


      </div>
    </div>
  );
};

export default JobList;
