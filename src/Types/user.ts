export interface EmployeeProfile {
  UserId: number;
  EmployeeId: number;
  FirstName: string;
  LastName: string;
  Phone: string;
  Email: string;
  Address?: string;
  City?: string;
  Region?: string;
  Country?: string;
  PostalCode?: string;
  Image?: string;
  Description?: string;
  Resume?: string;
  Skills: string;
  Education: string;
  Experience: string;
  Language: string;
  Interest: string;
  SocialMedia: string;
  Status: string;
  DayOfBirth?: string;
  Gender?: "Male" | "Female" | "Other";
  IsIDCardVerified?: boolean;
  EmployeeCertifications?: string;
  Reviews?: any[];
  Cover?: string;
  CIFront?: string;
  CIBehind?: string;
  User?: ProfileUser;
  Avt?: string;
  Cv?: string;
}
export interface HiredEmployee {
  HireId: number;
  HireDate: string;  
  Status: string;
  JobId: number;
  EmployerId: number;
  EmployeeId: number;
  JobApplyId: number;
}
// export const defaultProfile: EmployeeProfile = {
//   UserId: 0,
//   FirstName:" ",
//   LastName: " ",
//   Phone: "",
//   Address:"",
//   City: "",
//   Region: "",
//   Country: "",
//   PostalCode: "",
//   Image: "",
//   Description: "",
//   Resume: "",
//   Skills: "",
//   Education: "",
//   Experience: "",
//   Language: "",
//   Interest: "",
//   SocialMedia: "",
//   Status: "",
//   Avt: "",
//   Cv: "",
//   Cover: "",
//   CIFront: "",
//   CIBehind: null,
// };
export interface EmployerProfile {
  EmployerId: number;
  Name?: string;
  Description?: string;
  CompanyName?: string;
  CompanyDescription?: string;
  CompanyWebsite?: string;
  CompanyLogo?: string;
  CompanyLocation?: string;
  CompanyContact?: string;
  CompanyEmail?: string;
  CompanyPhone?: string;
  CompanyType?: string;
  CompanySize?: string;
  CompanyIndustry?: string;
  CompanyFounded?: string;
  CompanyMission?: string;
  CompanyVision?: string;
  CompanyValues?: string;
  CompanyBenefits?: string;
  CompanyProjects?: string;
  CompanyServices?: string;
  Avt?: string; // Avatar
  Cover?: string; // Cover image
  CiFront?: string; // Company Identification Front
  CiBehind?: string; // Company Identification Behind
  UserID: number; 
  birthDate: string;
}
export interface ProfileUser {
  employer?: EmployerProfile,
  employee?: EmployeeProfile,
  Email?: string,
  Phone?: string,
  UserType?: string,
  UserId?: number,
  Username?: string,
  UserGender?: string,
  birthDate?:string
}
export interface User {
  UserId: number;
  Username: string;
  PasswordHash: string;
  Email: string;
  Phone: string;
  Gender: "Male" | "Female" | "Other";
  IsBanned: boolean;
  UserType: "Admin" | "Employee" | "Employer"; // thêm các loại user khác nếu có
}