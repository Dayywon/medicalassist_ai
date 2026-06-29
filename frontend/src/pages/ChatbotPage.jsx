import { Send } from "lucide-react";
import { useState } from "react";
import api from "../api/client.js";
import LoadingButton from "../components/LoadingButton.jsx";
import PageHeader from "../components/PageHeader.jsx";

const ChatbotPage = () => {
  const [chatId, setChatId] = useState("");
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    if (!message.trim()) return;

    const outgoing = message;
    setMessages((current) => [...current, { role: "user", content: outgoing }]);
    setMessage("");
    setLoading(true);
    setError("");

    try {
      const { data } = await api.post("/ai/chat", { message: outgoing, chatId: chatId || undefined });
      setChatId(data.chatId);
      setMessages(data.messages);
    } catch (apiError) {
      setError(apiError.response?.data?.message || "Unable to send message.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <PageHeader eyebrow="Healthcare chatbot" title="Ask a health education question" description="The chatbot keeps context in the current conversation and saves the exchange to your history." />

      <section className="medical-panel flex min-h-[70vh] flex-col overflow-hidden">
        <div className="flex-1 space-y-4 overflow-y-auto p-4 sm:p-6">
          {messages.length === 0 && (
            <div className="rounded-lg bg-slate-50 p-5 text-sm leading-6 text-slate-600">
              Start with a question like "What should I ask my doctor about high blood pressure readings?"
            </div>
          )}
          {messages.map((item, index) => (
            <div className={`flex ${item.role === "user" ? "justify-end" : "justify-start"}`} key={`${item.role}-${index}`}>
              <div className={`max-w-3xl rounded-lg px-4 py-3 text-sm leading-6 ${item.role === "user" ? "bg-clinical text-white" : "bg-slate-100 text-slate-700"}`}>
                {item.content}
              </div>
            </div>
          ))}
        </div>

        {error && <p className="mx-4 mb-3 rounded-md bg-red-50 px-3 py-2 text-sm text-red-700 sm:mx-6">{error}</p>}

        <form className="flex gap-3 border-t border-slate-200 p-4" onSubmit={submit}>
          <input className="field" onChange={(event) => setMessage(event.target.value)} placeholder="Type your healthcare question..." value={message} />
          <LoadingButton loading={loading} type="submit">
            <Send size={16} aria-hidden="true" />
            Send
          </LoadingButton>
        </form>
      </section>
    </>
  );
};

export default ChatbotPage;
