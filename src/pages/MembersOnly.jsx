import Layout from "../components/Layout";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Crown, Lock, Play, Star, Flame, Check } from "lucide-react";

const plans = [
  {
    name: "Monthly Access",
    price: "$6.99",
    term: "/mo",
    features: [
      "Exclusive video drops",
      "Behind-the-scenes content",
      "Early access previews",
      "Members-only updates",
    ],
  },
  {
    name: "Annual Access",
    price: "$69.99",
    term: "/yr",
    featured: true,
    features: [
      "Full-year private access",
      "Exclusive originals",
      "VIP digital drops",
      "Priority event updates",
    ],
  },
  {
    name: "PPV Event",
    price: "$39.99",
    term: "/event",
    features: [
      "Premium event replay",
      "Private viewing access",
      "Limited-time footage",
      "Special release content",
    ],
  },
];

const drops = [
  ["Private Reality Drops", "Locked show clips, scenes, and exclusive extras."],
  ["Behind The Scenes", "Raw footage, interviews, bloopers, and production moments."],
  ["VIP Event Replays", "Premium access to events, performances, and nightlife coverage."],
];

export default function MembersOnly() {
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
              Members Only
            </p>

            <h1 className="mt-4 text-4xl font-black uppercase leading-[0.95] sm:text-6xl lg:text-8xl">
              Unlock The
              <br />
              <span className="text-yellow-500">Private Side</span>
            </h1>

            <p className="mt-5 text-2xl font-black uppercase italic text-pink-500 sm:text-4xl">
              Exclusive. Exotic. Unfiltered.
            </p>

            <p className="mt-6 max-w-xl text-base leading-7 text-white/65 sm:text-lg sm:leading-8">
              Get private access to exclusive Monroe Media TV drops,
              behind-the-scenes footage, early previews, premium event replays,
              and content made only for members.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a
                href="#plans"
                className="bg-pink-600 px-6 py-4 text-center font-black uppercase transition hover:bg-pink-700"
              >
                View Plans
              </a>

              <Link
                to="/watch"
                className="border border-yellow-500 px-6 py-4 text-center font-black uppercase text-yellow-400 transition hover:bg-yellow-500 hover:text-black"
              >
                Preview Content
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
                  <Lock className="mx-auto mb-5 text-pink-500" size={56} />

                  <h2 className="text-2xl font-black uppercase leading-tight text-yellow-500 sm:text-4xl">
                    Locked Content Space
                  </h2>

                  <p className="mt-4 text-sm leading-6 text-white/55 sm:text-base">
                    Private trailer, premium thumbnail, membership promo, or VIP
                    content image goes here.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="plans" className="bg-zinc-950 px-5 py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-black uppercase tracking-[0.22em] text-pink-500 sm:text-sm sm:tracking-[0.28em]">
            Access Plans
          </p>

          <h2 className="mt-3 text-4xl font-black uppercase sm:text-6xl">
            Choose Your Access
          </h2>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {plans.map((plan) => (
              <motion.article
                key={plan.name}
                whileHover={{ y: -8 }}
                className={`relative border p-6 ${
                  plan.featured
                    ? "border-pink-500 bg-black shadow-2xl shadow-pink-950/40"
                    : "border-white/10 bg-black"
                }`}
              >
                {plan.featured && (
                  <div className="absolute right-4 top-4 bg-pink-600 px-3 py-1 text-xs font-black uppercase">
                    Best Value
                  </div>
                )}

                <Crown className="mb-5 text-yellow-500" size={40} />

                <h3 className="text-2xl font-black uppercase text-yellow-500">
                  {plan.name}
                </h3>

                <div className="mt-5 flex items-end gap-1">
                  <span className="text-5xl font-black">{plan.price}</span>
                  <span className="pb-2 text-white/50">{plan.term}</span>
                </div>

                <div className="mt-6 grid gap-3">
                  {plan.features.map((feature) => (
                    <p
                      key={feature}
                      className="flex gap-3 text-sm leading-6 text-white/65"
                    >
                      <Check className="mt-1 shrink-0 text-pink-500" size={16} />
                      {feature}
                    </p>
                  ))}
                </div>

                <Link
                  to="/contact"
                  className="mt-8 block bg-pink-600 px-6 py-4 text-center font-black uppercase transition hover:bg-pink-700"
                >
                  Join Now
                </Link>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-black px-5 py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-black uppercase tracking-[0.22em] text-pink-500 sm:text-sm sm:tracking-[0.28em]">
            Private Drops
          </p>

          <h2 className="mt-3 text-4xl font-black uppercase sm:text-6xl">
            What Members Get
          </h2>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {drops.map(([title, text], index) => {
              const icons = [Play, Flame, Star];
              const Icon = icons[index];

              return (
                <motion.article
                  key={title}
                  whileHover={{ y: -8 }}
                  className="border border-white/10 bg-zinc-950 p-6"
                >
                  <Icon className="mb-5 text-yellow-500" size={38} />

                  <h3 className="text-2xl font-black uppercase text-yellow-500">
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
    </Layout>
  );
}