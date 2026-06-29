import { Activity, Bot, FileText, History, LayoutDashboard, LogOut, Menu, Stethoscope, X } from "lucide-react";
import { useState } from "react";
import { NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const navItems = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
  { to: "/symptoms", label: "Symptoms", icon: Stethoscope },
  { to: "/chat", label: "Chatbot", icon: Bot },
  { to: "/reports", label: "Reports", icon: FileText },
  { to: "/history", label: "History", icon: History }
];

const AppLayout = () => {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);

  const sidebar = (
    <aside className="flex h-full w-72 flex-col border-r border-slate-200 bg-white">
      <div className="flex h-16 items-center gap-3 border-b border-slate-200 px-5">
        <div className="grid h-10 w-10 place-items-center rounded-lg bg-clinical text-white">
          <Activity size={22} aria-hidden="true" />
        </div>
        <div>
          <p className="text-base font-bold text-ink">MedAssist AI</p>
          <p className="text-xs text-slate-500">Patient intelligence hub</p>
        </div>
      </div>

      <nav className="flex-1 space-y-1 px-3 py-4">
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === "/"}
            onClick={() => setOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition ${
                isActive ? "bg-teal-50 text-clinical" : "text-slate-600 hover:bg-slate-50 hover:text-ink"
              }`
            }
          >
            <Icon size={18} aria-hidden="true" />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-slate-200 p-4">
        <p className="truncate text-sm font-semibold text-ink">{user?.name}</p>
        <p className="truncate text-xs text-slate-500">{user?.email}</p>
        <button className="btn-secondary mt-3 w-full" onClick={logout} type="button">
          <LogOut size={16} aria-hidden="true" />
          Sign out
        </button>
      </div>
    </aside>
  );

  return (
    <div className="min-h-screen bg-mist">
      <div className="hidden lg:fixed lg:inset-y-0 lg:flex">{sidebar}</div>

      <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-slate-200 bg-white px-4 lg:hidden">
        <div className="flex items-center gap-2 font-bold text-ink">
          <Activity className="text-clinical" size={22} aria-hidden="true" />
          MedAssist AI
        </div>
        <button className="btn-secondary px-3" onClick={() => setOpen(true)} type="button" aria-label="Open menu">
          <Menu size={18} aria-hidden="true" />
        </button>
      </header>

      {open && (
        <div className="fixed inset-0 z-30 lg:hidden">
          <button className="absolute inset-0 bg-slate-950/40" onClick={() => setOpen(false)} type="button" aria-label="Close menu" />
          <div className="absolute inset-y-0 left-0">
            {sidebar}
            <button className="absolute right-3 top-3 rounded-md p-2 text-slate-500" onClick={() => setOpen(false)} type="button" aria-label="Close menu">
              <X size={20} aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      <main className="lg:pl-72">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default AppLayout;
