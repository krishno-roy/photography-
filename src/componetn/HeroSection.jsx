
import React from "react";
import { motion } from "framer-motion";
import backgroundImage from "../assets/background.png";
import mohesImage from "../assets/mohes.png";

import {
  FaCamera,
  FaPhoneAlt,
  FaWhatsapp,
  FaArrowRight,
  FaFilm,
  FaAward,
  FaInstagram,
  FaFacebookF,
  FaYoutube,
} from "react-icons/fa";

import Navbar from "./Navbar";

const HeroSection = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen w-full overflow-hidden bg-[#030914] bg-cover bg-center bg-no-repeat text-white"
      style={{
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* ব্যাকগ্রাউন্ড ভিডিও */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="h-full w-full object-cover"
        >
          <source src="/videos/hero-reel.mp4" type="video/mp4" />
        </video>

        <div className="absolute inset-0 bg-[#030914]/75" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#030914] via-[#030914]/80 to-[#030914]/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#030914] via-transparent to-[#030914]/60" />
      </div>

      {/* ব্যাকগ্রাউন্ড ইফেক্ট */}
      <div className="pointer-events-none absolute inset-0 z-[1]">
        <div className="absolute left-10 top-40 h-32 w-32 rounded-full bg-yellow-400/10 blur-[90px]" />

        <div className="absolute bottom-10 right-20 h-64 w-64 rounded-full bg-blue-500/10 blur-[120px]" />

        <div className="absolute left-8 top-36 grid grid-cols-4 gap-3 opacity-30">
          {Array.from({ length: 16 }).map((_, i) => (
            <span
              key={i}
              className="h-1.5 w-1.5 rounded-full bg-white"
            />
          ))}
        </div>
      </div>

      {/* নেভিগেশন বার */}
      <div className="relative z-50">
        <Navbar />
      </div>

      {/* মূল কনটেন্ট */}
      <div className="relative z-10 mx-auto flex min-h-[calc(100vh-116px)] max-w-[1440px] items-center px-4 pb-10 pt-6 sm:px-8 sm:pb-16 sm:pt-16 lg:px-14">

        <div className="grid w-full grid-cols-1 items-center gap-6 sm:gap-8 lg:grid-cols-12 lg:gap-10">

          {/* আইডি কার্ড */}
          <div className="relative order-1 flex min-h-[440px] items-start justify-center sm:min-h-[540px] lg:order-2 lg:col-span-5 lg:min-h-[650px] lg:justify-end lg:pr-10">

            {/* ঝুলন্ত কার্ড */}
            <motion.div
              initial={{ opacity: 0, y: -25 }}
              animate={{
                opacity: 1,
                y: [0, 5, 0],
              }}
              transition={{
                opacity: { duration: 0.8 },
                y: {
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                },
              }}
              className="relative mt-0 flex w-[min(270px,calc(100vw-3rem))] flex-col items-center sm:w-[320px] lg:w-[360px]"
            >

              {/* উপরের মেটাল হোল্ডার */}
              <div className="relative z-30 flex flex-col items-center">
                <div className="h-7 w-[65px] rounded-t-lg border border-gray-400 bg-gradient-to-b from-gray-100 via-gray-500 to-gray-800 shadow-[0_5px_15px_rgba(0,0,0,0.6)] sm:h-8 sm:w-[70px]" />

                <div className="h-3 w-12 rounded-b-md border-x border-gray-400 bg-gradient-to-r from-gray-500 via-gray-200 to-gray-700" />
              </div>

              {/* মেটাল রিং ও ক্লিপ */}
              <div className="relative z-30 -mt-2 flex h-[55px] w-full flex-col items-center sm:h-[65px]">

                {/* রিং */}
                <div className="absolute top-0 h-9 w-9 rounded-full border-[5px] border-gray-300 bg-gradient-to-br from-gray-100 via-gray-500 to-gray-900 shadow-lg sm:h-10 sm:w-10">
                  <div className="absolute inset-[6px] rounded-full bg-[#050914]" />
                </div>

                {/* ক্লিপ */}
                <div className="absolute bottom-0 flex h-8 w-14 flex-col items-center rounded-b-xl border-[4px] border-gray-300 bg-gradient-to-r from-gray-500 via-gray-200 to-gray-600 shadow-xl sm:h-9 sm:w-16">
                  <div className="mt-1 h-1.5 w-8 rounded-full bg-gray-600" />

                  <div className="mt-1 h-3 w-9 rounded-md border border-gray-500 bg-gradient-to-b from-gray-400 to-gray-800" />
                </div>
              </div>

              {/* আইডি কার্ডের মূল অংশ */}
              <motion.div
                animate={{ rotate: [-0.4, 0.4, -0.4] }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative z-20 -mt-1 w-full overflow-hidden rounded-[25px] border border-yellow-300/80 bg-gradient-to-br from-[#26364e] via-[#101827] to-[#02050a] p-4 shadow-[0_0_25px_rgba(250,204,21,0.18),0_25px_80px_rgba(0,0,0,0.8)] sm:rounded-[30px] sm:p-7 lg:p-8"
              >

                {/* হলুদ বর্ডার গ্লো */}
                <div className="pointer-events-none absolute -inset-[1px] rounded-[25px] border border-yellow-400/40 shadow-[inset_0_0_20px_rgba(250,204,21,0.08)] sm:rounded-[30px]" />

                {/* কার্ডের আলোর ইফেক্ট */}
                <div className="pointer-events-none absolute -right-16 -top-20 h-52 w-52 rounded-full bg-yellow-400/10 blur-3xl" />

                {/* ড্র্যাগ হ্যান্ডেল */}
                <div className="relative mb-4 flex justify-center sm:mb-6">
                  <div className="flex h-4 w-14 items-center justify-center rounded-full border border-white/30 bg-white/10 shadow-inner sm:h-5 sm:w-16">
                    <div className="h-1.5 w-7 rounded-full bg-gradient-to-r from-gray-400 via-white to-gray-400 sm:w-8" />
                  </div>
                </div>

                {/* প্রতিষ্ঠানের ছবি */}
                <div className="relative flex flex-col items-center text-center">
                  <div className="h-36 w-28 overflow-hidden rounded-xl border-[2px] border-yellow-400 bg-yellow-400/10 shadow-[0_0_35px_rgba(250,204,21,0.35)] sm:h-44 sm:w-36 lg:h-50 lg:w-40">
                    <img
                      src={mohesImage}
                      alt="ভিশনফ্রেমস লোগো"
                      className="h-full w-full object-cover object-center"
                    />
                  </div>

                  <h2 className="mt-3 text-xl font-extrabold tracking-tight sm:mt-4 sm:text-2xl lg:text-3xl">
                    MOHESHWAR <span className="text-yellow-400">ROY</span>
                  </h2>

                  <p className="mt-2 text-[9px] font-semibold tracking-[2px] text-gray-300 sm:text-xs sm:tracking-[3px]">
                    ভিডিও প্রোডাকশন স্টুডিও
                  </p>
                </div>

                {/* গোল্ড ডিভাইডার */}
                <div className="my-5 h-px w-full bg-gradient-to-r from-transparent via-yellow-400/80 to-transparent sm:my-7" />

                {/* ফোন নম্বর */}
                <a
                  href="tel:+8801318011367"
                  onPointerDown={(e) => e.stopPropagation()}
                  className="relative flex items-center justify-center gap-2 whitespace-nowrap text-sm font-bold transition hover:text-yellow-400 sm:gap-3 sm:text-xl"
                >
                  <FaPhoneAlt className="shrink-0 text-yellow-400" />
                  +8801318011367
                </a>

                {/* হোয়াটসঅ্যাপ বাটন */}
                <a
                  href="https://wa.me/8801318011367"
                  target="_blank"
                  rel="noopener noreferrer"
                  onPointerDown={(e) => e.stopPropagation()}
                  className="relative mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-yellow-400 px-3 py-3 text-xs font-bold text-black shadow-[0_0_25px_rgba(250,204,21,0.3)] transition duration-300 hover:scale-105 hover:bg-yellow-300 sm:mt-7 sm:gap-3 sm:px-4 sm:py-3.5 sm:text-base"
                >
                  <FaWhatsapp className="text-lg sm:text-xl" />
                  Contact via WhatsApp
                </a>

                {/* কার্ডের নিচের ডিজাইন */}
                <div className="relative mt-5 flex items-center justify-center gap-3 sm:mt-7">
                  <span className="h-px flex-1 bg-white/20" />
                  <FaCamera className="text-sm text-yellow-400" />
                  <span className="h-px flex-1 bg-white/20" />
                </div>

                {/* নিচের গ্লো ইফেক্ট */}
                <div className="pointer-events-none absolute -bottom-16 -left-12 h-32 w-52 rotate-12 rounded-full bg-yellow-400/10 blur-2xl" />

              </motion.div>
            </motion.div>
          </div>

          {/* বাম পাশের কনটেন্ট */}
          <div className="relative z-20 order-2 lg:order-1 lg:col-span-7">

            {/* ব্যাজ */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-yellow-400/40 bg-white/5 px-3 py-2 backdrop-blur-md sm:mb-7 sm:gap-3 sm:px-5 sm:py-2.5"
            >
              <span className="relative flex h-2 w-2 sm:h-2.5 sm:w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-yellow-400 opacity-75" />
                <span className="relative h-2 w-2 rounded-full bg-yellow-400 sm:h-2.5 sm:w-2.5" />
              </span>

              <span className="text-[9px] font-semibold tracking-wider text-gray-200 sm:text-sm">
                পেশাদার ভিডিওগ্রাফি সেবা
              </span>
            </motion.div>

            {/* প্রধান শিরোনাম */}
            <motion.h1
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-3xl text-[32px] font-extrabold leading-[1.15] tracking-tight sm:text-5xl md:text-6xl xl:text-7xl"
            >
              মুহূর্তগুলোকে
              <br />
              রূপ দিন{" "}
              <span className="relative inline-block text-yellow-400">
                অনন্য শিল্পকর্মে
                <span className="absolute -bottom-2 left-0 h-1.5 w-full -rotate-2 rounded-full bg-yellow-400" />
              </span>
            </motion.h1>

            {/* বিবরণ */}
            <motion.p
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.2 }}
              className="mt-5 max-w-xl text-sm leading-7 text-gray-300 sm:mt-8 sm:text-lg sm:leading-8 md:text-xl"
            >
              আমরা আপনার গল্পকে সুন্দর ভিডিওর মাধ্যমে তুলে ধরি, দর্শকদের অনুপ্রাণিত করি এবং আপনার ব্র্যান্ডের পরিচিতি বাড়াতে সাহায্য করি।
            </motion.p>

            {/* বাটনসমূহ */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.3 }}
              className="mt-7 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:gap-4"
            >
              <a
                href="#portfolio"
                className="group inline-flex items-center justify-center gap-3 rounded-full bg-yellow-400 px-6 py-3.5 text-sm font-bold text-black shadow-lg shadow-yellow-400/30 transition duration-300 hover:-translate-y-1 hover:bg-yellow-300 sm:px-8 sm:py-4 sm:text-base"
              >
                <FaFilm />
                আমাদের কাজ দেখুন
                <FaArrowRight className="transition group-hover:translate-x-1" />
              </a>

              <a
                  href="https://wa.me/8801318011367"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-3 rounded-full border border-white/50 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition duration-300 hover:border-yellow-400 hover:bg-yellow-400 hover:text-black sm:px-8 sm:py-4 sm:text-base"
                >
                  যোগাযোগ করুন
                  <FaArrowRight />
              </a>
            </motion.div>

            {/* আমাদের বৈশিষ্ট্য */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.5 }}
              className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-4 sm:mt-12 sm:gap-x-7 sm:gap-y-5"
            >
              <div className="flex items-center gap-2 sm:gap-3">
                <FaFilm className="text-2xl text-yellow-400 sm:text-3xl" />
                <div>
                  <p className="text-xs font-semibold sm:text-sm">সৃজনশীলতা</p>
                  <p className="text-[10px] text-gray-400 sm:text-xs">গল্প বলার কৌশল</p>
                </div>
              </div>

              <div className="hidden h-10 w-px bg-white/30 sm:block" />

              <div className="flex items-center gap-2 sm:gap-3">
                <FaCamera className="text-2xl text-yellow-400 sm:text-3xl" />
                <div>
                  <p className="text-xs font-semibold sm:text-sm">উন্নত মান</p>
                  <p className="text-[10px] text-gray-400 sm:text-xs">ভিডিও নির্মাণ</p>
                </div>
              </div>

              <div className="hidden h-10 w-px bg-white/30 sm:block" />

              <div className="flex items-center gap-2 sm:gap-3">
                <FaAward className="text-2xl text-yellow-400 sm:text-3xl" />
                <div>
                  <p className="text-xs font-semibold sm:text-sm">পেশাদার</p>
                  <p className="text-[10px] text-gray-400 sm:text-xs">সেবাসমূহ</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* স্ক্রল করে আরও দেখুন */}
      <a
        href="#portfolio"
        className="absolute bottom-5 left-1/2 z-20 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs text-gray-300 transition hover:text-yellow-400 md:flex"
      >
        <span>আরও দেখতে নিচে স্ক্রল করুন</span>
        <span className="animate-bounce text-xl">↓</span>
      </a>

      {/* সামাজিক যোগাযোগমাধ্যম */}
      <div className="absolute bottom-7 right-8 z-20 hidden items-center gap-5 text-gray-400 lg:flex">
        <a href="#" aria-label="Instagram" className="transition hover:text-yellow-400">
          <FaInstagram />
        </a>

        <a href="#" aria-label="Facebook" className="transition hover:text-yellow-400">
          <FaFacebookF />
        </a>

        <a href="#" aria-label="YouTube" className="transition hover:text-yellow-400">
          <FaYoutube />
        </a>
      </div>

    </section>
  );
};

export default HeroSection;
