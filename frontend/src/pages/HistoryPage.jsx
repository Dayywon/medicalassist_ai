import { Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import api from "../api/client.js";
import PageHeader from "../components/PageHeader.jsx";
import { formatDate } from "../utils/formatDate.js";

const HistoryPage = () => {
  const [chats, setChats] = useState([]);
  const [error, setError] = useState("");

  const loadChats = async () => {
    const { data } = await api.get("/chats");
    setChats(data.chats);
  };

  useEffect(() => {
    loadChats().catch(() => setError("Unable to load chat history."));
  }, []);

  const removeChat = async (id) => {
    await api.delete(`/chats/${id}`);
    setChats((current) => current.filter((chat) => chat._id !== id));
  };

  return (
    <>
      <PageHeader eyebrow="Chat history" title="Review previous AI conversations" description="Every chatbot exchange and symptom check is stored under your authenticated account." />
      {error && <p className="mb-4 rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}

      <section className="space-y-4">
        {chats.map((chat) => (
          <article className="medical-panel p-5" key={chat._id}>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <span className="rounded-md bg-slate-100 px-2 py-1 text-xs font-semibold text-slate-600">{chat.type}</span>
                <h2 className="mt-3 text-base font-bold text-ink">{chat.title}</h2>
                <p className="mt-1 text-xs text-slate-500">{formatDate(chat.updatedAt)}</p>
              </div>
              <button className="btn-secondary w-fit px-3" onClick={() => removeChat(chat._id)} type="button" aria-label="Delete chat">
                <Trash2 size={16} aria-hidden="true" />
              </button>
            </div>
            <div className="mt-4 space-y-3">
              {chat.messages.slice(-4).map((message, index) => (
                <p className="rounded-lg bg-slate-50 p-3 text-sm leading-6 text-slate-700" key={`${chat._id}-${index}`}>
                  <strong className="capitalize text-ink">{message.role}: </strong>
                  {message.content}
                </p>
              ))}
            </div>
          </article>
        ))}
        {chats.length === 0 && <div className="medical-panel p-5 text-sm text-slate-600">No AI conversations yet.</div>}
      </section>
    </>
  );
};

export default HistoryPage;
