import Layout from "../components/Layout";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Camera, Video, Mic, Building2, Star, Crown } from "lucide-react";

const services = [
  ["Event Videography", "Nightlife, parties, concerts, showcases, private events."],
  ["Photography", "Brand shoots, event photos, lifestyle content, promo images."],
  ["Interviews", "Sit-down interviews, podcasts, street interviews, creator features."],
  ["Business Promos", "Commercial videos, social ads, brand campaigns, trailers."],
  ["Real Estate Media", "Property photos, walkthrough videos, listing content."],
  ["Show Production", "Reality concepts, casting, filming, editing, and packaging."],
];

export default function BookUs() {
  return (
    <Layout>
      <section className="relative overflow-hidden bg-black px-5 py-20 text-white sm:py-24">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,#ff007755,transparent_30%),radial-gradient(circle_at_bottom_right,#d4af3755,transparent_30%)]" />

        <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-center">
          <motion.div initial={{ opacity: 0, y: 35 }} animate={{ opacity: 1, y: 0 }}>
            <p className="text-xs font-black uppercase tracking-[0.28em] text-pink-500 sm:text-sm">
              Book Monroe Media
            </p>

            <h1 className="mt-4 text-5xl font-black uppercase leading-[0.88] sm:text-7xl lg:text-8xl">
              Not Just
              <br />
              <span className="text-yellow-500">Filmed</span>
            </h1>

            <p className="mt-5 text-2xl font-black uppercase italic text-pink-500 sm:text-4xl">
              Televised. Branded. Remembered.
            </p>

            <p className="mt-6 max-w-xl text-base leading-7 text-white/65 sm:text-lg sm:leading-8">
              Book premium media production for events, interviews, business
              promos, real estate, nightlife coverage, casting, and original
              show concepts.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link
                to="/contact"
                className="bg-pink-600 px-6 py-4 text-center font-black uppercase hover:bg-pink-700"
              >
                Request Booking
              </Link>

              <Link
                to="/watch"
                className="border border-yellow-500 px-6 py-4 text-center font-black uppercase text-yellow-400 hover:bg-yellow-500 hover:text-black"
              >
                View Work
              </Link>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.93 }} animate={{ opacity: 1, scale: 1 }}>
            <div className="border border-pink-500/40 bg-gradient-to-br from-pink-600/20 via-zinc-950 to-yellow-500/20 p-4">
              <div className="grid min-h-[300px] place-items-center bg-black/75 text-center sm:min-h-[480px]">
                <div className="px-4">
                  <Camera className="mx-auto mb-5 text-pink-500" size={64} />
                  <h2 className="text-2xl font-black uppercase text-yellow-500 sm:text-4xl">
                    Service Image Space
                  </h2>
                  <p className="mt-3 text-sm text-white/50 sm:text-base">
                    Event photo, camera setup, studio photo, or promo visual goes here.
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
            Services
          </p>

          <h2 className="mt-3 text-4xl font-black uppercase sm:text-6xl">
            Media Packages
          </h2>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map(([title, text], index) => {
              const icons = [Video, Camera, Mic, Star, Building2, Crown];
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
                    Book This →
                  </Link>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-black px-5 py-20 text-white">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.28em] text-pink-500 sm:text-sm">
              Booking Process
            </p>

            <h2 className="mt-3 text-4xl font-black uppercase sm:text-6xl">
              From Vision
              <br />
              <span className="text-yellow-500">To Final Cut</span>
            </h2>

            <p className="mt-5 max-w-xl text-white/60 leading-8">
              This section explains exactly how a client books, submits details,
              gets confirmed, and receives their final edited content.
            </p>
          </div>

          <div className="grid gap-4">
            {[
              "Submit your booking request",
              "Confirm service, date, location, and vision",
              "Production day: filming, photos, interviews, or coverage",
              "Editing, delivery, and promo-ready final content",
            ].map((step, index) => (
              <div
                key={step}
                className="flex gap-4 border border-white/10 bg-zinc-950 p-5"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center border border-pink-500 text-pink-500 font-black">
                  {index + 1}
                </span>
                <p className="font-bold text-white/75">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}