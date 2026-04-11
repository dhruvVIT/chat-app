import User from "../models/user-model.js";
import Message from "../models/message-model.js";
import { getReceiverSocketId, io } from "../lib/socket.js";



export const getUsersForSidebar = async (req, res) => {
  try {
    const loggedInUserId = req.user._id;

    const users = await User.find({
      _id: { $ne: loggedInUserId }, // exclude me
    }).select("-password");

    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
};



export const getMessages = async (req, res) => {
  try {
    const userToChatId = req.params.id;
    const myId = req.user._id;

    const messages = await Message.find({
      $or: [
        {
          senderId: myId.toString(),
          receiverId: userToChatId.toString(),
        },
        {
          senderId: userToChatId.toString(),
          receiverId: myId.toString(),
        },
      ],
    });

    res.json(messages);
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
};


export const sendMessage = async (req, res) => {
  try {
    const { text } = req.body;
    const receiverId = req.params.id;
    const senderId = req.user._id;

    
    const newMessage = new Message({
      senderId: senderId.toString(),
      receiverId: receiverId.toString(),
      text,
    });

    await newMessage.save();

    res.status(201).json(newMessage);
  } catch (error) {
    console.log("Send error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};