import Layout from "../components/Layout";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Crown, Flame, Star, Camera, User, Send } from "lucide-react";

const castingTypes = [
  ["Reality Shows", "Bold personalities, entertainers, hosts, dancers, models, and creators."],
  ["Interviews", "Entrepreneurs, artists, public figures, creators, and storytellers."],
  ["Dating Shows", "Singles with confidence, humor, and strong on-camera energy."],
  ["Nightlife Features", "Promoters, performers, venues, entertainers, and VIP personalities."],
  ["Documentary Stories", "People with powerful, dramatic, or untold real-life stories."],
  ["Brand Features", "Business owners, creators, and brands ready for media exposure."],
];

export default function Casting() {
  return (
    <Layout>
      <section className="relative overflow-hidden bg-black px-5 py-16 text-white sm:py-20 lg:py-24">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,#ff007744,transparent_32%),radial-gradient(circle_at_bottom_right,#d4af3744,transparent_32%)]" />

        <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-center">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-xs font-black uppercase tracking-[0.22em] text-pink-500 sm:text-sm sm:tracking-[0.28em]">
              Now Casting
            </p>

            <h1 className="mt-4 text-4xl font-black uppercase leading-[0.95] sm:text-6xl lg:text-8xl">
              Got The
              <br />
              <span className="text-yellow-500">Personality?</span>
            </h1>

            <p className="mt-5 text-2xl font-black uppercase italic text-pink-500 sm:text-4xl">
              We Got The Platform.
            </p>

            <p className="mt-6 max-w-xl text-base leading-7 text-white/65 sm:text-lg sm:leading-8">
              Monroe Media TV is looking for bold personalities, entertainers,
              models, hosts, dancers, creators, entrepreneurs, and real people
              with unforgettable stories.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link
                to="/contact"
                className="bg-pink-600 px-6 py-4 text-center font-black uppercase transition hover:bg-pink-700"
              >
                Apply Now
              </Link>

              <Link
                to="/shows"
                className="border border-yellow-500 px-6 py-4 text-center font-black uppercase text-yellow-400 transition hover:bg-yellow-500 hover:text-black"
              >
                View Shows
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
            className="w-full"
          >
            <div className="w-full border border-pink-500/40 bg-gradient-to-br from-pink-600/20 via-zinc-950 to-yellow-500/20 p-3 sm:p-4">
              <div className="grid min-h-[260px] place-items-center bg-black/75 px-5 py-10 text-center sm:min-h-[420px] lg:min-h-[480px]">
                <div className="mx-auto max-w-sm">
                  <Crown className="mx-auto mb-5 text-yellow-500" size={56} />

                  <h2 className="text-2xl font-black uppercase leading-tight text-yellow-500 sm:text-4xl">
                    Casting Flyer Space
                  </h2>

                  <p className="mt-4 text-sm leading-6 text-white/55 sm:text-base">
                    Audition flyer, model image, show graphic, or brand photo goes here.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="bg-zinc-950 px-5 py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-black uppercase tracking-[0.22em] text-pink-500 sm:text-sm sm:tracking-[0.28em]">
            Casting Calls
          </p>

          <h2 className="mt-3 text-4xl font-black uppercase sm:text-6xl">
            Who We’re Looking For
          </h2>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {castingTypes.map(([title, text], index) => {
              const icons = [Flame, Camera, Star, Crown, User, Send];
              const Icon = icons[index];

              return (
                <motion.article
                  key={title}
                  whileHover={{ y: -8 }}
                  className="border border-white/10 bg-black p-6"
                >
                  <Icon className="mb-5 text-yellow-500" size={38} />

                  <h3 className="text-2xl font-black uppercase text-yellow-500">
                    {title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-white/60">
                    {text}
                  </p>

                  <Link
                    to="/contact"
                    className="mt-6 inline-flex font-black uppercase text-pink-500"
                  >
                    Apply →
                  </Link>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-black px-5 py-16 text-white sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.22em] text-pink-500 sm:text-sm sm:tracking-[0.28em]">
              Application Process
            </p>

            <h2 className="mt-3 text-4xl font-black uppercase sm:text-6xl">
              Step Into
              <br />
              <span className="text-yellow-500">The Spotlight</span>
            </h2>

            <p className="mt-5 max-w-xl leading-8 text-white/60">
              This page is ready for a real casting form, application questions,
              headshots, social links, audition videos, and show selection.
            </p>
          </div>

          <div className="grid gap-4">
            {[
              "Submit your name, contact info, and social links",
              "Select what show or opportunity you’re applying for",
              "Upload photos, videos, or portfolio links",
              "Monroe Media TV reviews and contacts selected applicants",
            ].map((step, index) => (
              <div
                key={step}
                className="flex gap-4 border border-white/10 bg-zinc-950 p-5"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center border border-pink-500 font-black text-pink-500">
                  {index + 1}
                </span>

                <p className="font-bold leading-7 text-white/75">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}