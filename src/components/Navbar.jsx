import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

const links = [
  { to: "/", label: "Dashboard", end: true },
  { to: "/explore", label: "Explore" },
  { to: "/manage", label: "Kelola" },
  { to: "/about", label: "Tentang" },
];

const linkClass = ({ isActive }) =>
  `rounded-lg px-3 py-2 text-sm font-medium transition ${
    isActive ? "bg-indigo-50 text-indigo-700" : "text-slate-600 hover:bg-slate-100"
  }`;

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3" aria-label="Navigasi utama">
        <Link to="/" className="text-lg font-bold text-indigo-700" onClick={() => setOpen(false)}>
          📚 BukuKu
        </Link>

        <button
          type="button"
          className="btn-secondary md:hidden"
          aria-expanded={open}
          aria-controls="menu-utama"
          onClick={() => setOpen((prev) => !prev)}
        >
          {open ? "Tutup" : "Menu"}
        </button>

        <ul id="menu-utama" className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <li key={l.to}>
              <NavLink to={l.to} end={l.end} className={linkClass}>
                {l.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      {open && (
        <ul className="border-t border-slate-200 bg-white px-4 py-2 md:hidden">
          {links.map((l) => (
            <li key={l.to}>
              <NavLink to={l.to} end={l.end} className={linkClass} onClick={() => setOpen(false)}>
                {({ isActive }) => <span className="block">{isActive ? `• ${l.label}` : l.label}</span>}
              </NavLink>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
