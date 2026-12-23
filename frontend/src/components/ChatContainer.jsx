import { useChatStore } from "../store/useChatStore";
import { useEffect, useRef } from "react";

import ChatHeader from "./ChatHeader";
import MessageInput from "./MessageInput";
import MessageSkeleton from "./skeletons/MessageSkeleton";
import { useAuthStore } from "../store/useAuthStore";
import { formatMessageDateLabel, formatMessageTime, getAvatarSrc } from "../lib/utils";

const ChatContainer = () => {
  const { messages, getMessages, isMessagesLoading, selectedUser } = useChatStore();
  const { authUser } = useAuthStore();
  const messageEndRef = useRef(null);

  useEffect(() => {
    getMessages(selectedUser._id);
  }, [selectedUser._id, getMessages]);

  useEffect(() => {
    if (messageEndRef.current && messages) {
      messageEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  if (isMessagesLoading) {
    return (
      <div className="flex-1 flex flex-col overflow-hidden min-w-0">
        <ChatHeader />
        <MessageSkeleton />
        <MessageInput />
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col overflow-hidden min-w-0">
      <ChatHeader />

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 && (
          <div className="h-full flex items-center justify-center text-center px-6">
            <p className="text-base-content/60">No messages yet. Say hello to start the conversation.</p>
          </div>
        )}

        {messages.map((message, index) => {
          const isMine = message.senderId === authUser._id;
          const previousMessage = messages[index - 1];
          const showDateLabel =
            !previousMessage ||
            formatMessageDateLabel(previousMessage.createdAt) !== formatMessageDateLabel(message.createdAt);

          return (
            <div key={message._id}>
              {showDateLabel && (
                <div className="flex justify-center mb-4">
                  <span className="text-xs px-3 py-1 rounded-full bg-base-200 text-base-content/70">
                    {formatMessageDateLabel(message.createdAt)}
                  </span>
                </div>
              )}

              <div className={`chat ${isMine ? "chat-end" : "chat-start"}`}>
                <div className="chat-image avatar">
                  <div className="size-10 rounded-full border">
                    <img
                      src={isMine ? getAvatarSrc(authUser.profilePic) : getAvatarSrc(selectedUser.profilePic)}
                      alt={isMine ? authUser.fullName : selectedUser.fullName}
                    />
                  </div>
                </div>
                <div className="chat-header mb-1">
                  <time className="text-xs opacity-50 ml-1">{formatMessageTime(message.createdAt)}</time>
                </div>
                <div className={`chat-bubble flex flex-col ${isMine ? "chat-bubble-primary" : ""}`}>
                  {message.image && (
                    <img
                      src={message.image}
                      alt="Attachment"
                      className="sm:max-w-[200px] rounded-md mb-2"
                    />
                  )}
                  {message.text && <p>{message.text}</p>}
                </div>
              </div>
            </div>
          );
        })}
        <div ref={messageEndRef} />
      </div>

      <MessageInput />
    </div>
  );
};
export default ChatContainer;
