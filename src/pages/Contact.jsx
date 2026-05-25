import Layout from "../components/Layout";
import { motion } from "framer-motion";
import { Mail, MapPin, Send, Crown, Phone } from "lucide-react";

export default function Contact() {
  return (
    <Layout>
      <section className="relative overflow-hidden bg-black px-5 py-16 text-white sm:py-20 lg:py-24">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,#ff007744,transparent_32%),radial-gradient(circle_at_bottom_right,#d4af3744,transparent_32%)]" />

        <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-center">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <p className="text-xs font-black uppercase tracking-[0.22em] text-pink-500 sm:text-sm">
              Contact Monroe Media
            </p>

            <h1 className="mt-4 text-4xl font-black uppercase leading-[0.95] sm:text-6xl lg:text-8xl">
              Let’s Create
              <br />
              <span className="text-yellow-500">Something Bold</span>
            </h1>

            <p className="mt-5 text-2xl font-black uppercase italic text-pink-500 sm:text-4xl">
              Bookings. Casting. Features.
            </p>

            <p className="mt-6 max-w-xl text-base leading-7 text-white/65 sm:text-lg sm:leading-8">
              Reach out for bookings, casting, interviews, event coverage,
              sponsorships, collaborations, and business inquiries.
            </p>

            <div className="mt-8 grid gap-4">
              <div className="flex gap-4 border border-white/10 bg-white/5 p-5">
                <Mail className="shrink-0 text-pink-500" />
                <div>
                  <p className="font-black uppercase text-yellow-500">
                    Email
                  </p>
                  <p className="text-sm text-white/60">
                    monroemediaservices@gmail.com
                  </p>
                </div>
              </div>

              <div className="flex gap-4 border border-white/10 bg-white/5 p-5">
                <MapPin className="shrink-0 text-pink-500" />
                <div>
                  <p className="font-black uppercase text-yellow-500">
                    Area
                  </p>
                  <p className="text-sm text-white/60">
                    Washington, DC / DMV Area
                  </p>
                </div>
              </div>

              <div className="flex gap-4 border border-white/10 bg-white/5 p-5">
                <Phone className="shrink-0 text-pink-500" />
                <div>
                  <p className="font-black uppercase text-yellow-500">
                    Social
                  </p>
                  <p className="text-sm text-white/60">
                    @monroemediaservices
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <div className="border border-pink-500/40 bg-zinc-950 p-5 sm:p-8">
              <Crown className="mb-5 text-yellow-500" size={44} />

              <h2 className="text-3xl font-black uppercase text-yellow-500">
                Send A Request
              </h2>

              <form className="mt-8 grid gap-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <input
                    className="border border-white/10 bg-black px-4 py-4 text-white outline-none focus:border-pink-500"
                    placeholder="First Name"
                    type="text"
                  />

                  <input
                    className="border border-white/10 bg-black px-4 py-4 text-white outline-none focus:border-pink-500"
                    placeholder="Last Name"
                    type="text"
                  />
                </div>

                <input
                  className="border border-white/10 bg-black px-4 py-4 text-white outline-none focus:border-pink-500"
                  placeholder="Email Address"
                  type="email"
                />

                <input
                  className="border border-white/10 bg-black px-4 py-4 text-white outline-none focus:border-pink-500"
                  placeholder="Phone Number"
                  type="tel"
                />

                <select className="border border-white/10 bg-black px-4 py-4 text-white outline-none focus:border-pink-500">
                  <option>What are you interested in?</option>
                  <option>Book Media Services</option>
                  <option>Casting / Audition</option>
                  <option>Interview Feature</option>
                  <option>Members Only</option>
                  <option>Partnership / Sponsorship</option>
                </select>

                <textarea
                  className="min-h-36 border border-white/10 bg-black px-4 py-4 text-white outline-none focus:border-pink-500"
                  placeholder="Tell us what you need..."
                />

                <button
                  type="button"
                  className="flex items-center justify-center gap-2 bg-pink-600 px-6 py-4 font-black uppercase transition hover:bg-pink-700"
                >
                  Send Request <Send size={18} />
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}