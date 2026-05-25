import Layout from "../components/Layout";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Play, Lock, Crown, Flame } from "lucide-react";

const videos = [
  ["Exotic Kingz Trailer", "Nightlife Reality", false],
  ["Off The Record DMV", "Exclusive Interview", false],
  ["House of Sugga", "Dating Series", false],
  ["Members Only Drop", "Private Content", true],
  ["VIP Event Replay", "PPV Event", true],
  ["Behind The Scenes", "Exclusive Access", true],
];

export default function Watch() {
  return (
    <Layout>
      <section className="relative overflow-hidden bg-black px-5 py-20 text-white sm:py-24">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,#ff007755,transparent_30%),radial-gradient(circle_at_bottom_right,#d4af3755,transparent_30%)]" />

        <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-center">
          <motion.div initial={{ opacity: 0, y: 35 }} animate={{ opacity: 1, y: 0 }}>
            <p className="text-xs font-black uppercase tracking-[0.28em] text-pink-500 sm:text-sm">
              Monroe Streaming Network
            </p>

            <h1 className="mt-4 text-5xl font-black uppercase leading-[0.88] sm:text-7xl lg:text-8xl">
              Watch
              <br />
              <span className="text-yellow-500">Exclusive</span>
            </h1>

            <p className="mt-5 text-2xl font-black uppercase italic text-pink-500 sm:text-4xl">
              Exotic Content. Raw Energy.
            </p>

            <p className="mt-6 max-w-xl text-base leading-7 text-white/65 sm:text-lg sm:leading-8">
              Stream original reality shows, interviews, nightlife coverage,
              private events, members-only drops, trailers, and cinematic
              entertainment from Monroe Media TV.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link to="/members-only" className="bg-pink-600 px-6 py-4 text-center font-black uppercase hover:bg-pink-700">
                Unlock Access
              </Link>

              <Link to="/shows" className="border border-yellow-500 px-6 py-4 text-center font-black uppercase text-yellow-400 hover:bg-yellow-500 hover:text-black">
                Browse Shows
              </Link>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.93 }} animate={{ opacity: 1, scale: 1 }}>
            <div className="border border-pink-500/40 bg-gradient-to-br from-pink-600/20 via-zinc-950 to-yellow-500/20 p-4">
              <div className="grid min-h-[300px] place-items-center bg-black/75 text-center sm:min-h-[480px]">
                <div className="px-4">
                  <Play className="mx-auto mb-5 text-pink-500" size={64} />
                  <h2 className="text-2xl font-black uppercase text-yellow-500 sm:text-4xl">
                    Main Video Player
                  </h2>
                  <p className="mt-3 text-sm text-white/50 sm:text-base">
                    Trailer, promo video, or featured episode goes here.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="bg-zinc-950 px-5 py-20 text-white">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-black uppercase tracking-[0.28em] text-pink-500 sm:text-sm">
            Video Library
          </p>

          <h2 className="mt-3 text-4xl font-black uppercase sm:text-6xl">
            Featured Drops
          </h2>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {videos.map(([title, category, locked]) => (
              <motion.article
                key={title}
                whileHover={{ y: -8 }}
                className="overflow-hidden border border-white/10 bg-black"
              >
                <div className="grid h-56 place-items-center bg-gradient-to-br from-yellow-500/20 to-pink-600/20 sm:h-64">
                  {locked ? (
                    <Lock className="text-yellow-500" size={44} />
                  ) : (
                    <Play className="text-pink-500" size={44} />
                  )}
                </div>

                <div className="p-5 sm:p-6">
                  <p className="text-xs font-black uppercase text-pink-500">
                    {category}
                  </p>

                  <h3 className="mt-2 text-xl font-black uppercase text-yellow-500 sm:text-2xl">
                    {title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-white/60">
                    Placeholder ready for real thumbnails, embeds, locked
                    content, PPV access, and episode links.
                  </p>

                  <Link
                    to={locked ? "/members-only" : "/shows"}
                    className="mt-5 inline-flex items-center gap-2 font-black uppercase text-pink-500"
                  >
                    {locked ? "Unlock" : "Watch"} <Crown size={16} />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}