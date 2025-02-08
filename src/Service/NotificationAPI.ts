import { AxiosError } from "axios";
import AxiosApi from "../Configs/axios";

export const API_GET_NOTIFICATIONS = <T>(userId: number): Promise<T> => {
  const url = `/api/Notification/${userId}`;

  return AxiosApi.get<T>(url)
    .then((response) => {
      if (response.data) {
        return response.data;
      } else {
          const error = response.error as AxiosError;
          throw new Error(error?.message || "Lỗi khi lấy thông báo!");
      }
    })
    .catch((error) => {
      throw error;
    });
};

export const API_MARK_AS_READ = (notificationId: number): Promise<void> => {
  const url = `/api/Notification/mark-as-read/${notificationId}`;

  return AxiosApi.post<void>(url,void 0)
    .then(() => {
    })
    .catch((error) => {
      const axiosError = error as AxiosError;
      throw new Error(
        axiosError.message || "Lỗi khi đánh dấu thông báo đã đọc!"
      );
    });
};