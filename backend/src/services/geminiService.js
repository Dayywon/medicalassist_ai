import { GoogleGenerativeAI } from "@google/generative-ai";

const safetyNotice =
  "MedAssist AI provides educational health information only. It is not a diagnosis. For emergencies, call local emergency services immediately. Consult a licensed clinician for medical decisions.";

const getModel = () => {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("GEMINI_API_KEY is missing. Add it to backend/.env.");
  }

  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
  return genAI.getGenerativeModel({
    model: process.env.GEMINI_MODEL || "gemini-2.5-flash"
  });
};

const generate = async (prompt) => {
  const model = getModel();
  const result = await model.generateContent(prompt);
  return result.response.text();
};

export const checkSymptoms = async ({ symptoms, age, gender, duration, medicalHistory }) => {
  const prompt = `
You are a careful healthcare triage assistant.
Return structured, plain-language guidance for a patient.
Never claim to diagnose. Always recommend professional care when symptoms are concerning.

Patient details:
- Age: ${age || "not provided"}
- Gender: ${gender || "not provided"}
- Duration: ${duration || "not provided"}
- Medical history: ${medicalHistory || "not provided"}
- Symptoms: ${symptoms}

Include:
1. Possible non-diagnostic explanations
2. Red flags requiring urgent care
3. Practical next steps
4. Questions a clinician may ask
5. Safety disclaimer: ${safetyNotice}
`;

  return generate(prompt);
};

export const askHealthcareQuestion = async ({ question, history = [] }) => {
  const conversation = history
    .slice(-8)
    .map((message) => `${message.role}: ${message.content}`)
    .join("\n");

  const prompt = `
You are MedAssist AI, a healthcare education chatbot.
Use friendly, concise language. Do not diagnose, prescribe, or replace clinicians.

Recent conversation:
${conversation || "No previous messages."}

User question:
${question}

End with this safety note when appropriate: ${safetyNotice}
`;

  return generate(prompt);
};

export const summarizeReportMetadata = async ({ originalName, notes }) => {
  const prompt = `
A patient uploaded a medical report named "${originalName}".
The report file itself is stored securely and may need clinician review.
Patient notes: ${notes || "none"}

Create a short upload summary and suggest what information the patient should ask their clinician to explain.
Include that this is not an interpretation of the file contents unless the text is provided.
`;

  return generate(prompt);
};
