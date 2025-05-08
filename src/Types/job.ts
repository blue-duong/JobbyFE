import { JobType, SalaryUnit } from "./constant";

export interface JobList_Response {
  JobId: number;
  Title: string;
  JobCategoryId: string;
  JobType: JobType;
  Salary?: number;
  DateFrom?: string;
  DateTo?: string;
  EmployerId: number;
  Description?: string;
  Location?: string;
  JobDescription?: string;
  CompanyName?: string;
  CompanyLogo?: string;
  CompanyLocation?: string;
  CompanyIndustry?: string;
  SalaryUnit: SalaryUnit;
  IsClosed: boolean;
}
// src/Types/job.ts

export interface JobApplyDetail {
  JobApplyId: number;
  ApplyDate: string; // Có thể đổi sang Date nếu cần
  EmployeeId: number;
  LastName: string;
  FirstName: string;
  Phone: string;
  Status: string;
  Avt: string; // Đường dẫn đến ảnh đại diện
  Cover: string;
  UserId: number; // Đường dẫn đến ảnh bìa
}

export interface JobAppliedDetail {
  JobCategoryName: string;
  JobType: JobType;
  Amount: number;
  DateFrom?: string;
  DateTo?: string;
  Location?: string;

}


export interface JobAppliedList_Response {
  JobApplyId: number;
  ApplyDate: string; // Có thể đổi sang Date nếu cần
  Description?: string;
  JobSalary?: number;
  JobTitle: string;
  JobId:number;
  JobDetail: JobAppliedDetail;
}
export interface PostJob_Request {
  Title: string;
  Description?: string;
  Salary?: number;
  DateFrom: string;
  DateTo: string;
  JobType: JobType;
  JobCategoryId: number;
  EmployerId: number;
}

export interface JobCategory_Response {
  id: number;
  JobCategoryId: number;
  JobCategoryName?: string;
  Image?: string;
  Cover?: string;
  JobCategoryDescription?: string;
  Selected?: boolean;
}
