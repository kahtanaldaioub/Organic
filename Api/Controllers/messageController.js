import { Op } from "sequelize";
import { Message, User } from "../Models/index.js";
import { normalize } from "../utils/response.js";

export const sendMessage = async (req, res) => {
  try {
    console.log("req.user:", req.user);
    console.log("body:", req.body);

    const { receiverId, content } = req.body;
    const senderId = req.user.id;

    if (!receiverId || !content) {
      return res.status(400).json({ message: "Missing receiver or content" });
    }

    const newMsg = await Message.create({ senderId, receiverId, content });

    res.status(201).json(normalize(newMsg));
  } catch (err) {
    console.error("Error sending message:", err);
    res.status(500).json({ message: "Failed to send message" });
  }
};


// ✅ Get messages between two users
export const getMessages = async (req, res) => {
  try {
    const userId = req.user.id;
    const otherUserId = req.params.userId;

    if (!otherUserId || typeof otherUserId !== "string") {
      return res.status(400).json({ message: "Invalid user ID" });
    }

    const messages = await Message.findAll({
      where: {
        [Op.or]: [
          { senderId: userId, receiverId: otherUserId },
          { senderId: otherUserId, receiverId: userId },
        ],
      },
      order: [["createdAt", "ASC"]],
    });

    res.json(normalize(messages));
  } catch (err) {
    console.error("Error fetching messages:", err);
    res.status(500).json({ message: "Failed to load messages" });
  }
};

// ✅ Get all conversation partners (unique)
export const getConversations = async (req, res) => {
  try {
    const userId = req.user.id;

    const messages = await Message.findAll({
      where: { [Op.or]: [{ senderId: userId }, { receiverId: userId }] },
      include: [
        { model: User, as: "sender", attributes: ["id", "name", "email"] },
        { model: User, as: "receiver", attributes: ["id", "name", "email"] },
      ],
      order: [["createdAt", "DESC"]],
    });

    const partners = {};
    messages.forEach((msg) => {
      const plain = normalize(msg);
      const partner =
        String(plain.senderId) === String(userId) ? plain.receiver : plain.sender;
      if (partner && !partners[partner._id]) {
        partners[partner._id] = partner;
      }
    });

    res.json(Object.values(partners));
  } catch (err) {
    console.error("Error getting conversations:", err);
    res.status(500).json({ message: "Failed to get conversations" });
  }
};
