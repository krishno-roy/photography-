
import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  FaChevronLeft,
  FaChevronRight,
  FaFacebookF,
  FaArrowRight,
} from "react-icons/fa";

const galleryImages = [
  {
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?w=1000",
    title: "Wedding Photography",
  },
  {
    image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=1000",
    title: "Wedding Ceremony",
  },
  {
    image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=1000",
    title: "Beautiful Moments",
  },
  {
    image: "https://images.unsplash.com/photo-1537633552985-df8429e8048b?w=1000",
    title: "Wedding Decoration",
  },
  {
    image: "https://images.unsplash.com/photo-1465495976277-4387d4b0e4a6?w=1000",
    title: "Couple Photography",
  },
  {
    image: "https://images.unsplash.com/photo-1507504031003-b417219a0fde?w=1000",
    title: "Special Events",
  },
  {
    image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=1000",
    title: "Wedding Stories",
  },
];

const FACEBOOK_LINK = "https://www.facebook.com/YOUR_PAGE";

const ServicesSection = () => {
  const [activeIndex, setActiveIndex] = useState(2);

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % galleryImages.length);
  };

  const prevSlide = () => {
    setActiveIndex(
      (prev) => (prev - 1 + galleryImages.length) % galleryImages.length
    );
  };

  const getPosition = (index) => {
    let position = index - activeIndex;

    if (position > galleryImages.length / 2) {
      position -= galleryImages.length;
    }

    if (position < -galleryImages.length / 2) {
      position += galleryImages.length;
    }

    return position;
  };

  // Smooth 3D animation settings
  const slideTransition = {
    type: "spring",
    stiffness: 110,
    damping: 24,
    mass: 0.7,
  };

  return (
    <section className="relative overflow-hidden bg-[#080808] py-16 sm:py-20 md:py-24">

      {/* Animated Background Lighting */}

      <div className="pointer-events-none absolute inset-0 overflow-hidden">

        {/* Center Red Glow */}
        <motion.div
          animate={{
            opacity: [0.12, 0.28, 0.12],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute left-1/2 top-1/2 h-[500px] w-[500px]
          -translate-x-1/2 -translate-y-1/2 rounded-full
          bg-red-600/20 blur-[140px]"
        />

        {/* Left Red Glow */}
        <motion.div
          animate={{
            x: [0, 50, 0],
            opacity: [0.1, 0.25, 0.1],
          }}
          transition={{
            duration: 9,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -left-40 top-1/4 h-96 w-96
          rounded-full bg-red-600/20 blur-[130px]"
        />

        {/* Right Yellow Glow */}
        <motion.div
          animate={{
            x: [0, -50, 0],
            opacity: [0.12, 0.3, 0.12],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -right-40 bottom-0 h-96 w-96
          rounded-full bg-yellow-500/20 blur-[130px]"
        />

        {/* Soft Background Gradient */}
        <div
          className="absolute inset-0
          bg-[radial-gradient(ellipse_at_center,rgba(150,40,15,0.12),transparent_70%)]"
        />

      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5">

        {/* Heading */}
        <div className="mb-12 text-center md:mb-16">

          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-4 block text-xs font-bold tracking-[0.5em] text-yellow-500"
          >
            GALLERY
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3 }}
            className="text-3xl font-light uppercase tracking-wider text-white sm:text-4xl md:text-5xl"
          >
            OUR PREVIOUS{" "}
            <span className="bg-gradient-to-r from-red-500 via-yellow-400 to-red-500 bg-clip-text font-serif italic text-transparent">
              WORK SAMPLE
            </span>
          </motion.h2>

          <div className="mx-auto mt-5 h-[2px] w-20 bg-gradient-to-r from-red-600 to-yellow-400" />

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-gray-400">
            A collection of beautiful moments, unforgettable celebrations
            and timeless memories captured through our lens.
          </p>

        </div>

        {/* 3D Gallery */}
        <div className="relative mx-auto flex h-[340px] w-full max-w-5xl items-center justify-center sm:h-[430px] md:h-[490px]">

          {/* Floor Shadow */}
          <div className="absolute bottom-0 left-1/2 h-20 w-[65%] -translate-x-1/2 rounded-[50%] bg-black blur-2xl" />

          <div
            className="relative h-full w-full"
            style={{
              perspective: "1400px",
              transformStyle: "preserve-3d",
            }}
          >

            {galleryImages.map((item, index) => {
              const position = getPosition(index);
              const isActive = position === 0;

              if (Math.abs(position) > 2) return null;

              return (
                <motion.div
                  key={index}
                  initial={false}
                  animate={{
                    x: `${position * 75}%`,
                    rotateY: position * -38,
                    scale: isActive ? 1 : 0.82,
                    opacity: Math.abs(position) > 1 ? 0.65 : 1,
                    zIndex: 10 - Math.abs(position),
                  }}
                  transition={{
                    x: slideTransition,
                    rotateY: slideTransition,
                    scale: slideTransition,
                    opacity: {
                      duration: 0.3,
                      ease: "easeInOut",
                    },
                  }}
                  whileHover={{
                    y: -8,
                    transition: { duration: 0.35 },
                  }}
                  onClick={() => setActiveIndex(index)}
                  className="absolute left-1/2 top-1/2 h-[76%] w-[48%] -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-all duration-500 hover:brightness-110 hover:drop-shadow-[0_0_18px_rgba(255,190,0,0.5)] sm:w-[38%] md:w-[31%]"
                  style={{
                    transformStyle: "preserve-3d",
                    transformOrigin: "center center",
                    willChange: "transform",
                  }}
                >

                  {/* Gradient Border */}
                  <div
                    className={`h-full w-full rounded-sm bg-gradient-to-br from-red-600 via-yellow-400 to-red-600 p-[2px] transition-all duration-500 hover:shadow-[0_0_20px_rgba(255,0,0,0.5),0_0_40px_rgba(255,190,0,0.4),0_25px_55px_rgba(0,0,0,0.8)] ${
                      isActive
                        ? "shadow-[0_0_15px_rgba(255,60,0,0.35),0_0_35px_rgba(255,190,0,0.22),0_25px_55px_rgba(0,0,0,0.8)]"
                        : "shadow-[0_0_12px_rgba(255,80,0,0.2),0_15px_35px_rgba(0,0,0,0.8)]"
                    }`}
                  >

                    <div className="relative h-full w-full overflow-hidden bg-black">

                      <img
                        src={item.image}
                        alt={item.title}
                        loading="lazy"
                        draggable="false"
                        className="h-full w-full object-cover transition-transform duration-700 ease-out hover:scale-110"
                      />

                      {/* Image Lighting */}
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/10 transition-opacity duration-500 hover:opacity-70" />

                      {/* Active Image Details */}
                      {isActive && (
                        <motion.div
                          initial={{ opacity: 0, y: 15 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.5 }}
                          className="absolute bottom-0 left-0 w-full p-3 text-center sm:p-5"
                        >
                          <span className="text-[9px] font-semibold tracking-[0.3em] text-yellow-400 sm:text-xs">
                            OUR PORTFOLIO
                          </span>

                          <h3 className="mt-2 text-xs font-semibold uppercase tracking-wider text-white sm:text-base">
                            {item.title}
                          </h3>
                        </motion.div>
                      )}

                      {!isActive && (
                        <div className="pointer-events-none absolute inset-0 bg-black/25" />
                      )}

                    </div>
                  </div>

                </motion.div>
              );
            })}

          </div>

          {/* Previous Button */}
          <button
            onClick={prevSlide}
            aria-label="Previous image"
            className="absolute left-0 z-30 flex h-10 w-10 items-center justify-center rounded-full border border-red-500/60 bg-black/80 text-white shadow-[0_0_15px_rgba(255,0,0,0.2)] transition-all duration-300 hover:scale-110 hover:border-yellow-400 hover:bg-gradient-to-r hover:from-red-600 hover:to-yellow-500 sm:left-4 sm:h-12 sm:w-12"
          >
            <FaChevronLeft size={14} />
          </button>

          {/* Next Button */}
          <button
            onClick={nextSlide}
            aria-label="Next image"
            className="absolute right-0 z-30 flex h-10 w-10 items-center justify-center rounded-full border border-yellow-500/60 bg-black/80 text-white shadow-[0_0_15px_rgba(255,180,0,0.2)] transition-all duration-300 hover:scale-110 hover:border-red-400 hover:bg-gradient-to-r hover:from-red-600 hover:to-yellow-500 sm:right-4 sm:h-12 sm:w-12"
          >
            <FaChevronRight size={14} />
          </button>

        </div>

        {/* Pagination */}
        <div className="mt-7 flex items-center justify-center gap-2">

          {galleryImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              aria-label={`Go to image ${index + 1}`}
              className={`h-[3px] rounded-full transition-all duration-500 ${
                activeIndex === index
                  ? "w-10 bg-gradient-to-r from-red-500 to-yellow-400 shadow-[0_0_8px_rgba(255,180,0,0.6)]"
                  : "w-4 bg-white/30 hover:bg-yellow-500"
              }`}
            />
          ))}

        </div>

        {/* Facebook More Button */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-12 flex justify-center"
        >

          <motion.a
            href={FACEBOOK_LINK}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.06, y: -3 }}
            whileTap={{ scale: 0.96 }}
            className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-gradient-to-r from-red-600 via-red-500 to-yellow-500 px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-white shadow-[0_5px_25px_rgba(255,50,0,0.3)] transition-all duration-300 hover:shadow-[0_5px_35px_rgba(255,180,0,0.5)] sm:px-9"
          >

            <FaFacebookF className="text-lg transition-transform duration-300 group-hover:rotate-12" />

            <span>MORE ON FACEBOOK</span>

            <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-2" />

          </motion.a>

        </motion.div>

        {/* Bottom Text */}
        <p className="mt-7 text-center text-[9px] tracking-[0.35em] text-gray-500 sm:text-xs">
          EVERY FRAME TELLS A BEAUTIFUL STORY
        </p>

      </div>
    </section>
  );
};

export default ServicesSection;
