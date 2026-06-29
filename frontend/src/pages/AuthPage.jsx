import { Activity, LogIn, UserPlus } from "lucide-react";
import { useState } from "react";
import { Navigate } from "react-router-dom";
import LoadingButton from "../components/LoadingButton.jsx";
import { useAuth } from "../context/AuthContext.jsx";

const AuthPage = () => {
  const { isAuthenticated, login, register } = useAuth();
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  const updateField = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (mode === "login") {
        await login({ email: form.email, password: form.password });
      } else {
        await register(form);
      }
    } catch (apiError) {
      setError(apiError.response?.data?.message || "Authentication failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="grid min-h-screen bg-mist lg:grid-cols-[1fr_460px]">
      <section className="flex items-center px-6 py-12 sm:px-10">
        <div className="max-w-3xl">
          <div className="mb-8 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-clinical text-white">
            <Activity size={26} aria-hidden="true" />
          </div>
          <p className="text-sm font-semibold uppercase tracking-wide text-clinical">MedAssist AI</p>
          <h1 className="mt-3 max-w-2xl text-4xl font-bold leading-tight text-ink sm:text-5xl">
            A secure AI workspace for symptoms, reports, and healthcare conversations.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600">
            Built with React, Express, MongoDB, JWT authentication, and Gemini so patients can organize their health questions before speaking with a clinician.
          </p>
        </div>
      </section>

      <section className="flex items-center justify-center bg-white px-6 py-10">
        <form className="w-full max-w-sm" onSubmit={submit}>
          <div className="mb-6 flex rounded-lg bg-slate-100 p-1">
            <button className={`flex-1 rounded-md px-3 py-2 text-sm font-semibold ${mode === "login" ? "bg-white text-ink shadow-sm" : "text-slate-500"}`} onClick={() => setMode("login")} type="button">
              Login
            </button>
            <button className={`flex-1 rounded-md px-3 py-2 text-sm font-semibold ${mode === "register" ? "bg-white text-ink shadow-sm" : "text-slate-500"}`} onClick={() => setMode("register")} type="button">
              Register
            </button>
          </div>

          <h2 className="text-2xl font-bold text-ink">{mode === "login" ? "Welcome back" : "Create account"}</h2>
          <p className="mt-2 text-sm text-slate-500">Use your email and password to continue.</p>

          <div className="mt-6 space-y-4">
            {mode === "register" && (
              <label className="block text-sm font-medium text-slate-700">
                Name
                <input className="field mt-1" name="name" onChange={updateField} required value={form.name} />
              </label>
            )}
            <label className="block text-sm font-medium text-slate-700">
              Email
              <input className="field mt-1" name="email" onChange={updateField} required type="email" value={form.email} />
            </label>
            <label className="block text-sm font-medium text-slate-700">
              Password
              <input className="field mt-1" minLength="6" name="password" onChange={updateField} required type="password" value={form.password} />
            </label>
          </div>

          {error && <p className="mt-4 rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}

          <LoadingButton className="btn-primary mt-6 w-full" loading={loading} type="submit">
            {mode === "login" ? <LogIn size={16} aria-hidden="true" /> : <UserPlus size={16} aria-hidden="true" />}
            {mode === "login" ? "Sign in" : "Create account"}
          </LoadingButton>
        </form>
      </section>
    </main>
  );
};

export default AuthPage;
