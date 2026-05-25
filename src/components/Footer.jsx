import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/10 text-white px-5 py-10">
      <div className="max-w-7xl mx-auto grid gap-8 md:grid-cols-3">
        <div>
          <h2 className="text-2xl font-black uppercase text-yellow-500">
            Monroe Media TV
          </h2>
          <p className="mt-2 text-sm font-black uppercase text-pink-500">
            Raw. Real. & Uncut.
          </p>
          <p className="mt-4 text-sm leading-6 text-white/60">
            Original shows, interviews, nightlife, casting, media production,
            and exclusive digital content.
          </p>
        </div>

        <div>
          <h3 className="font-black uppercase mb-4">Explore</h3>
          <div className="grid gap-2 text-sm text-white/60">
            <Link to="/">Home</Link>
            <Link to="/watch">Watch</Link>
            <Link to="/shows">Shows</Link>
            <Link to="/book-us">Book Us</Link>
            <Link to="/casting">Casting</Link>
            <Link to="/members-only">Members Only</Link>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
          </div>
        </div>

        <div>
          <h3 className="font-black uppercase mb-4">Contact</h3>
          <p className="text-sm text-white/60">
            monroemediaservices@gmail.com
          </p>
          <p className="mt-3 text-sm text-white/60">
            Washington, DC / DMV Area
          </p>

          <div className="mt-5 flex gap-3">
            <a href="#" className="border border-white/15 px-3 py-2 text-sm">
              Instagram
            </a>
            <a href="#" className="border border-white/15 px-3 py-2 text-sm">
              YouTube
            </a>
            <a href="#" className="border border-white/15 px-3 py-2 text-sm">
              TikTok
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-10 pt-6 border-t border-white/10 text-sm text-white/40">
        © 2026 Monroe Media TV. All Rights Reserved.
      </div>
    </footer>
  );
}