import { useEffect, useMemo, useState } from "react";
import { useChatStore } from "../store/useChatStore";
import { useAuthStore } from "../store/useAuthStore";
import SidebarSkeleton from "./skeletons/SidebarSkeleton";
import { Search, Users } from "lucide-react";
import { formatConversationTime, getAvatarSrc } from "../lib/utils";

const Sidebar = () => {
  const { getUsers, users, selectedUser, setSelectedUser, isUsersLoading } = useChatStore();
  const { onlineUsers, authUser } = useAuthStore();
  const [showOnlineOnly, setShowOnlineOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    getUsers();
  }, [getUsers]);

  const onlineCount = Math.max(
    onlineUsers.filter((id) => id !== authUser?._id).length,
    0
  );

  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const matchesOnline = showOnlineOnly ? onlineUsers.includes(user._id) : true;
      const matchesSearch = user.fullName.toLowerCase().includes(searchQuery.trim().toLowerCase());
      return matchesOnline && matchesSearch;
    });
  }, [users, showOnlineOnly, onlineUsers, searchQuery]);

  if (isUsersLoading) return <SidebarSkeleton hiddenOnMobile={Boolean(selectedUser)} />;

  return (
    <aside
      className={`h-full w-full md:w-80 border-r border-base-300 flex-col transition-all duration-200 ${
        selectedUser ? "hidden md:flex" : "flex"
      }`}
    >
      <div className="border-b border-base-300 w-full p-4 space-y-3">
        <div className="flex items-center gap-2">
          <Users className="size-6" />
          <span className="font-medium">Contacts</span>
        </div>

        <label className="input input-bordered input-sm flex items-center gap-2">
          <Search className="size-4 opacity-60" />
          <input
            type="search"
            className="grow"
            placeholder="Search contacts"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="Search contacts"
          />
        </label>

        <div className="flex items-center justify-between gap-2">
          <label className="cursor-pointer flex items-center gap-2">
            <input
              type="checkbox"
              checked={showOnlineOnly}
              onChange={(e) => setShowOnlineOnly(e.target.checked)}
              className="checkbox checkbox-sm"
            />
            <span className="text-sm">Show online only</span>
          </label>
          <span className="text-xs text-base-content/60">
            {onlineCount} online
          </span>
        </div>
      </div>

      <div className="overflow-y-auto w-full py-2">
        {filteredUsers.map((user) => {
          const lastMessagePreview = user.lastMessage?.text
            ? user.lastMessage.text
            : user.lastMessage?.image
              ? "Photo"
              : "No messages yet";

          return (
            <button
              key={user._id}
              onClick={() => setSelectedUser(user)}
              className={`
                w-full px-4 py-3 flex items-center gap-3
                hover:bg-base-300 transition-colors
                ${selectedUser?._id === user._id ? "bg-base-300" : ""}
              `}
            >
              <div className="relative shrink-0">
                <img
                  src={getAvatarSrc(user.profilePic)}
                  alt={user.fullName}
                  className="size-12 object-cover rounded-full"
                />
                {onlineUsers.includes(user._id) && (
                  <span className="absolute bottom-0 right-0 size-3 bg-green-500 rounded-full ring-2 ring-base-100" />
                )}
              </div>

              <div className="text-left min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <div className="font-medium truncate">{user.fullName}</div>
                  <span className="text-[11px] text-base-content/50 shrink-0">
                    {formatConversationTime(user.lastMessage?.createdAt)}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <div className="text-sm text-base-content/60 truncate">{lastMessagePreview}</div>
                  {user.unreadCount > 0 && (
                    <span className="badge badge-primary badge-sm">{user.unreadCount}</span>
                  )}
                </div>
              </div>
            </button>
          );
        })}

        {filteredUsers.length === 0 && (
          <div className="text-center text-base-content/60 py-4 px-4">
            {searchQuery ? "No contacts match that search" : showOnlineOnly ? "No online users" : "No contacts yet"}
          </div>
        )}
      </div>
    </aside>
  );
};
export default Sidebar;
