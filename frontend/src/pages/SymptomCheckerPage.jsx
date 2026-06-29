import { Send } from "lucide-react";
import { useState } from "react";
import api from "../api/client.js";
import LoadingButton from "../components/LoadingButton.jsx";
import PageHeader from "../components/PageHeader.jsx";

const SymptomCheckerPage = () => {
  const [form, setForm] = useState({ symptoms: "", age: "", gender: "", duration: "", medicalHistory: "" });
  const [answer, setAnswer] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const updateField = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const submit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    setAnswer("");

    try {
      const { data } = await api.post("/ai/symptoms", form);
      setAnswer(data.answer);
    } catch (apiError) {
      setError(apiError.response?.data?.message || "Unable to check symptoms.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <PageHeader eyebrow="AI symptom checker" title="Describe what you are experiencing" description="The assistant returns educational triage guidance and red flags. It does not diagnose." />

      <div className="grid gap-6 lg:grid-cols-[420px_1fr]">
        <form className="medical-panel space-y-4 p-5" onSubmit={submit}>
          <label className="block text-sm font-medium text-slate-700">
            Symptoms
            <textarea className="field mt-1 min-h-32" name="symptoms" onChange={updateField} required value={form.symptoms} />
          </label>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm font-medium text-slate-700">
              Age
              <input className="field mt-1" name="age" onChange={updateField} type="number" value={form.age} />
            </label>
            <label className="block text-sm font-medium text-slate-700">
              Gender
              <select className="field mt-1" name="gender" onChange={updateField} value={form.gender}>
                <option value="">Prefer not to say</option>
                <option>Female</option>
                <option>Male</option>
                <option>Non-binary</option>
              </select>
            </label>
          </div>
          <label className="block text-sm font-medium text-slate-700">
            Duration
            <input className="field mt-1" name="duration" onChange={updateField} placeholder="Example: 2 days" value={form.duration} />
          </label>
          <label className="block text-sm font-medium text-slate-700">
            Medical history
            <textarea className="field mt-1 min-h-24" name="medicalHistory" onChange={updateField} value={form.medicalHistory} />
          </label>
          <LoadingButton loading={loading} type="submit">
            <Send size={16} aria-hidden="true" />
            Check symptoms
          </LoadingButton>
          {error && <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
        </form>

        <section className="medical-panel min-h-96 p-5">
          <h2 className="text-lg font-bold text-ink">AI guidance</h2>
          <div className="mt-4 whitespace-pre-wrap text-sm leading-7 text-slate-700">
            {answer || "Your result will appear here after submitting symptoms."}
          </div>
        </section>
      </div>
    </>
  );
};

export default SymptomCheckerPage;
