import { Bot, FileText, History, ShieldCheck, Stethoscope } from "lucide-react";
import { Link } from "react-router-dom";
import PageHeader from "../components/PageHeader.jsx";
import { useAuth } from "../context/AuthContext.jsx";

const cards = [
  { title: "AI symptom checker", copy: "Capture symptoms and receive safe triage-style guidance.", to: "/symptoms", icon: Stethoscope },
  { title: "Healthcare chatbot", copy: "Ask health education questions and keep the conversation context.", to: "/chat", icon: Bot },
  { title: "Medical reports", copy: "Upload reports and store patient notes with an AI summary.", to: "/reports", icon: FileText },
  { title: "Chat history", copy: "Review previous assistant responses and symptom checks.", to: "/history", icon: History }
];

const DashboardPage = () => {
  const { user } = useAuth();

  return (
    <>
      <PageHeader
        eyebrow="Dashboard"
        title={`Hello, ${user?.name || "there"}`}
        description="Your secure workspace for organizing symptoms, questions, reports, and AI-assisted healthcare education."
      />

      <section className="mb-6 grid gap-4 md:grid-cols-3">
        <div className="medical-panel p-5 md:col-span-2">
          <div className="flex items-start gap-4">
            <div className="rounded-lg bg-teal-50 p-3 text-clinical">
              <ShieldCheck size={24} aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-ink">Clinical safety first</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                The AI features are designed for education and preparation. They do not diagnose, prescribe, or replace a licensed medical professional.
              </p>
            </div>
          </div>
        </div>
        <div className="medical-panel p-5">
          <p className="text-sm font-semibold text-slate-500">Account</p>
          <p className="mt-2 truncate text-lg font-bold text-ink">{user?.email}</p>
          <p className="mt-1 text-sm text-slate-500">Role: {user?.role}</p>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map(({ title, copy, to, icon: Icon }) => (
          <Link className="medical-panel block p-5 transition hover:-translate-y-0.5 hover:border-teal-200" key={title} to={to}>
            <div className="mb-4 inline-flex rounded-lg bg-slate-100 p-3 text-clinical">
              <Icon size={22} aria-hidden="true" />
            </div>
            <h3 className="text-base font-bold text-ink">{title}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">{copy}</p>
          </Link>
        ))}
      </section>
    </>
  );
};

export default DashboardPage;
