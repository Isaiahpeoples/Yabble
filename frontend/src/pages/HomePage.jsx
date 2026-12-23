import { useEffect } from "react";
import { useChatStore } from "../store/useChatStore";
import { useAuthStore } from "../store/useAuthStore";

import Sidebar from "../components/Sidebar";
import NoChatSelected from "../components/NoChatSelected";
import ChatContainer from "../components/ChatContainer";

const HomePage = () => {
  const { selectedUser, subscribeToMessages, unsubscribeFromMessages } = useChatStore();
  const { socket } = useAuthStore();

  useEffect(() => {
    if (!socket) return;
    subscribeToMessages();
    return () => unsubscribeFromMessages();
  }, [socket, subscribeToMessages, unsubscribeFromMessages]);

  return (
    <div className="h-screen bg-base-200">
      <div className="flex items-center justify-center pt-16 md:pt-20 px-0 md:px-4">
        <div className="bg-base-100 md:rounded-lg shadow-xl w-full max-w-6xl h-[calc(100vh-4rem)] md:h-[calc(100vh-8rem)]">
          <div className="flex h-full md:rounded-lg overflow-hidden">
            <Sidebar />

            <div className={`${selectedUser ? "flex" : "hidden md:flex"} flex-1 min-w-0`}>
              {!selectedUser ? <NoChatSelected /> : <ChatContainer />}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default HomePage;
