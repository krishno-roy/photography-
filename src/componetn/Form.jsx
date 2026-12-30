
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const slides = [
  {
    image:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1400&q=90",
    title: "Capture Your",
    highlight: "Special Day",
    last: "Forever",
    description:
      "We turn precious moments into timeless memories with professional wedding photography & cinematic videography.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=1400&q=90",
    title: "Every Moment",
    highlight: "Tells A Story",
    last: "Beautifully",
    description:
      "From emotional ceremonies to joyful celebrations, we capture every beautiful detail of your wedding day.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1400&q=90",
    title: "Celebrate Your",
    highlight: "Love Story",
    last: "With Us",
    description:
      "Our cinematic wedding films preserve your emotions, laughter and unforgettable memories forever.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1591604466107-ec97de577aff?auto=format&fit=crop&w=1400&q=90",
    title: "Your Dream",
    highlight: "Wedding Day",
    last: "Our Passion",
    description:
      "Creative photography, artistic portraits and premium storytelling for the most special day of your life.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1465495976277-4387d4b0e4a6?auto=format&fit=crop&w=1400&q=90",
    title: "Memories That",
    highlight: "Last Forever",
    last: "And Beyond",
    description:
      "Let us transform your once-in-a-lifetime moments into timeless photographs you will treasure forever.",
  },
];

const textContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
};

const textItem = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const Form = () => {
  const [active, setActive] = useState(0);

  const nextSlide = () => {
    setActive((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setActive((prev) => (prev - 1 + slides.length) % slides.length);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const current = slides[active];

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#030914] px-4 py-7 text-white sm:px-6 sm:py-9 lg:px-10 lg:py-10"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute -left-40 -top-40 h-72 w-72 rounded-full bg-blue-600/20 blur-[110px]" />
      <div className="pointer-events-none absolute -right-32 top-0 h-72 w-72 rounded-full bg-pink-600/20 blur-[110px]" />
      <div className="pointer-events-none absolute -bottom-40 right-20 h-72 w-72 rounded-full bg-blue-600/20 blur-[110px]" />

      <div className="relative mx-auto grid max-w-[1400px] items-center gap-8 lg:grid-cols-2 lg:gap-12">

        {/* LEFT SIDE - IMAGE */}
        <motion.div
          initial={{ opacity: 0, x: -35 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="order-1 min-w-0"
        >
          {/* Main Image */}
          <div className="group relative">
            <div className="absolute -inset-1 rounded-[24px] bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 opacity-70 blur-md" />

            <div className="relative h-[220px] overflow-hidden rounded-[22px] border-2 border-white/80 sm:h-[320px] md:h-[350px] lg:h-[360px] xl:h-[410px]">

              <AnimatePresence mode="sync">
                <motion.img
                  key={current.image}
                  src={current.image}
                  alt="Wedding photography"
                  initial={{ opacity: 0, scale: 1.08 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.8 }}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </AnimatePresence>

              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />

              {/* Previous */}
              <button
                onClick={prevSlide}
                aria-label="Previous image"
                className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/70 bg-black/50 text-2xl transition hover:bg-yellow-400 hover:text-black sm:left-5 sm:h-11 sm:w-11"
              >
                ‹
              </button>

              {/* Next */}
              <button
                onClick={nextSlide}
                aria-label="Next image"
                className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/70 bg-black/50 text-2xl transition hover:bg-yellow-400 hover:text-black sm:right-5 sm:h-11 sm:w-11"
              >
                ›
              </button>

              {/* Counter */}
              <div className="absolute bottom-3 right-4 rounded-full border border-white/30 bg-black/50 px-3 py-1.5 text-xs font-semibold backdrop-blur-md">
                0{active + 1} / 0{slides.length}
              </div>
            </div>
          </div>

          {/* Thumbnails */}
          <div className="mt-4 grid grid-cols-5 gap-2 sm:gap-3">
            {slides.map((slide, index) => (
              <button
                key={index}
                onClick={() => setActive(index)}
                aria-label={`Show image ${index + 1}`}
                className={`relative h-[43px] overflow-hidden rounded-lg border-2 transition-all duration-300 sm:h-[65px] md:h-[70px] lg:h-[65px] xl:h-[75px] ${
                  active === index
                    ? "scale-105 border-yellow-400 shadow-lg shadow-yellow-400/30"
                    : "border-white/20 opacity-65 hover:border-orange-400 hover:opacity-100"
                }`}
              >
                <img
                  src={slide.image}
                  alt={`Wedding thumbnail ${index + 1}`}
                  className="h-full w-full object-cover"
                />
              </button>
            ))}
          </div>

          {/* Dots */}
          <div className="mt-3 flex justify-center gap-2">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => setActive(index)}
                aria-label={`Go to slide ${index + 1}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  active === index
                    ? "w-8 bg-gradient-to-r from-yellow-400 to-red-500"
                    : "w-4 bg-gray-500 hover:bg-yellow-400"
                }`}
              />
            ))}
          </div>
        </motion.div>

        {/* RIGHT SIDE - TEXT */}
        <div className="order-2 min-w-0">

          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-yellow-400/80 px-4 py-2"
          >
            <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-yellow-400 shadow-[0_0_12px_#facc15]" />

            <span className="text-xs font-semibold sm:text-sm">
              Wedding Photography & Videography
            </span>
          </motion.div>

          {/* Animated Heading and Description */}
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              variants={textContainer}
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0, y: -12 }}
            >
              <motion.h1
                variants={textItem}
                className="text-[32px] font-black leading-[1.08] tracking-tight sm:text-5xl md:text-5xl lg:text-[50px] xl:text-[58px]"
              >
                {current.title}
                <br />

                <motion.span
                  className="inline-block bg-gradient-to-r from-yellow-300 via-orange-400 to-red-500 bg-clip-text text-transparent"
                  animate={{
                    backgroundPosition: [
                      "0% 50%",
                      "100% 50%",
                      "0% 50%",
                    ],
                  }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  style={{ backgroundSize: "200% 200%" }}
                >
                  {current.highlight}
                </motion.span>

                <br />

                {current.last}
              </motion.h1>

              {/* Underline */}
              <motion.div
                variants={textItem}
                className="ml-2 mt-2 h-1.5 w-32 -rotate-2 rounded-full bg-gradient-to-r from-yellow-300 to-red-500"
              />

              {/* Description */}
              <motion.p
                variants={textItem}
                className="mt-4 max-w-lg text-sm leading-6 text-gray-300 sm:text-base sm:leading-7"
              >
                {current.description}
              </motion.p>
            </motion.div>
          </AnimatePresence>

          {/* Features */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={textContainer}
            className="mt-6 grid grid-cols-3 divide-x divide-gray-600"
          >
            {[
              { icon: "📸", title: "Cinematic", sub: "Films" },
              { icon: "▧", title: "Stunning", sub: "Photography" },
              { icon: "◇", title: "Premium", sub: "Quality" },
            ].map((item, index) => (
              <motion.div
                key={index}
                variants={textItem}
                className={`flex items-center gap-2 ${
                  index === 0
                    ? "pr-2 sm:pr-4"
                    : index === 1
                    ? "px-2 sm:px-4"
                    : "pl-2 sm:pl-4"
                }`}
              >
                <span className="text-2xl text-yellow-400">
                  {item.icon}
                </span>

                <span className="text-[11px] font-semibold sm:text-sm">
                  {item.title}
                  <br />
                  {item.sub}
                </span>
              </motion.div>
            ))}
          </motion.div>

          {/* Reviews */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="mt-6 flex flex-wrap items-center gap-3"
          >
            <div className="flex -space-x-3">
              {slides.map((slide, index) => (
                <img
                  key={index}
                  src={slide.image}
                  alt="Wedding couple"
                  className="h-10 w-10 rounded-full border-2 border-white object-cover sm:h-11 sm:w-11"
                />
              ))}
            </div>

            <div>
              <div className="flex gap-0.5 text-lg text-yellow-400">
                ★★★★★
              </div>

              <p className="text-xs text-gray-300 sm:text-sm">
                Trusted by 1K+ Happy Couples
              </p>
            </div>
          </motion.div>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="mt-6 flex flex-wrap gap-3"
          >
            <a
              href="#booking"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 px-5 py-3 text-sm font-bold text-black shadow-lg shadow-yellow-500/20 transition duration-300 hover:-translate-y-1 hover:shadow-yellow-500/40"
            >
              <span>▦</span>
              Book Your Date
              <span className="text-lg transition-transform group-hover:translate-x-1">
                →
              </span>
            </a>

            <a
              href="#portfolio"
              className="inline-flex items-center gap-2 rounded-full border border-white/80 px-5 py-3 text-sm font-bold transition duration-300 hover:border-yellow-400 hover:bg-yellow-400 hover:text-black"
            >
              <span>▶</span>
              Watch Our Work
            </a>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Form;
