import Layout from "../components/Layout";
import { Link } from "react-router-dom";
import { Play, Crown, Camera, Flame, Star } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <Layout>
      <section className="min-h-screen bg-black text-white overflow-hidden">
        <div className="relative min-h-screen flex items-center px-5 py-20">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,#ff007755,transparent_30%),radial-gradient(circle_at_bottom_right,#d4af3755,transparent_30%)]" />

          <div className="relative max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <p className="uppercase tracking-[0.35em] text-pink-500 font-black mb-4">
                DMV Original Network
              </p>

              <h1 className="text-6xl sm:text-7xl lg:text-8xl font-black uppercase leading-[0.85]">
                <span className="text-yellow-500">Monroe</span>
                <br />
                Media TV
              </h1>

              <p className="mt-5 text-3xl sm:text-5xl font-black italic uppercase text-pink-500">
                Raw. Real. & Uncut.
              </p>

              <p className="mt-6 max-w-xl text-white/70 text-lg leading-8">
                Exotic entertainment, reality shows, interviews, nightlife,
                casting, private events, and premium media production built for
                the screen.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <Link
                  to="/watch"
                  className="bg-pink-600 hover:bg-pink-700 transition px-7 py-4 font-black uppercase flex items-center justify-center gap-2"
                >
                  <Play size={20} /> Watch Now
                </Link>

                <Link
                  to="/book-us"
                  className="border border-yellow-500 text-yellow-400 hover:bg-yellow-500 hover:text-black transition px-7 py-4 font-black uppercase text-center"
                >
                  Book Media Services
                </Link>

                <Link
                  to="/members-only"
                  className="border border-white/20 hover:border-pink-500 hover:text-pink-400 transition px-7 py-4 font-black uppercase text-center"
                >
                  Members Only
                </Link>
              </div>

              <div className="mt-10 grid grid-cols-3 gap-3 max-w-xl">
                <div className="border border-white/10 bg-white/5 p-4">
                  <Crown className="text-yellow-500 mb-2" />
                  <p className="font-black uppercase">Originals</p>
                  <span className="text-xs text-white/50">Shows & series</span>
                </div>

                <div className="border border-white/10 bg-white/5 p-4">
                  <Camera className="text-pink-500 mb-2" />
                  <p className="font-black uppercase">Media</p>
                  <span className="text-xs text-white/50">Production</span>
                </div>

                <div className="border border-white/10 bg-white/5 p-4">
                  <Flame className="text-yellow-500 mb-2" />
                  <p className="font-black uppercase">Exotic</p>
                  <span className="text-xs text-white/50">Entertainment</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="min-h-[420px] sm:min-h-[560px] border border-pink-500/40 bg-gradient-to-br from-yellow-500/20 via-zinc-950 to-pink-600/20 grid place-items-center p-8 shadow-2xl shadow-pink-900/30">
                <div className="text-center">
                  <div className="mx-auto w-28 h-28 border border-yellow-500 rounded-full grid place-items-center mb-6">
                    <Crown className="text-yellow-500" size={52} />
                  </div>
                  <h2 className="text-3xl font-black uppercase text-yellow-500">
                    Hero Image / Logo
                  </h2>
                  <p className="mt-3 text-white/50">
                    Place her real logo, brand photo, or show poster here.
                  </p>
                </div>
              </div>

              <div className="absolute -bottom-6 left-4 right-4 bg-black/90 border border-yellow-500/40 p-5">
                <p className="font-black uppercase text-pink-500">
                  Now Streaming
                </p>
                <p className="text-white/60 text-sm">
                  Exclusive shows • interviews • nightlife • events
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="bg-zinc-950 text-white px-5 py-20">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-10 items-end">
          <div>
            <p className="uppercase tracking-[0.3em] text-pink-500 font-black">
              Welcome To
            </p>
            <h2 className="mt-3 text-4xl sm:text-6xl font-black uppercase">
              Monroe Media TV
            </h2>
          </div>

          <p className="text-white/65 leading-8 text-lg">
            A bold media company creating premium content around entertainment,
            lifestyle, nightlife, original shows, and real conversations.
          </p>
        </div>
      </section>

      <section className="bg-black text-white px-5 py-20">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5 mb-10">
            <div>
              <p className="uppercase tracking-[0.3em] text-pink-500 font-black">
                Featured
              </p>
              <h2 className="mt-3 text-4xl sm:text-6xl font-black uppercase">
                Original Shows
              </h2>
            </div>

            <Link to="/shows" className="text-yellow-500 font-black uppercase">
              View All Shows →
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              "Exotic Kingz",
              "Off The Record DMV",
              "House of Sugga",
            ].map((show) => (
              <motion.div
                key={show}
                whileHover={{ y: -8 }}
                className="border border-white/10 bg-zinc-950 overflow-hidden"
              >
                <div className="h-72 bg-gradient-to-br from-yellow-500/20 to-pink-600/20 grid place-items-center text-white/40 font-black uppercase">
                  Show Image
                </div>

                <div className="p-6">
                  <p className="text-pink-500 text-sm font-black uppercase">
                    Monroe Original
                  </p>
                  <h3 className="mt-2 text-2xl font-black uppercase text-yellow-500">
                    {show}
                  </h3>
                  <p className="mt-3 text-white/60 leading-7">
                    Premium entertainment content with bold visuals, strong
                    personalities, and cinematic energy.
                  </p>

                  <Link
                    to="/shows"
                    className="inline-flex mt-5 text-pink-500 font-black uppercase"
                  >
                    View Show →
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-zinc-950 text-white px-5 py-20">
        <div className="max-w-7xl mx-auto border border-pink-500/30 bg-black p-8 sm:p-12 grid lg:grid-cols-2 gap-8 items-center">
          <div>
            <p className="uppercase tracking-[0.3em] text-pink-500 font-black">
              Production Services
            </p>
            <h2 className="mt-3 text-4xl sm:text-6xl font-black uppercase">
              Not Just Filmed.
              <br />
              <span className="text-yellow-500">Televised.</span>
            </h2>
            <p className="mt-5 text-white/65 leading-8">
              Book Monroe Media for event coverage, interviews, business promos,
              real estate media, music visuals, casting, and full show
              production.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {["Videography", "Photography", "Interviews", "Event Recaps"].map(
              (item) => (
                <div key={item} className="border border-white/10 p-5">
                  <Star className="text-yellow-500 mb-3" />
                  <h3 className="font-black uppercase">{item}</h3>
                </div>
              )
            )}

            <Link
              to="/book-us"
              className="sm:col-span-2 bg-pink-600 hover:bg-pink-700 transition p-5 text-center font-black uppercase"
            >
              Book A Shoot
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}