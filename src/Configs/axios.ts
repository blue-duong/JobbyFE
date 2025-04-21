import axios, { AxiosError } from "axios";
import { API_BASE_URL } from "../Types/constant";

interface AxiosApiResponse<T> {
  isSuccess: boolean;
  data: T | null;
  error: object | null;
}

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
    Authorization: "Bearer " + localStorage.getItem("Token"),
  },
});

const AxiosApi = {
  get: async <T>(url: string, params?: T): Promise<AxiosApiResponse<T>> => {
    try {
      const response = await api.get<T>(url, { params });
      if (response.status === 200) {
        return { isSuccess: true, data: response.data, error: null };
      } else {
        return { isSuccess: false, data: null, error: null };
      }
    } catch (error) {
      return {
        isSuccess: false,
        data: null,
        error: error as AxiosError,
      };
    }
  },

  post: async <T>(url: string, data: T): Promise<AxiosApiResponse<T>> => {
    try {
      const response = await api.post<T>(url, data);
      if (response.status === 201 || response.status === 200) {
        return { isSuccess: true, data: response.data, error: null };
      } else {
        return { isSuccess: false, data: null, error: null };
      }
    } catch (error) {
      return {
        isSuccess: false,
        data: (error as AxiosError).response?.data as T,
        error: error as AxiosError,
      };
    }
  },

  put: async <T>(url: string, data: T): Promise<AxiosApiResponse<T>> => {
    try {
      const response = await api.put<T>(url, data);
      if (response.status === 200 || response.status === 204 ) {
        return { isSuccess: true, data: response.data, error: null };
      } else {
        return { isSuccess: false, data: null, error: null };
      }
    } catch (error) {
      return {
        isSuccess: false,
        data: null,
        error: error as AxiosError,
      };
    }
  },

  patch: async <T>(url: string, data: T): Promise<AxiosApiResponse<T>> => {
    try {
      const response = await api.patch<T>(url, data);
      if (response.status === 200) {
        return { isSuccess: true, data: response.data, error: null };
      } else {
        return { isSuccess: false, data: null, error: null };
      }
    } catch (error) {
      return {
        isSuccess: false,
        data: null,
        error: error as AxiosError,
      };
    }
  },

  delete: async <T>(url: string): Promise<AxiosApiResponse<T>> => {
    try {
      const response = await api.delete<T>(url);
      if (response.status === 200) {
        return { isSuccess: true, data: response.data, error: null };
      } else {
        return { isSuccess: false, data: null, error: null };
      }
    } catch (error) {
      return {
        isSuccess: false,
        data: null,
        error: error as AxiosError,
      };
    }
  },
};

export default AxiosApi;
