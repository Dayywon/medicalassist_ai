import Chat from "../models/Chat.js";

export const listChats = async (req, res, next) => {
  try {
    const chats = await Chat.find({ user: req.user._id })
      .sort({ updatedAt: -1 })
      .select("title type updatedAt createdAt messages");

    res.json({ chats });
  } catch (error) {
    next(error);
  }
};

export const getChat = async (req, res, next) => {
  try {
    const chat = await Chat.findOne({ _id: req.params.id, user: req.user._id });

    if (!chat) {
      res.status(404);
      throw new Error("Chat not found.");
    }

    res.json({ chat });
  } catch (error) {
    next(error);
  }
};

export const deleteChat = async (req, res, next) => {
  try {
    const chat = await Chat.findOneAndDelete({ _id: req.params.id, user: req.user._id });

    if (!chat) {
      res.status(404);
      throw new Error("Chat not found.");
    }

    res.json({ message: "Chat deleted." });
  } catch (error) {
    next(error);
  }
};
