
import React from "react";
import { ArrowUpRight, Camera, Sparkles, Heart } from "lucide-react";
import { motion } from "framer-motion";

const CtaSection = () => {
  const handleScrollToPricing = () => {
    const target = document.getElementById("pricing");

    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <section className="relative isolate overflow-hidden bg-[#080808] px-6 py-20 text-center text-white sm:py-24 lg:py-28">

      {/* Background Lighting */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(234,179,8,0.07),transparent_65%)]" />

      <motion.div
        className="pointer-events-none absolute -left-32 top-0 h-80 w-80 rounded-full bg-purple-600/20 blur-[140px]"
        animate={{
          x: [0, 35, 0],
          y: [0, 25, 0],
          opacity: [0.4, 0.8, 0.4],
        }}
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="pointer-events-none absolute -bottom-20 -right-20 h-96 w-96 rounded-full bg-indigo-600/20 blur-[150px]"
        animate={{
          x: [0, -35, 0],
          y: [0, -30, 0],
          opacity: [0.4, 0.8, 0.4],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 bg-yellow-500/[0.06] blur-[120px]"
        animate={{ scale: [1, 1.3, 1] }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <div className="pointer-events-none absolute left-0 top-1/2 h-px w-full bg-gradient-to-r from-transparent via-yellow-500/10 to-transparent" />

      {/* Main Content */}
      <motion.div
        className="relative z-10 mx-auto max-w-4xl"
        initial={{ opacity: 0, y: 45 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true }}
      >

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-yellow-500/30 bg-yellow-500/[0.08] px-4 py-2 text-[11px] font-semibold tracking-wider text-yellow-400 sm:text-xs"
        >
          <Sparkles size={14} />
          আপনার বিশেষ মুহূর্ত, আমাদের দায়িত্ব
          <Sparkles size={14} />
        </motion.div>

        {/* Heading */}
        <h2 className="mb-5 text-3xl font-extrabold leading-[1.35] tracking-tight sm:text-4xl md:text-5xl lg:text-6xl">

          আপনার জীবনের
          <span className="block bg-gradient-to-r from-yellow-200 via-yellow-500 to-amber-300 bg-clip-text text-transparent">
            সুন্দর মুহূর্তগুলো
          </span>

          <span className="block text-white">
            ধরে রাখুন চিরকাল।
          </span>
        </h2>

        {/* Description */}
        <motion.p
          className="mx-auto mb-8 max-w-xl text-sm font-medium leading-7 text-gray-400 sm:text-base md:text-lg"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          বিয়ে, জন্মদিন কিংবা যেকোনো বিশেষ অনুষ্ঠানের প্রতিটি
          মুহূর্তকে অসাধারণ করে তুলতে আমরা আছি আপনার পাশে।
          প্রফেশনাল ফটোগ্রাফি ও সিনেমাটোগ্রাফির মাধ্যমে
          তৈরি করুন আজীবনের সুন্দর স্মৃতি।
        </motion.p>

        {/* CTA Button */}
        <motion.div
          className="flex flex-col items-center justify-center gap-3"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <motion.button
            onClick={handleScrollToPricing}
            whileHover={{
              scale: 1.05,
              boxShadow: "0 0 35px rgba(234,179,8,0.3)",
            }}
            whileTap={{ scale: 0.96 }}
            className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-yellow-500 via-amber-400 to-yellow-300 px-7 py-3.5 text-sm font-extrabold text-black shadow-[0_0_25px_rgba(234,179,8,0.15)] transition-all duration-300 sm:px-9 sm:py-4 sm:text-base"
          >
            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />

            <Camera size={18} className="relative z-10" />

            <span className="relative z-10">
              এখনই বুকিং করুন
            </span>

            <motion.div
              className="relative z-10"
              animate={{ x: [0, 4, 0], y: [0, -2, 0] }}
              transition={{
                repeat: Infinity,
                duration: 1.5,
                ease: "easeInOut",
              }}
            >
              <ArrowUpRight size={19} />
            </motion.div>
          </motion.button>

          <p className="flex items-center gap-2 text-xs text-gray-500">
            <Heart size={13} className="fill-red-500 text-red-500" />
            আপনার স্মৃতি আমাদের কাছে বিশেষ
          </p>
        </motion.div>

        {/* Bottom Decoration */}
        <motion.div
          className="mx-auto mt-12 flex max-w-sm items-center justify-center gap-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.7 }}
        >
          <div className="h-px flex-1 bg-gradient-to-r from-transparent to-yellow-500/40" />

          <Sparkles size={16} className="text-yellow-500/70" />

          <div className="h-px flex-1 bg-gradient-to-l from-transparent to-yellow-500/40" />
        </motion.div>

      </motion.div>
    </section>
  );
};

export default CtaSection;
