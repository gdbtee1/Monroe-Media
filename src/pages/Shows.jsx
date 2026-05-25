import Layout from "../components/Layout";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Play, Crown, Lock, Star } from "lucide-react";

const shows = [
  {
    title: "Exotic Kingz",
    category: "Nightlife / Reality",
    desc: "A bold reality-style series built around exotic entertainment, nightlife, personalities, and behind-the-scenes access.",
    status: "Now Streaming",
  },
  {
    title: "Off The Record DMV",
    category: "Interviews",
    desc: "Unfiltered conversations with entertainers, entrepreneurs, creators, and real people with real stories.",
    status: "New Episodes",
  },
  {
    title: "House of Sugga",
    category: "Dating / Reality",
    desc: "A dating-show concept built around attraction, personality, competition, chemistry, and entertainment.",
    status: "Coming Soon",
  },
  {
    title: "Black Veil Crimes",
    category: "Crime / Documentary",
    desc: "Dark cinematic storytelling focused on mystery, secrets, crimes, and dramatic real-world stories.",
    status: "In Development",
  },
];

export default function Shows() {
  return (
    <Layout>
      <section className="min-h-[80vh] bg-black text-white px-5 py-24">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <p className="uppercase tracking-[0.35em] text-pink-500 font-black">
              Monroe Originals
            </p>

            <h1 className="mt-4 text-5xl sm:text-7xl lg:text-8xl font-black uppercase leading-[0.9]">
              Shows Built
              <br />
              <span className="text-yellow-500">For The Screen</span>
            </h1>

            <p className="mt-6 max-w-xl text-white/65 text-lg leading-8">
              Explore original series, interviews, reality concepts,
              documentaries, nightlife coverage, and exclusive members-only
              drops from Monroe Media TV.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Link
                to="/watch"
                className="bg-pink-600 hover:bg-pink-700 transition px-7 py-4 font-black uppercase flex items-center justify-center gap-2"
              >
                <Play size={20} /> Watch Episodes
              </Link>

              <Link
                to="/casting"
                className="border border-yellow-500 text-yellow-400 hover:bg-yellow-500 hover:text-black transition px-7 py-4 font-black uppercase text-center"
              >
                Apply For A Show
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="min-h-[430px] border border-pink-500/40 bg-gradient-to-br from-pink-600/20 via-zinc-950 to-yellow-500/20 grid place-items-center p-8">
              <div className="text-center">
                <Crown className="mx-auto text-yellow-500 mb-5" size={72} />
                <h2 className="text-3xl font-black uppercase text-yellow-500">
                  Show Trailer Space
                </h2>
                <p className="mt-3 text-white/50">
                  Main show trailer, network promo, or featured poster goes here.
                </p>
              </div>
            </div>

            <div className="absolute -bottom-6 left-5 right-5 bg-black/90 border border-yellow-500/40 p-5">
              <p className="text-pink-500 font-black uppercase">
                Original Content Network
              </p>
              <p className="text-white/60 text-sm">
                Reality • Interviews • Crime • Dating • Nightlife
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="bg-zinc-950 text-white px-5 py-20">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
            <div>
              <p className="uppercase tracking-[0.3em] text-pink-500 font-black">
                Browse
              </p>
              <h2 className="mt-3 text-4xl sm:text-6xl font-black uppercase">
                Featured Shows
              </h2>
            </div>

            <p className="max-w-md text-white/55 leading-7">
              Every card is ready for real thumbnails, trailers, episode pages,
              locked content, and streaming links.
            </p>
          </div>

          <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
            {shows.map((show) => (
              <motion.article
                key={show.title}
                whileHover={{ y: -8 }}
                className="bg-black border border-white/10 overflow-hidden"
              >
                <div className="h-72 bg-gradient-to-br from-yellow-500/20 via-zinc-900 to-pink-600/20 grid place-items-center text-white/40 font-black uppercase">
                  Show Poster
                </div>

                <div className="p-6">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-xs text-pink-500 font-black uppercase">
                      {show.category}
                    </p>
                    <span className="text-[10px] border border-yellow-500/40 text-yellow-400 px-2 py-1 uppercase font-black">
                      {show.status}
                    </span>
                  </div>

                  <h3 className="mt-4 text-2xl font-black uppercase text-yellow-500">
                    {show.title}
                  </h3>

                  <p className="mt-3 text-white/60 leading-7 text-sm">
                    {show.desc}
                  </p>

                  <div className="mt-5 flex gap-3">
                    <Link
                      to="/watch"
                      className="flex-1 bg-pink-600 hover:bg-pink-700 transition px-4 py-3 text-center text-sm font-black uppercase"
                    >
                      Watch
                    </Link>

                    <Link
                      to="/members-only"
                      className="border border-white/15 hover:border-yellow-500 transition px-4 py-3 text-sm font-black uppercase"
                    >
                      <Lock size={16} />
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-black text-white px-5 py-20">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-3 gap-6">
          {[
            "Reality Shows",
            "Interview Series",
            "Private Member Drops",
          ].map((item) => (
            <div
              key={item}
              className="border border-pink-500/25 bg-zinc-950 p-8"
            >
              <Star className="text-yellow-500 mb-5" size={34} />
              <h3 className="text-2xl font-black uppercase">{item}</h3>
              <p className="mt-3 text-white/60 leading-7">
                This section can connect to individual categories, playlists,
                trailers, or protected member-only content.
              </p>
            </div>
          ))}
        </div>
      </section>
    </Layout>
  );
}