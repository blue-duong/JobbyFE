import React, { useEffect, useState, useRef } from "react";
import { HubConnectionBuilder, HubConnectionState } from "@microsoft/signalr";
import { Room, Message } from "../../Types/chat";
import { API_GET_CHAT_ROOM } from "../../Service/ChatAPI";
import dayjs from "dayjs";
import { API_BASE_URL } from "../../Types/constant";
const ChatWindow: React.FC<{ roomId: number, userName: string }> = ({ roomId, userName }) => {
  const [room, setRoom] = useState<Room>();
  const [messages, setMessages] = useState<Message[]>([]);
  const [message, setMessage] = useState<string>("");
  const [connection, setConnection] = useState<any>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const user = JSON.parse(localStorage.getItem("User") || "{}");
console.log("messages",messages);
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const response = (await API_GET_CHAT_ROOM(roomId)) as unknown as Room;
        if (response) {
          setRoom(response);
          setMessages(response.messages);
          console.log("Room data:", response);
        }
      } catch (error) {
        console.error("Error fetching messages:", error);
      }
    };

    const setupSignalR = async () => {
      try {
        const newConnection = new HubConnectionBuilder()
          .withUrl(`${API_BASE_URL}/chatHub`, {
            accessTokenFactory: () => localStorage.getItem("Token") || "",
          })
          .withAutomaticReconnect([0, 2000, 5000, 10000]) // Customize reconnection attempts
          .build();
    
        newConnection.onclose((error) => {
          console.error("SignalR connection closed: ", error);
        });
    
        // Optionally listen for reconnecting and reconnected events
        newConnection.onreconnecting((error) => {
          console.warn("SignalR reconnecting: ", error);
        });
    
        newConnection.onreconnected(() => {
          console.log("SignalR reconnected");
        });
    
        await newConnection.start();
        console.log("Connected to SignalR Hub");
    
        // Join the room after connection is established
        await newConnection.invoke("JoinRoom", roomId, userName)
    
        newConnection.on("ReceiveMessage", (message) => {
          setMessages((prev) => [...prev, message]);
        });
    
        setConnection(newConnection);
      } catch (err) {
        console.error("SignalR Connection failed: ", err);
      }
    };

    fetchMessages();
    setupSignalR();

    return () => {
      if (connection?.state === HubConnectionState.Connected) {
        connection.stop();
      }
    };
  }, [roomId]);

  const handleSendMessage = async () => {
    if (!message.trim() || connection?.state !== HubConnectionState.Connected) {
      console.log("Connection state:", connection?.state);
      return;
    }

    try {
      console.log("Sending message:", message, "to room:", roomId);
      await connection.invoke("SendMessageToRoom", roomId, message.trim());
      setMessage("");
    } catch (error) {
      console.error("Failed to send message:", error);
    }
  };

  return (
    <div className="flex flex-col w-full h-full bg-white rounded-lg shadow-lg">
    <div className="flex items-center p-4 border-b">
      <h2 className="text-xl font-semibold text-black">{userName || "Chat Room"}</h2>
    </div>

    <div className="flex-1 p-4 overflow-y-auto">
      {messages.map((msg, index) => (
        <div
          key={index}
          className={`mb-4 ${msg.fromUserName === user.UserName ? "text-right" : "text-left"}`} // Adjusted for fromUserName
        >
          <div
            className={`inline-block p-3 rounded-lg ${
              msg.fromUserName === user.UserName
                ? "bg-blue-500 text-white"
                : "bg-gray-200 text-black"
            }`}
          >
            <p className="break-words">{msg.content}</p>
            <span className="text-xs opacity-75">
              {dayjs(msg.timestamp).format("HH:mm")}  {/* Adjusted to use timestamp as string */}
            </span>
          </div>
        </div>
      ))}
      <div ref={messagesEndRef} />
    </div>

    <div className="p-4 border-t">
      <div className="flex gap-2">
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              handleSendMessage();
            }
          }}
          placeholder="Nhập tin nhắn..."
          className="flex-1 p-2 border rounded-lg focus:outline-none focus:border-blue-500 text-black"
        />
        <button
          onClick={handleSendMessage}
          disabled={!message.trim() || connection?.state !== HubConnectionState.Connected}
          className="px-4 py-2 bg-blue-500 rounded-lg hover:bg-blue-600 disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          Gửi
        </button>
      </div>
    </div>
  </div>
  );
};

export default ChatWindow;
