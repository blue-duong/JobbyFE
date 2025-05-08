import { useEffect, useState } from "react";
import { API_GET_JOB_DETAIL } from "../../Service/JobAPI";
import { useParams, useNavigate } from "react-router-dom";
import { applyForJob } from "../../utils/jobUtils";
import Carousel from "../../Components/Carousel/carousel";
import { API_GET_EMPLOYER_INFO } from "../../Service/UserAPI";
import { EmployerProfile } from "../../Types/user";
import { SalaryUnit} from "../../Types/constant";
import { useError } from "../../Context/ErrorProvider";
import { useSuccess } from "../../Context/SuccessProvider";
import { Link } from 'react-router-dom';
interface JobDetail_Response {
  EmployerId: number;
  JobId: number;
  Title: string;
  Description: string;
  EmployerName: string;
  CompanyName: string;
  JobCategoryName: string;
  JobType: string;
  Location: string;
  Salary: number;
  DateFrom: string;
  DateTo: string;
  EmployerDescription: string;
  WorkingHours?: string;
  Requirements?: string;
  Benefits?: string;
  SalaryUnit: string;
}

const JobDetail = () => {
  const { jobId } = useParams<{ jobId?: string }>();
  const [job, setJob] = useState<JobDetail_Response | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [employer, setEmployer] = useState<EmployerProfile | null>(null);
  const [error, setErrorState] = useState<string | null>(null);
  const [, setUser] = useState<any>(null);
  const { setSuccess } = useSuccess();
  const { setError } = useError();
  useEffect(() => {
    const fetchJobDetail = async () => {
      if (jobId) {
        try {
          const numericJobId = Number(jobId);
          const jobDetail: JobDetail_Response = await API_GET_JOB_DETAIL(
            numericJobId
          );
          setJob(jobDetail as JobDetail_Response);
          const employerInfo: EmployerProfile = await API_GET_EMPLOYER_INFO(
            jobDetail.EmployerId
          );
          console.log("Employer Info:", employerInfo); // Add this line to debug
          setEmployer(employerInfo);
        } catch (err: any) {
          setErrorState(err.message);
        } finally {
          setLoading(false);
        }
      } else {
        setErrorState("Job ID is required.");
        setLoading(false);
      }
    };

    const fetchUser = () => {
      const storedUser = localStorage.getItem("User");
      if (storedUser) {
        try {
          setUser(JSON.parse(storedUser));
        } catch {
          setUser(null); // Dữ liệu không hợp lệ
        }
      } else {
        setUser(null);
      }
    };

    fetchJobDetail();
    fetchUser();
  }, [jobId]);

  const handleApply = async (jobId: number) => {
    const success = await applyForJob(jobId);
    if (success) {
      setSuccess("Chúc mừng bạn đã ứng tuyển thành công!");
    } else {
     setError("Có lỗi xảy ra trong quá trình ứng tuyển. Vui lòng thử lại.");
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="spinner-border text-primary" role="status">
          <span className="sr-only">Đang tải...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="text-red-500 text-center p-10">Lỗi: {error}</div>
      </div>
    );
  }

  if (!job) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="text-center p-10">Không có thông tin công việc.</div>
      </div>
    );
  }

  return (
    <div className="container mx-auto pt-[60px] min-h-screen">
      <div className="w-full mb-6">
        <Carousel />
      </div>
      <div className="rounded-lg">
        {/* Header Section */}
        <div className="p-6 bg-white shadow-lg rounded-lg border-[2px] border-grey-300">
          <h1 className="text-3xl font-bold mb-4">{job.Title}</h1>
          <div className="flex flex-col gap-2 text-black">
            <p>
              <span className="text-black">Mức lương: </span>
              {job.Salary.toLocaleString()} VND - {" "}
              {SalaryUnit[job.SalaryUnit as keyof typeof SalaryUnit] ||
                job.SalaryUnit}
            </p>
            <p> Địa điểm: {job.Location}</p>
            <p>Danh mục: {job.JobCategoryName}</p>
            {/* <p>Hạn cuối: {new Date(job.DateFrom).toLocaleDateString()}</p> */}
          </div>
        </div>

        <div className="flex flex-col xl:flex-row p-6">
          {/* Left Section */}
          <div className="flex-1 p-4">
            <div>
              <div>
                <h2 className="text-xl font-bold">Mô tả công việc</h2>
                <div className=" whitespace-pre-line">{job.Description}</div>
              </div>
            </div>
            <div className="mt-6">
              <h2 className="text-xl font-bold whitespace-pre-line">
                Yêu cầu ứng viên
              </h2>
              <div className=" whitespace-pre-line">{job.Requirements}</div>
            </div>
            <div className="mt-6">
              <h2 className="text-xl font-bold">Quyền lợi</h2>
              <div className=" whitespace-pre-line">{job.Benefits}</div>
            </div>
          </div>

          {/* Right Section */}
          <div className="shadow-lg w-full xl:w-1/3 rounded-lg border-x">
            <div className="bg-greenlogo rounded-t-lg border-b border-darkgreen flex items-center p-4">
              <img
                src={employer?.CompanyLogo || "https://res.cloudinary.com/dyilvah0c/image/upload/v1740412658/Jobby/ypyqifnte983migtz6lg.png"}
                alt="Employer Avatar"
                className="w-16 h-16 rounded-full object-cover mr-4"
              />
              <h2 className="text-lg font-bold">{job.EmployerName}</h2>
            </div>

            <div className="bg-white p-4 rounded-b-lg">
              <p>
                <span className="font-bold">Công ty:</span>{" "}
                {employer?.CompanyName || "Không có thông tin"}
              </p>
              <p>
                <span className="font-bold">Email:</span>{" "}
                {employer?.CompanyEmail || "Không có thông tin"}
              </p>
              <p>
                <span className="font-bold">Số điện thoại:</span>{" "}
                {employer?.CompanyPhone || "Không có thông tin"}
              </p>
              <p>
                <span className="font-bold">Địa chỉ:</span>{" "}
                {employer?.CompanyLocation || "Không có thông tin"}
              </p>

              <div className="mt-6 flex flex-col gap-3">
                <button
                  className="bg-greenlogo w-full text-bluelogo font-semibold px-6 py-3 rounded-lg shadow-md hover:bg-bluelogo hover:text-white hover:scale-105 transition duration-300 ease-in-out"
                  onClick={() => handleApply(job.JobId)}
                >
                  Ứng tuyển ngay
                </button>
                {employer && (employer.UserID) ? (
    <Link
      to={`/profile/${employer.UserID}`}
      className="bg-white w-full text-bluelogo border-2 border-bluelogo font-semibold px-6 py-3 rounded-lg shadow-md hover:bg-bluelogo hover:text-white hover:scale-105 transition duration-300 ease-in-out text-center"
    >
      Xem thông tin nhà tuyển dụng
    </Link>
  ) : (
    <div className="text-gray-500 text-center">Loading employer information...</div>
  )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobDetail;
