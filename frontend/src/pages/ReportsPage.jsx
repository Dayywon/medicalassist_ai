import { FileUp } from "lucide-react";
import { useEffect, useState } from "react";
import api from "../api/client.js";
import LoadingButton from "../components/LoadingButton.jsx";
import PageHeader from "../components/PageHeader.jsx";
import { formatDate } from "../utils/formatDate.js";

const ReportsPage = () => {
  const [reports, setReports] = useState([]);
  const [file, setFile] = useState(null);
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const loadReports = async () => {
    const { data } = await api.get("/reports");
    setReports(data.reports);
  };

  useEffect(() => {
    loadReports().catch(() => setError("Unable to load reports."));
  }, []);

  const submit = async (event) => {
    event.preventDefault();
    if (!file) return;

    const payload = new FormData();
    payload.append("report", file);
    payload.append("notes", notes);

    setLoading(true);
    setError("");

    try {
      await api.post("/reports", payload, { headers: { "Content-Type": "multipart/form-data" } });
      setFile(null);
      setNotes("");
      event.target.reset();
      await loadReports();
    } catch (apiError) {
      setError(apiError.response?.data?.message || "Unable to upload report.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <PageHeader eyebrow="Medical reports" title="Upload and organize reports" description="Store PDFs or images with notes. The AI summary describes the upload context, not a clinical interpretation of the file contents." />

      <div className="grid gap-6 lg:grid-cols-[420px_1fr]">
        <form className="medical-panel space-y-4 p-5" onSubmit={submit}>
          <label className="block text-sm font-medium text-slate-700">
            Report file
            <input accept=".pdf,image/png,image/jpeg" className="field mt-1" onChange={(event) => setFile(event.target.files?.[0] || null)} required type="file" />
          </label>
          <label className="block text-sm font-medium text-slate-700">
            Patient notes
            <textarea className="field mt-1 min-h-28" onChange={(event) => setNotes(event.target.value)} placeholder="Why was this report uploaded?" value={notes} />
          </label>
          <LoadingButton loading={loading} type="submit">
            <FileUp size={16} aria-hidden="true" />
            Upload report
          </LoadingButton>
          {error && <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
        </form>

        <section className="space-y-4">
          {reports.map((report) => (
            <article className="medical-panel p-5" key={report._id}>
              <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h2 className="text-base font-bold text-ink">{report.originalName}</h2>
                  <p className="mt-1 text-xs text-slate-500">{formatDate(report.createdAt)} · {(report.size / 1024 / 1024).toFixed(2)} MB</p>
                </div>
                <span className="rounded-md bg-teal-50 px-2 py-1 text-xs font-semibold text-clinical">{report.mimeType}</span>
              </div>
              {report.notes && <p className="mt-4 text-sm leading-6 text-slate-600">{report.notes}</p>}
              {report.aiSummary && <p className="mt-4 whitespace-pre-wrap rounded-lg bg-slate-50 p-4 text-sm leading-6 text-slate-700">{report.aiSummary}</p>}
            </article>
          ))}
          {reports.length === 0 && <div className="medical-panel p-5 text-sm text-slate-600">No reports uploaded yet.</div>}
        </section>
      </div>
    </>
  );
};

export default ReportsPage;
