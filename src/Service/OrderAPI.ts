import { AxiosError } from "axios";
import AxiosApi from "../Configs/axios";
import { errorData } from "../Types/constant";

export const API_GET_ORDERS = <T>(): Promise<T> => {
  return AxiosApi.get<T>(`/api/Order`)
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
export const API_GET_ALL_ORDERS = <T>(): Promise<T> => {
  return AxiosApi.get<T>(`api/Order/all-orders`)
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

