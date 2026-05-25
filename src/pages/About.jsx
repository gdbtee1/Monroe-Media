import Layout from "../components/Layout";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Crown, Camera, Flame, Star, Play, Users } from "lucide-react";

const values = [
  ["Raw Stories", "Real personalities, real moments, and real culture."],
  ["Premium Visuals", "Cinematic media built to look bold, sharp, and unforgettable."],
  ["Exotic Energy", "Nightlife, entertainment, beauty, confidence, and spotlight moments."],
  ["Original Content", "Shows, interviews, documentaries, events, and digital exclusives."],
];

export default function About() {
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
              About The Network
            </p>

            <h1 className="mt-4 text-4xl font-black uppercase leading-[0.95] sm:text-6xl lg:text-8xl">
              Built For
              <br />
              <span className="text-yellow-500">The Spotlight</span>
            </h1>

            <p className="mt-5 text-2xl font-black uppercase italic text-pink-500 sm:text-4xl">
              Media. Culture. Entertainment.
            </p>

            <p className="mt-6 max-w-xl text-base leading-7 text-white/65 sm:text-lg sm:leading-8">
              Monroe Media TV is a bold digital media company creating original
              shows, exotic entertainment content, interviews, event coverage,
              casting opportunities, and premium production services.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link
                to="/watch"
                className="bg-pink-600 px-6 py-4 text-center font-black uppercase transition hover:bg-pink-700"
              >
                Watch The Network
              </Link>

              <Link
                to="/book-us"
                className="border border-yellow-500 px-6 py-4 text-center font-black uppercase text-yellow-400 transition hover:bg-yellow-500 hover:text-black"
              >
                Book Services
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
                    Founder / Brand Image
                  </h2>

                  <p className="mt-4 text-sm leading-6 text-white/55 sm:text-base">
                    Client portrait, official logo, behind-the-scenes photo, or
                    brand image goes here.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="bg-zinc-950 px-5 py-16 text-white sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.22em] text-pink-500 sm:text-sm sm:tracking-[0.28em]">
              Our Mission
            </p>

            <h2 className="mt-3 text-4xl font-black uppercase sm:text-6xl">
              Turning Moments
              <br />
              <span className="text-yellow-500">Into Media</span>
            </h2>
          </div>

          <p className="text-base leading-8 text-white/65 sm:text-lg">
            The mission is to create a platform where entertainment, nightlife,
            real stories, business, beauty, culture, and personality become
            cinematic content people want to watch, share, and remember.
          </p>
        </div>
      </section>

      <section className="bg-black px-5 py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-black uppercase tracking-[0.22em] text-pink-500 sm:text-sm sm:tracking-[0.28em]">
            What We Represent
          </p>

          <h2 className="mt-3 text-4xl font-black uppercase sm:text-6xl">
            The Monroe Standard
          </h2>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {values.map(([title, text], index) => {
              const icons = [Flame, Camera, Star, Play];
              const Icon = icons[index];

              return (
                <motion.article
                  key={title}
                  whileHover={{ y: -8 }}
                  className="border border-white/10 bg-zinc-950 p-6"
                >
                  <Icon className="mb-5 text-yellow-500" size={38} />

                  <h3 className="text-xl font-black uppercase text-yellow-500">
                    {title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-white/60">
                    {text}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-zinc-950 px-5 py-16 text-white sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-3">
          <div className="border border-pink-500/30 bg-black p-8 lg:col-span-2">
            <Users className="mb-5 text-pink-500" size={42} />
            <h2 className="text-4xl font-black uppercase sm:text-5xl">
              A Platform For Bold Personalities
            </h2>

            <p className="mt-5 max-w-3xl leading-8 text-white/60">
              Monroe Media TV gives creators, entertainers, entrepreneurs,
              performers, venues, and everyday people a premium platform to be
              seen, heard, promoted, and remembered.
            </p>
          </div>

          <div className="border border-yellow-500/30 bg-black p-8">
            <h3 className="text-2xl font-black uppercase text-yellow-500">
              Ready To Be Featured?
            </h3>

            <p className="mt-4 leading-7 text-white/60">
              Apply for casting, book a shoot, or join the members-only side of
              the network.
            </p>

            <Link
              to="/contact"
              className="mt-6 block bg-pink-600 px-6 py-4 text-center font-black uppercase transition hover:bg-pink-700"
            >
              Contact Monroe Media
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}