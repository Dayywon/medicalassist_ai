import Chat from "../models/Chat.js";
import { askHealthcareQuestion, checkSymptoms } from "../services/geminiService.js";

export const symptomChecker = async (req, res, next) => {
  try {
    const { symptoms, age, gender, duration, medicalHistory } = req.body;

    if (!symptoms) {
      res.status(400);
      throw new Error("Symptoms are required.");
    }

    const answer = await checkSymptoms({ symptoms, age, gender, duration, medicalHistory });

    await Chat.create({
      user: req.user._id,
      title: `Symptom check: ${symptoms.slice(0, 45)}`,
      type: "symptom-checker",
      messages: [
        { role: "user", content: symptoms },
        { role: "assistant", content: answer }
      ]
    });

    res.json({ answer });
  } catch (error) {
    next(error);
  }
};

export const healthcareChat = async (req, res, next) => {
  try {
    const { message, chatId } = req.body;

    if (!message) {
      res.status(400);
      throw new Error("Message is required.");
    }

    let chat = chatId
      ? await Chat.findOne({ _id: chatId, user: req.user._id })
      : await Chat.create({ user: req.user._id, title: message.slice(0, 50), type: "chatbot" });

    if (!chat) {
      res.status(404);
      throw new Error("Chat not found.");
    }

    const answer = await askHealthcareQuestion({ question: message, history: chat.messages });

    chat.messages.push({ role: "user", content: message });
    chat.messages.push({ role: "assistant", content: answer });
    await chat.save();

    res.json({ chatId: chat._id, answer, messages: chat.messages });
  } catch (error) {
    next(error);
  }
};
