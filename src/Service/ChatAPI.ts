
import { AxiosError } from "axios";
import AxiosApi from "../Configs/axios";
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

interface ChatRoomResponse {
  RoomId: number;
}

export const API_GET_CHAT_ROOMS = async (): Promise<ChatRoom[]> => {
  const response = await AxiosApi.get<ChatRoom[]>('/api/Chat');
  if (response.isSuccess && response.data) {
    return response.data;
  } else {
    const error = response.error as AxiosError;
    throw new Error(error?.message || "Failed to fetch chat rooms");
  }
};

export const API_CREATE_CHAT_ROOM = async (toUserId: number): Promise<ChatRoomResponse> => {
  const request: StartChatRequest = { toUserId };
  const response = await AxiosApi.post<ChatRoomResponse>('/api/Chat/StartChat', request as any);
  if (response.isSuccess && response.data) {
    return response.data;
  } else {
    const error = response.error as AxiosError;
    throw new Error(error?.message || "Failed to create chat room");
  }
};

export const API_GET_CHAT_ROOM = async (roomId: number): Promise<ChatRoomDetail> => {
  const response = await AxiosApi.get<ChatRoomDetail>(`/api/Chat/ChatRoom/${roomId}`);
  if (response.isSuccess && response.data) {
    return response.data;
  } else {
    const error = response.error as AxiosError;
    throw new Error(error?.message || "Failed to fetch chat room");
  }
};