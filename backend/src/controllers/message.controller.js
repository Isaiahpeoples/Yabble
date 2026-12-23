import User from "../models/user.model.js";
import Message from "../models/message.model.js";

import cloudinary from "../lib/cloudinary.js";
import { getReceiverSocketId, io } from "../lib/socket.js";

const toId = (value) => value.toString();

export const getUsersForSidebar = async (req, res) => {
  try {
    const loggedInUserId = req.user._id;
    const users = await User.find({ _id: { $ne: loggedInUserId } }).select("-password");
    const userIds = users.map((user) => user._id);

    const messages = await Message.find({
      $or: [
        { senderId: loggedInUserId, receiverId: { $in: userIds } },
        { senderId: { $in: userIds }, receiverId: loggedInUserId },
      ],
    }).sort({ createdAt: -1 });

    const lastMessageByUser = {};
    const unreadCountByUser = {};

    for (const message of messages) {
      const otherUserId =
        toId(message.senderId) === toId(loggedInUserId) ? toId(message.receiverId) : toId(message.senderId);

      if (!lastMessageByUser[otherUserId]) {
        lastMessageByUser[otherUserId] = {
          text: message.text || "",
          image: message.image || "",
          createdAt: message.createdAt,
          senderId: message.senderId,
        };
      }

      if (toId(message.receiverId) === toId(loggedInUserId) && message.seen !== true) {
        unreadCountByUser[otherUserId] = (unreadCountByUser[otherUserId] || 0) + 1;
      }
    }

    const sidebarUsers = users
      .map((user) => ({
        _id: user._id,
        fullName: user.fullName,
        profilePic: user.profilePic,
        lastMessage: lastMessageByUser[toId(user._id)] || null,
        unreadCount: unreadCountByUser[toId(user._id)] || 0,
      }))
      .sort((a, b) => {
        const aTime = a.lastMessage?.createdAt ? new Date(a.lastMessage.createdAt).getTime() : 0;
        const bTime = b.lastMessage?.createdAt ? new Date(b.lastMessage.createdAt).getTime() : 0;
        return bTime - aTime;
      });

    res.status(200).json(sidebarUsers);
  } catch (error) {
    console.error("Error in getUsersForSidebar: ", error.message);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const getMessages = async (req, res) => {
  try {
    const { id: userToChatId } = req.params;
    const myId = req.user._id;

    await Message.updateMany(
      { senderId: userToChatId, receiverId: myId, seen: { $ne: true } },
      { $set: { seen: true } }
    );

    const messages = await Message.find({
      $or: [
        { senderId: myId, receiverId: userToChatId },
        { senderId: userToChatId, receiverId: myId },
      ],
    }).sort({ createdAt: 1 });

    res.status(200).json(messages);
  } catch (error) {
    console.log("Error in getMessages controller: ", error.message);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const sendMessage = async (req, res) => {
  try {
    const { text, image } = req.body;
    const { id: receiverId } = req.params;
    const senderId = req.user._id;
    const trimmedText = typeof text === "string" ? text.trim() : "";

    if (!trimmedText && !image) {
      return res.status(400).json({ message: "Message text or image is required" });
    }

    const receiver = await User.findById(receiverId);
    if (!receiver) {
      return res.status(404).json({ message: "User not found" });
    }

    let imageUrl;
    if (image) {
      const uploadResponse = await cloudinary.uploader.upload(image);
      imageUrl = uploadResponse.secure_url;
    }

    const newMessage = new Message({
      senderId,
      receiverId,
      text: trimmedText,
      image: imageUrl,
      seen: false,
    });

    await newMessage.save();

    const receiverSocketId = getReceiverSocketId(receiverId);
    if (receiverSocketId) {
      io.to(receiverSocketId).emit("newMessage", newMessage);
    }

    res.status(201).json(newMessage);
  } catch (error) {
    console.log("Error in sendMessage controller: ", error.message);
    res.status(500).json({ message: "Internal server error" });
  }
};
