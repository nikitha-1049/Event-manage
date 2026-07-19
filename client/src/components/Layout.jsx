import { NavLink, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { CalendarDays, LogIn, LogOut, UserPlus } from 'lucide-react';

export default function Layout() {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <header className="sticky top-0 z-20 border-b border-slate-200/70 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          <NavLink to="/" className="flex items-center gap-3 text-lg font-semibold text-slate-900">
            <div className="rounded-2xl bg-blue-600 p-2 text-white"><CalendarDays size={18} /></div>
            Evently
          </NavLink>
          <nav className="hidden items-center gap-6 md:flex">
            <NavLink to="/" className="text-sm font-medium text-slate-600 transition hover:text-blue-600">Home</NavLink>
            <NavLink to="/events" className="text-sm font-medium text-slate-600 transition hover:text-blue-600">Events</NavLink>
            <NavLink to="/dashboard" className="text-sm font-medium text-slate-600 transition hover:text-blue-600">Dashboard</NavLink>
            <NavLink to="/registrations" className="text-sm font-medium text-slate-600 transition hover:text-blue-600">My Registrations</NavLink>
          </nav>
          <div className="flex items-center gap-3">
            {user ? (
              <button onClick={logout} className="flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-blue-500 hover:text-blue-600">
                <LogOut size={16} /> Logout
              </button>
            ) : (
              <>
                <NavLink to="/login" className="flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-blue-500 hover:text-blue-600">
                  <LogIn size={16} /> Login
                </NavLink>
                <NavLink to="/register" className="flex items-center gap-2 rounded-full bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700">
                  <UserPlus size={16} /> Register
                </NavLink>
              </>
            )}
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-6 py-8 lg:px-8">
        <Outlet />
      </main>
      <footer className="border-t border-slate-200 bg-white/70">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-8 text-sm text-slate-600 md:flex-row md:items-center md:justify-between lg:px-8">
          <p>© 2026 Evently. Crafted for modern event experiences.</p>
          <div className="flex gap-4">
            <a href="mailto:hello@evently.com" className="hover:text-blue-600">Contact</a>
            <a href="#" className="hover:text-blue-600">Privacy</a>
            <a href="#" className="hover:text-blue-600">Terms</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
