import React, { useEffect, useState, ChangeEvent } from "react";
import { HubConnectionBuilder, HubConnectionState } from "@microsoft/signalr";
import { Room, Message } from "../../Types/chat";
import { API_GET_CHAT_ROOM, API_SEND_MESSAGE } from "../../Service/ChatAPI";
import { ProfileUser } from "../../Types/user";
import dayjs from "dayjs";

const ChatWindow: React.FC<{ roomId: number }> = ({ roomId }) => {
  const [room, setRoom] = useState<Room>();
  const [messages, setMessages] = useState<Message[]>([]);
  const [message, setMessage] = useState<string>("");
  const [connection, setConnection] = useState<any>(null);

  const user = JSON.parse(localStorage.getItem("User") || "{}") as ProfileUser;

  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const response = await API_GET_CHAT_ROOM(roomId);
        if (response) {
          setRoom(response);
          setMessages(response.Messages);
        }
      } catch (error) {
        console.error("Error fetching messages:", error);
      }
    };

    const newConnection = new HubConnectionBuilder()
      .withUrl("https://localhost:7265/chatHub", {
        accessTokenFactory: () => localStorage.getItem("Token") || "",
      })
      .build();

    newConnection
      .start()
      .then(() => {
        console.log("Connected to SignalR Hub");
        newConnection.invoke("JoinRoom", roomId);
        
        newConnection.on("ReceiveMessage", (message: Message) => {
          setMessages((prev) => [...prev, message]);
        });
      })
      .catch((err) => console.error("Connection failed: ", err));

    setConnection(newConnection);
    fetchMessages();

    return () => {
      if (newConnection) {
        newConnection.stop();
      }
    };
  }, [roomId]);

  const handleSendMessage = async () => {
    if (message.trim() && connection?.state === HubConnectionState.Connected) {
      try {
        await API_SEND_MESSAGE(roomId, message);
        setMessage("");
      } catch (error) {
        console.error("Failed to send message:", error);
      }
    }
  };

  return (
    <div className="flex flex-col w-full h-full bg-white rounded-lg shadow-lg">
      <div className="flex items-center p-4 border-b">
        <h2 className="text-xl font-semibold">{room?.Name}</h2>
      </div>

      <div className="flex-1 p-4 overflow-y-auto">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`mb-4 ${
              msg.FromUserId === user.UserId ? "text-right" : "text-left"
            }`}
          >
            <div
              className={`inline-block p-3 rounded-lg ${
                msg.FromUserId === user.UserId
                  ? "bg-blue-500 text-white"
                  : "bg-gray-200"
              }`}
            >
              <p>{msg.Content}</p>
              <span className="text-xs opacity-75">
                {dayjs(msg.CreatedDate).format("HH:mm")}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="p-4 border-t">
        <div className="flex gap-2">
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
            placeholder="Type a message..."
            className="flex-1 p-2 border rounded-lg"
          />
          <button
            onClick={handleSendMessage}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatWindow;
