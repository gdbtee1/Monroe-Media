import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, Crown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { name: "Home", path: "/" },
  { name: "Watch", path: "/watch" },
  { name: "Shows", path: "/shows" },
  { name: "Book Us", path: "/book-us" },
  { name: "Casting", path: "/casting" },
  { name: "Members Only", path: "/members-only" },
  { name: "About", path: "/about" },
  { name: "Contact", path: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/90 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5">
        <Link to="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <div className="grid h-12 w-12 place-items-center border border-yellow-500 text-yellow-500">
            <Crown size={26} />
          </div>

          <div>
            <h1 className="text-lg font-black uppercase leading-none text-yellow-500">
              Monroe Media TV
            </h1>
            <p className="mt-1 text-xs font-black uppercase tracking-widest text-pink-500">
              Raw. Real. & Uncut.
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `text-xs font-black uppercase tracking-widest transition ${
                  isActive ? "text-pink-500" : "text-white/75 hover:text-pink-500"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </nav>

        <Link
          to="/members-only"
          className="hidden bg-pink-600 px-5 py-3 text-xs font-black uppercase transition hover:bg-pink-700 lg:block"
        >
          Join Now
        </Link>

        <button
          onClick={() => setOpen(!open)}
          className="grid h-11 w-11 place-items-center border border-white/15 text-white lg:hidden"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-white/10 bg-black lg:hidden"
          >
            <div className="grid gap-1 px-5 py-5">
              {links.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `px-4 py-4 text-sm font-black uppercase tracking-widest ${
                      isActive
                        ? "bg-pink-600 text-white"
                        : "border border-white/10 text-white/80"
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}