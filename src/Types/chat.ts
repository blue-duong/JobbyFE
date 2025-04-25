export interface Room {
  Id: number;
  Name: string;
  UserId1: number;
  UserId2: number;
  Messages: Message[];
  messages: Message[];
}

export interface Message {
  MessageId: number;
  RoomId: number;
  FromUserId: number;
  Content: string;
  CreatedDate: Date;
  Type: string;
}

export interface Room {
  RoomId: number;
  Name: string;
  CreatedDate: Date;
  Messages: Message[];
  Users: ChatUser[];
}

export interface ChatUser {
  UserId: number;
  FullName: string;
  Avatar?: string;
}
