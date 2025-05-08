import { Blog, BlogViewModel } from "../Types/blog";
import AxiosApi from "../Configs/axios";
import { AxiosError } from "axios";
import { errorData } from "../Types/constant";

export const API_GET_BLOGS = async (): Promise<Blog[]> => {
  return AxiosApi.get<Blog[]>("/api/Blog")
    .then((response) => {
      if (response.data) {
        return response.data;
      } else {
        const error = response.error as AxiosError;
        const x = error.response?.data as errorData;
        throw new Error(x.error || "Tải bài viết thất bại");
      }
    })
    .catch((error) => {
      throw error;
    });
};

export const API_GET_BLOG_BY_ID = async (id: number): Promise<Blog> => {
  return AxiosApi.get<Blog>(`/api/Blog/${id}`)
    .then((response) => {
      if (response.data) {
        return response.data;
      } else {
        const error = response.error as AxiosError;
        const x = error.response?.data as errorData;
        throw new Error(x.error || "Tải bài viết thất bại");
      }
    })
    .catch((error) => {
      throw error;
    });
};

export const API_CREATE_BLOG = async (blog: BlogViewModel): Promise<BlogViewModel> => {
  return AxiosApi.post<BlogViewModel>("/api/Blog", blog)
    .then((response) => {
      if (response.data) {
        return response.data;
      } else {
        const error = response.error as AxiosError;
        const x = error.response?.data as errorData;
        throw new Error(x.error || "Tạo bài viết thất bại");
      }
    })
    .catch((error) => {
      throw error;
    });
};

export const API_UPDATE_BLOG = async <T>(id: number, data: T): Promise<T | null>  => {
    try {
        const response = await  AxiosApi.put<T>(`/api/Blog/${id}`, data)
        return response.data; 
      } catch (error) {
        console.error("Update error:", error);
        return null;
      }
};

export const API_DELETE_BLOG = async (id: number): Promise<boolean> => {
  return AxiosApi.delete(`/api/Blog/${id}`)
    .then((response) => {
      if (response.isSuccess) {
        return response.isSuccess;
      } else {
        const error = response.error as AxiosError;
        const x = error.response?.data as errorData;
        throw new Error(x.error || "Xóa bài viết thất bại");
      }
    })
    .catch((error) => {
      throw error;
    });
};