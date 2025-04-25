import { AxiosError } from "axios";
import axios from "axios";
import { errorData } from "../Types/constant";

export interface IDCardResponse {
  status: string;
  information_extraction: {
    DocumentType: string;
    Nationality: string;
    ShortPersonalIdentificationNumber: string;
    ChecksumShortPersonalIdentificationNumber: string;
    FullPersonalIdentificationNumber: string;
    ChecksumLine1: string;
    DateOfBirth: string;
    ChecksumDateOfBirth: string;
    Gender: string;
    ExpirationDate: string;
    Nationality2: string;
    ChecksumLine2: string;
    Surname: string;
    Name: string;
    ProvinceCityCode: string;
    PlaceOfBirth: string;
    GenderCode: string;
    YearRange: string;
    CenturyOfBirth: string;
    YearOfBirth: string;
    RandomNumber: string;
    YearOld: number;
  };
  idcard_validation: boolean;
  face_img_base64: string;
}

export const API_VERIFY_ID_CARD = async (frontImage: File, backImage: File): Promise<IDCardResponse> => {
  const formData = new FormData();
  formData.append('front_image', frontImage, frontImage.name);
  formData.append('back_image', backImage, backImage.name);

  try {
    console.log('Đang gửi ảnh:', {
      frontImage: frontImage.name,
      backImage: backImage.name,
      frontSize: frontImage.size,
      backSize: backImage.size
    });

    const response = await axios({
      method: 'post',
      url: 'http://130.131.56.10:8000/process-id-card',
      data: formData,
      headers: {
        'Content-Type': 'multipart/form-data'
      },
      responseType: 'json'
    });

    console.log('Response từ API:', response);

    // Kiểm tra response
    if (!response || !response.data) {
      console.error('Không nhận được dữ liệu từ API');
      throw new Error("Không nhận được dữ liệu từ API");
    }

    // Kiểm tra cấu trúc response
    const responseData = response.data;
    if (!responseData.status) {
      console.error('Response không hợp lệ:', responseData);
      throw new Error("Response không hợp lệ từ API");
    }

    // Nếu status không phải success
    if (responseData.status !== "success") {
      console.error('Xác thực thất bại:', responseData);
      throw new Error(`Xác thực thất bại: ${responseData.status}`);
    }

    return responseData;
  } catch (error) {
    console.error('Lỗi xác thực CCCD:', error);
    if (error instanceof AxiosError) {
      console.error('Chi tiết lỗi Axios:', {
        status: error.response?.status,
        data: error.response?.data,
        headers: error.response?.headers
      });
      
      // Lấy thông báo lỗi chi tiết
      const errorData = error.response?.data;
      if (errorData && typeof errorData === 'object') {
        const errorMessage = errorData.error || errorData.message || errorData.status;
        throw new Error(errorMessage || "Xác thực CCCD thất bại");
      }
      
      throw new Error("Xác thực CCCD thất bại");
    }
    throw error;
  }
}; 