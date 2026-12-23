import { ArrowLeft, X } from "lucide-react";
import { useAuthStore } from "../store/useAuthStore";
import { useChatStore } from "../store/useChatStore";
import { getAvatarSrc } from "../lib/utils";

const ChatHeader = () => {
  const { selectedUser, setSelectedUser } = useChatStore();
  const { onlineUsers } = useAuthStore();

  return (
    <div className="p-2.5 border-b border-base-300">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3 min-w-0">
          <button
            className="btn btn-ghost btn-sm btn-circle md:hidden"
            onClick={() => setSelectedUser(null)}
            aria-label="Back to contacts"
          >
            <ArrowLeft className="size-5" />
          </button>

          <div className="avatar">
            <div className="size-10 rounded-full relative">
              <img src={getAvatarSrc(selectedUser.profilePic)} alt={selectedUser.fullName} />
            </div>
          </div>

          <div className="min-w-0">
            <h3 className="font-medium truncate">{selectedUser.fullName}</h3>
            <p className="text-sm text-base-content/70">
              {onlineUsers.includes(selectedUser._id) ? "Online" : "Offline"}
            </p>
          </div>
        </div>

        <button
          className="btn btn-ghost btn-sm btn-circle hidden md:inline-flex"
          onClick={() => setSelectedUser(null)}
          aria-label="Close conversation"
        >
          <X />
        </button>
      </div>
    </div>
  );
};
export default ChatHeader;
