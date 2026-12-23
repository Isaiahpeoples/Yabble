import { create } from "zustand";
import toast from "react-hot-toast";
import { axiosInstance } from "../lib/axios";
import { useAuthStore } from "./useAuthStore";
import { getErrorMessage } from "../lib/utils";

const previewFromMessage = (message) => ({
  text: message.text || "",
  image: message.image || "",
  createdAt: message.createdAt,
  senderId: message.senderId,
});

export const useChatStore = create((set, get) => ({
  messages: [],
  users: [],
  selectedUser: null,
  isUsersLoading: false,
  isMessagesLoading: false,
  isSendingMessage: false,

  getUsers: async () => {
    set({ isUsersLoading: true });
    try {
      const res = await axiosInstance.get("/messages/users");
      set({ users: res.data });
    } catch (error) {
      toast.error(getErrorMessage(error, "Could not load contacts"));
    } finally {
      set({ isUsersLoading: false });
    }
  },

  getMessages: async (userId) => {
    set({ isMessagesLoading: true });
    try {
      const res = await axiosInstance.get(`/messages/${userId}`);
      set({
        messages: res.data,
        users: get().users.map((user) =>
          user._id === userId ? { ...user, unreadCount: 0 } : user
        ),
      });
    } catch (error) {
      toast.error(getErrorMessage(error, "Could not load messages"));
    } finally {
      set({ isMessagesLoading: false });
    }
  },

  sendMessage: async (messageData) => {
    const { selectedUser, messages, users } = get();
    set({ isSendingMessage: true });
    try {
      const res = await axiosInstance.post(`/messages/send/${selectedUser._id}`, messageData);
      const nextUsers = users
        .map((user) =>
          user._id === selectedUser._id
            ? { ...user, lastMessage: previewFromMessage(res.data), unreadCount: 0 }
            : user
        )
        .sort((a, b) => {
          const aTime = a.lastMessage?.createdAt ? new Date(a.lastMessage.createdAt).getTime() : 0;
          const bTime = b.lastMessage?.createdAt ? new Date(b.lastMessage.createdAt).getTime() : 0;
          return bTime - aTime;
        });

      set({ messages: [...messages, res.data], users: nextUsers });
      return true;
    } catch (error) {
      toast.error(getErrorMessage(error, "Could not send message"));
      return false;
    } finally {
      set({ isSendingMessage: false });
    }
  },

  subscribeToMessages: () => {
    const socket = useAuthStore.getState().socket;
    if (!socket) return;

    socket.off("newMessage");
    socket.on("newMessage", (newMessage) => {
      const { selectedUser, messages, users } = get();
      const senderId = newMessage.senderId;
      const isOpenChat = selectedUser && senderId === selectedUser._id;

      const nextUsers = users
        .map((user) => {
          if (user._id !== senderId) return user;
          return {
            ...user,
            lastMessage: previewFromMessage(newMessage),
            unreadCount: isOpenChat ? 0 : (user.unreadCount || 0) + 1,
          };
        })
        .sort((a, b) => {
          const aTime = a.lastMessage?.createdAt ? new Date(a.lastMessage.createdAt).getTime() : 0;
          const bTime = b.lastMessage?.createdAt ? new Date(b.lastMessage.createdAt).getTime() : 0;
          return bTime - aTime;
        });

      set({
        users: nextUsers,
        messages: isOpenChat ? [...messages, newMessage] : messages,
      });

      if (isOpenChat) {
        axiosInstance.get(`/messages/${selectedUser._id}`).catch(() => {});
      }
    });
  },

  unsubscribeFromMessages: () => {
    const socket = useAuthStore.getState().socket;
    socket?.off("newMessage");
  },

  setSelectedUser: (selectedUser) => set({ selectedUser }),
}));
