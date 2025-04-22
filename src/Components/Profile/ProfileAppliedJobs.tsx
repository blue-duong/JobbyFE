import React from "react";
import { JobAppliedList_Response } from "../../Types/job";
import dayjs from "dayjs";
import { JobType } from "../../Types/constant";

interface ProfileAppliedJobsProps {
  appliedJobs: JobAppliedList_Response[];
  handleUnapplyJob: (jobAppliedId: number) => void;
  handleViewDetails: (jobId: number) => void;
}

const ProfileAppliedJobs: React.FC<ProfileAppliedJobsProps> = ({
  appliedJobs,
  handleUnapplyJob,
  handleViewDetails,
}) => {
  if (!appliedJobs.length) {
    return (
      <p className="text-gray-500 text-center">
        Chưa có công việc nào được ứng tuyển.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
      {appliedJobs.map((job) => (
        <div
          key={job.JobApplyId}
          className="bg-white p-4 border rounded-lg shadow hover:shadow-lg transition-shadow h-full flex justify-between items-center"
        >
          <div className="flex-1 pr-4">
            <h2 className="text-xl font-bold">{job.JobTitle}</h2>
            <span
              className={`inline-block px-3 py-1 rounded-full text-xs ${
                job.JobDetail.JobType === JobType.FullTime
                  ? "bg-greenlogo text-bluelogo"
                  : "bg-yellow-500 text-white"
              }`}
            >
              {job.JobDetail.JobType}
            </span>
            <p className="text-gray-500 mb-2">
              Lương: {job.JobSalary?.toLocaleString("en-US")} VND
            </p>
            <p className="text-gray-500 mb-2">
              Địa điểm: {job.JobDetail.Location}
            </p>
            <div className="flex flex-row mt-2">
              {dayjs(job.JobDetail.DateFrom).isSame(
                job.JobDetail.DateTo,
                "day"
              ) ? (
                <p className="text-gray-500">
                  Thời gian:{" "}
                  {dayjs(job.JobDetail.DateFrom).format("DD/MM/YYYY")}
                </p>
              ) : (
                <>
                  <p className="text-gray-500">
                    Thời gian:{" "}
                    {dayjs(job.JobDetail.DateFrom).format("DD/MM/YYYY")}
                  </p>
                  <span className="text-gray-500 mx-2">-</span>
                  <p className="text-gray-500">
                    {dayjs(job.JobDetail.DateTo).format("DD/MM/YYYY")}
                  </p>
                </>
              )}
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <button
              className="bg-gray-200 text-gray-800 px-4 py-2 rounded-lg hover:bg-gray-300"
              onClick={() => handleViewDetails(job.JobId)}
            >
              Xem chi tiết
            </button>
            <button
              className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
              onClick={() => handleUnapplyJob(job.JobApplyId)}
            >
              Hủy ứng tuyển
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProfileAppliedJobs;
