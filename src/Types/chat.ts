export interface Room {
  Id: number;
  Name: string;
  UserId1: number;
  UserId2: number;
  Messages: Message[];
  messages: Message[];
}

export interface Message {
  id: number;            // Adjust the ID field to match the response (id instead of MessageId)
  content: string;
  timestamp: string;     // Use timestamp as a string instead of Date (since it's in string format in your response)
  fromUserName: string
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
