import React, { useEffect, useState } from "react";
import {
  API_GET_JOB_APPLY_DETAIL_BY_JOB,
  API_POST_HIRE_EMPLOYEE,
} from "../../Service/JobAPI";
import { JobApplyDetail } from "../../Types/job"; // Định nghĩa interface của JobApplyDetail
// import EmployeeModal from "../../Components/Modal/EmployeeModal";
import { API_GET_EMPLOYEE_INFO } from "../../Service/UserAPI";
import { useNavigate } from "react-router-dom";
import { useSuccess } from "../../Context/SuccessProvider";
interface JobApplicantsProps {
  jobId: number;
}
export interface EmployeeProfileResponse {
  EmployeeId: number;
  FirstName: string;
  LastName: string;
  Phone: string;
  Address: string;
  City: string;
  Region: string;
  Country: string;
  PostalCode: string;
  Description: string;
  Avt?: string;
  Cover?: string;
  UserID: number;
}
const JobApplicants: React.FC<JobApplicantsProps> = ({ jobId }) => {
  //  const { setError } = useError();
    const { setSuccess } = useSuccess();
  const [applicants, setApplicants] = useState<JobApplyDetail[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [, setSelectedEmployeeId] = useState<number | null>(null);
  const [updateList, setUpdateList] = useState(false);
  const [, setSelectedEmployee] =
    useState<EmployeeProfileResponse | null>(null);
  const nav = useNavigate();
  const handleOpenProfile = async (employeeId: number) => {
    try {
      const employeeData: EmployeeProfileResponse = await API_GET_EMPLOYEE_INFO(
        employeeId
      );
      if (!employeeData.UserID) {
        alert("UserId không tồn tại!");
        return;
      }
      nav(`/profile/${employeeData.UserID}`);
      window.scrollTo(0, 0);
    } catch (error) {
      console.error("Xảy ra lỗi khi lấy thông tin ứng viên", error);
      alert("Không thể lấy thông tin ứng viên. Vui lòng thử lại.");
    }
  };

  // const handleCloseModal = () => {
  //   setSelectedEmployee(null);
  //   setSelectedEmployeeId(null);
  // };

  useEffect(() => {
    const fetchApplicants = async () => {
      try {
        setLoading(true);
        const response = await API_GET_JOB_APPLY_DETAIL_BY_JOB(jobId);
        setApplicants(response as JobApplyDetail[]);
      } catch (error) {
        console.error("Có lỗi xảy ra khi lấy thông tin ứng viên!", error);
        setError("Không thể lấy danh sách ứng viên. Vui lòng thử lại.");
      } finally {
        setLoading(false);
      }
    };

    fetchApplicants();
  }, [jobId, updateList]); // Render lại khi jobId hoặc updateList thay đổi

  const handleHire = async (JobApplyId: number) => {
    try {
      await API_POST_HIRE_EMPLOYEE({ JobApplyId });

      setSuccess("Đã thuê ứng viên thành công!");

      setSelectedEmployee(null);
      setSelectedEmployeeId(null);

      // Kích hoạt useEffect để cập nhật danh sách ứng viên
      setUpdateList((prev) => !prev);
    } catch (error) {
      console.error("Thuê ứng viên thất bại", error);
      setError("Không thể thuê ứng viên. Vui lòng thử lại.");
    }
  };
  const filteredApplicants = applicants.filter(
    (applicant) => applicant.Status !== "Accepted"
  );
  if (loading) return <div className="text-center">Đang tải...</div>;
  if (error) return <div className="text-red-500 text-center">{error}</div>;

  return (
    <div className="pt-10 overflow-y-auto min-h-[80vh] bg-gray-100 flex flex-col items-center">
      <h1 className="text-3xl font-bold mb-6 text-blue-600">
        Danh sách ứng viên
      </h1>
      {filteredApplicants.length === 0 ? (
        <p className="text-lg text-gray-600">
          Chưa có ứng viên nào apply vào công việc này.
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-6xl p-4 max-h-full max-h-[70vh] overflow-y-auto">
          {filteredApplicants.map((applicant) => (
            <div
              key={applicant.JobApplyId}
              className="bg-white shadow-lg rounded-lg p-6"
            >
              <h2 className="text-2xl font-semibold mb-2">
                {applicant.FirstName} {applicant.LastName}
              </h2>
              <p className="text-gray-600 mb-4">
                Điện thoại: {applicant.Phone}
              </p>
              <div className="flex justify-between mt-4">
                <button
                  className="py-2 px-4 rounded transition duration-300 bg-greenlogo hover:darkgreen text-bluelogo"
                  onClick={() => handleHire(applicant.JobApplyId)}
                >
                  Nhận
                </button>
                <button
                  className="bg-greenlogo text-bluelogo py-2 px-4 rounded hover:bg-darkgreen transition duration-300"
                  onClick={() => handleOpenProfile(applicant.EmployeeId)}
                >
                  Xem Hồ Sơ
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
      {/* {selectedEmployee && (
        <EmployeeModal employee={selectedEmployee} onClose={handleCloseModal} />
      )} */}
    </div>
  );
};

export default JobApplicants;
