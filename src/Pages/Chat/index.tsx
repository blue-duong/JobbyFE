import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import ChatList from '../../Components/Chat/ChatList';
import ChatWindow from '../../Components/Chat/ChatWindow';

const ChatPage: React.FC = () => {
  const [selectedRoomId, setSelectedRoomId] = useState<number | null>(null);
  const [selectedUserName, setSelectedUserName] = useState<string | null>(null);
  const location = useLocation();

  useEffect(() => {
    if (location.state?.roomId) {
      setSelectedRoomId(location.state.roomId);
    }
  }, [location]);

  const handleSelectChat = (roomId: number, userName: string) => {
    setSelectedRoomId(roomId);
    setSelectedUserName(userName);
  };

  return (
    <div className="pt-20 flex h-screen bg-gray-900 text-white">
      <div className="w-1/4 border-r border-gray-700">
        <ChatList onSelectChat={handleSelectChat} />
      </div>
      <div className="w-3/4">
      {selectedRoomId ? (
          <ChatWindow roomId={selectedRoomId} userName={selectedUserName || ''} />
        ) : (
          <div className="flex items-center justify-center h-full">
            <p className="text-gray-400">Select a chat to start messaging</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatPage;
