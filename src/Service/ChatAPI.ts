
import { AxiosError } from "axios";
import AxiosApi from "../Configs/axios";
import { errorData, FormDataOrOther } from "../Types/constant";

interface ChatRoom {
  roomId: number;
  lastMessage: string;
  lastMessageTimestamp: string;
  withUser: string;
  toUser: number;
}

interface ChatMessage {
  id: number;
  content: string;
  timestamp: string;
  fromUserName: string;
}

interface ChatRoomDetail {
  id: number;
  name: string;
  userId1: number;
  userId2: number;
  messages: ChatMessage[];
}

interface StartChatRequest {
  toUserId: number;
}

export interface ChatRoomResponse {
  roomId: number;
}
interface SendMessageRequest {
  RoomId: number;
  Content: string;
}

interface MessageResponse {
  id: number;
  content: string;
  timestamp: string;
  fromUserName: string;
}

export const API_GET_CHAT_ROOMS = (): Promise<ChatRoom[]> => {
  return AxiosApi.get<ChatRoom[]>('/api/Chat')
    .then((response) => {
      if (response.data) {
        return response.data;
      } else {
        const error = response.error as AxiosError;
        const x = error.response?.data as errorData;
        throw new Error(x.error || "Không thể tải danh sách chat!");
      }
    })
    .catch((error) => {
      throw error;
    });
};

export const API_CREATE_CHAT_ROOM = <T>(formData: FormDataOrOther<T>): Promise<T> => {
  return AxiosApi.post<T>(`/api/Chat/StartChat`, formData)
    .then((response) => {
      if (response.data) {
        return response.data;
      } else {
        const error = response.error as AxiosError;
        const x = error.response?.data as errorData;
        throw new Error(x.error || "Input not correct!");
      }
    })
    .catch((error) => {
      throw error;
    });
};

export const API_GET_CHAT_ROOM = (roomId: number): Promise<ChatRoomDetail> => {
  return AxiosApi.get<ChatRoomDetail>(`/api/Chat/ChatRoom/${roomId}`)
    .then((response) => {
      if (response.data) {
        return response.data;
      } else {
        const error = response.error as AxiosError;
        const x = error.response?.data as errorData;
        throw new Error(x.error || "Không thể tải thông tin phòng chat!");
      }
    })
    .catch((error) => {
      throw error;
    });
};

export const API_SEND_MESSAGE = (roomId: number, content: string): Promise<MessageResponse> => {
  const request: SendMessageRequest = { RoomId: roomId, Content: content };
  return AxiosApi.post<MessageResponse>('/api/Chat/SendMessage', request as any)
    .then((response) => {
      if (response.data) {
        return response.data;
      } else {
        const error = response.error as AxiosError;
        const x = error.response?.data as errorData;
        throw new Error(x.error || "Không thể gửi tin nhắn!");
      }
    })
    .catch((error) => {
      throw error;
    });
};