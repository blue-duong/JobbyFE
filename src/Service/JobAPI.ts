import { AxiosError } from "axios";
import AxiosApi from "../Configs/axios";
import { errorData, FormDataOrOther } from "../Types/constant";

export const API_GET_JOBS = <T>(formData: FormDataOrOther<T>): Promise<T> => {
  return AxiosApi.get<T>(`/odata/Job`, formData)
    .then((response) => {
      if (response.data) {
        return response.data;
      } else {
        const error = response.error as AxiosError;
        const x = error.response?.data as errorData;
        throw new Error(x.error || "Dữ liệu đầu vào không đúng!");
      }
    })
    .catch((error) => {
      throw error;
    });
};

export const API_GET_JOB_EMPLOYER = <T>(employerId?: number): Promise<T> => {
  const url = `/odata/Job/get-job-employer${
    employerId ? `?employerId=${employerId}` : ""
  }`;

  return AxiosApi.get<T>(url)
    .then((response) => {
      if (response.data) {
        return response.data;
      } else {
        const error = response.error as AxiosError;
        const x = error.response?.data as errorData;
        throw new Error(x.error || "Dữ liệu đầu vào không đúng!");
      }
    })
    .catch((error) => {
      throw error;
    });
};
export const API_COUNT_JOBS = <T>(): Promise<number> => {
  return AxiosApi.get<T>(`/odata/Job/count-jobs`)
    .then((response) => {
      if (response.data) {
        return response.data as unknown as number;
      } else {
        const error = response.error as AxiosError;
        const x = error.response?.data as errorData;
        throw new Error(x.error || "Dữ liệu đầu vào không đúng!");
      }
    })
    .catch((error) => {
      throw error;
    });
};
export const API_GET_JOB_DETAIL = <T>(jobId: number): Promise<T> => {
  return AxiosApi.get<T>(`/odata/Job/${jobId}`)
    .then((response) => {
      if (response.data) {
        return response.data;
      } else {
        const error = response.error as AxiosError;
        const x = error.response?.data as errorData;
        throw new Error(x.error || "Dữ liệu đầu vào không đúng!");
      }
    })
    .catch((error) => {
      throw error;
    });
};
export const API_POST_JOB = <T>(formData: FormDataOrOther<T>): Promise<T> => {
  return AxiosApi.post<T>(`/odata/Job`, formData)
    .then((response) => {
      if (response.data) {
        return response.data;
      } else {
        const error = response.error as AxiosError;
        throw new Error(error.status?.toString() || "Có lỗi xảy ra khi đăng bài!");
      }
    })
  
};
export const API_PUT_JOB = <T>(formData: FormDataOrOther<T>): Promise<T> => {
  return AxiosApi.put<T>(`/odata/Job`, formData)
    .then((response) => {
      if (response.data) {
        return response.data;
      } else {
        const error = response.error as AxiosError;
        const x = error.response?.data as errorData;
        throw new Error(x.error || "Dữ liệu đầu vào không đúng!");
      }
    })
    .catch((error) => {
      throw error;
    });
};
export const API_DELETE_JOB = <T>(jobId: number): Promise<T> => {
  return AxiosApi.delete<T>(`/odata/Job/${jobId}`)
    .then((response) => {
      if (response.data) {
        return response.data;
      } else {
        const error = response.error as AxiosError;
        const x = error.response?.data as errorData;
        throw new Error(x.error || "Dữ liệu đầu vào không đúng!");
      }
    })
    .catch((error) => {
      throw error;
    });
};
export const API_GET_JOB_CATEGORIES = <T>(): Promise<T> => {
  return AxiosApi.get<T>(`/odata/Job/job-categories`)
    .then((response) => {
      if (response.data) {
        return response.data;
      } else {
        const error = response.error as AxiosError;
        const x = error.response?.data as errorData;
        throw new Error(x.error || "Dữ liệu đầu vào không đúng!");
      }
    })
    .catch((error) => {
      throw error;
    });
};
export const API_POST_HIRE_EMPLOYEE = <T>(
  formData: FormDataOrOther<T>
): Promise<T> => {
  return AxiosApi.post<T>(`/hire-employee`, formData)
    .then((response) => {
      if (response.data) {
        return response.data;
      } else {
        const error = response.error as AxiosError;
        const x = error.response?.data as errorData;
        throw new Error(x.error || "Dữ liệu đầu vào không đúng!");
      }
    })
    .catch((error) => {
      throw error;
    });
};
export const API_GET_HIRE_EMPLOYEE = <T>(jobId: number): Promise<T> => {
  return AxiosApi.get<T>(`/hire/${jobId}`)
    .then((response) => {
      if (response.data) {
        return response.data;
      } else {
        const error = response.error as AxiosError;
        const x = error.response?.data as errorData;
        throw new Error(x.error || "Không tìm thấy công việc!");
      }
    })
    .catch((error) => {
      throw error;
    });
};

export const API_POST_APPLY_JOB = <T>(
  formData: FormDataOrOther<T>
): Promise<T | null> => {
  return AxiosApi.post<T>(`/api/JobApply/apply-job`, formData)
    .then((response) => {
      if (response.data) {
        return response.data;
      } else {
        throw new Error("Không có dữ liệu trả về.");
      }
    })
    .catch((error) => {
      if (error && error.response) {
        const x = error.response.data as errorData;
        console.error("Dữ liệu trả về có lỗi: ", x.error || "Lỗi không xác định!");
      } else if (error.request) {
        console.error("Không nhận được dữ liệu từ máy chủ: ", error.message);
      } else {
        console.error("Gửi đi yêu cầu xảy ra lỗi:", error.message);
      }
      return null;
    });
};

export const API_GET_MY_APPLIED_JOBS = <T>(params?: { success?: string }): Promise<T> => {
  const queryString = params?.success !== undefined ? `?success=${params.success}` : "";

  return AxiosApi.get<T>(`/api/JobApply/my-applied-job${queryString}`)
    .then((response) => {
      if (response.data) {
        return response.data;
      } else {
        const error = response.error as AxiosError;
        const x = error.response?.data as errorData;
        throw new Error(x.error || "Không tìm thấy công việc đã ứng tuyển!");
      }
    })
    .catch((error) => {
      throw error;
    });
};


export const API_DELETE_APPLIED_JOB = <T>(jobApplyId: number): Promise<T | boolean> => {
  return AxiosApi.delete<T>(`/api/JobApply/unapply-job/${jobApplyId}`)
    .then((response) => {
      if (response.isSuccess) {
        return response.isSuccess;
      } else {
        const error = response.error as AxiosError;
        const x = error.response?.data as errorData;
        throw new Error(x.error || "Không thể hủy ứng tuyển!");
      }
    })
    .catch((error) => {
      throw error;
    });
};
export const API_GET_JOB_APPLY_DETAIL = <T>(jobApplyId: number): Promise<T> => {
  return AxiosApi.get<T>(`/api/JobApply/${jobApplyId}`)
    .then((response) => {
      if (response.data) {
        return response.data;
      } else {
        const error = response.error as AxiosError;
        const x = error.response?.data as errorData;
        throw new Error(x.error || "Không tìm thấy thông tin ứng tuyển!");
      }
    })
    .catch((error) => {
      throw error;
    });
};
export const API_GET_JOB_APPLY_DETAIL_BY_JOB = <T>(
  jobId: number
): Promise<T> => {
  return AxiosApi.get<T>(`/api/JobApply/job-apply-detail-by-job/${jobId}`)
    .then((response) => {
      if (response.data) {
        return response.data;
      } else {
        const error = response.error as AxiosError;
        const x = error.response?.data as errorData;
        throw new Error(x.error || "Không tìm thấy thông tin ứng tuyển!");
      }
    })
    .catch((error) => {
      throw error;
    });
};

export const API_ALL_JOB_APPLIES = <T>(): Promise<number> => {
  return AxiosApi.get<T>(`api/JobApply/all-job-applies`)
    .then((response) => {
      if (response.data) {
        return response.data as unknown as number;
      } else {
        const error = response.error as AxiosError;
        const x = error.response?.data as errorData;
        throw new Error(x.error || "Dữ liệu đầu vào không đúng!");
      }
    })
    .catch((error) => {
      throw error;
    });
};
export const API_ALL_JOB_HIRED = <T>(): Promise<number> => {
  return AxiosApi.get<T>(`hire-daily`)
    .then((response) => {
      if (response.data) {
        return response.data as unknown as number;
      } else {
        const error = response.error as AxiosError;
        const x = error.response?.data as errorData;
        throw new Error(x.error || "Dữ liệu đầu vào không đúng!");
      }
    })
    .catch((error) => {
      throw error;
    });
};