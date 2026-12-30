
import React from "react";
import { motion } from "framer-motion";
import AboutBg from "../assets/about.png";

const AboutSection = () => {
  return (
    <section className="relative w-full overflow-hidden bg-[#05070c]">

      {/* ================= DESKTOP VIEW ================= */}
      <div className="hidden md:flex relative min-h-[620px] lg:min-h-[680px] items-center">

        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src={AboutBg}
            alt="Professional Videographer"
            className="w-full h-full object-cover object-center"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-[#05070c] via-[#05070c]/80 to-transparent" />
          <div className="absolute inset-0 bg-black/20" />
        </div>

        {/* Desktop Content */}
        <div className="relative z-10 w-full max-w-[1600px] mx-auto px-8 lg:px-16 py-20">

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-[700px]"
          >

            <div className="flex items-center gap-5 mb-6">
              <span className="w-14 h-[5px] bg-yellow-400" />
              <span className="text-white text-sm font-bold tracking-[5px]">
                ABOUT US
              </span>
            </div>

            <h2 className="text-white font-black uppercase leading-[1] tracking-tight text-5xl lg:text-[72px]">
              WE ARE
              <br />
              PROFESSIONAL
              <br />
              <span className="text-yellow-400">
                VIDEOGRAPHERS
              </span>
            </h2>

            <p className="mt-6 max-w-[620px] text-gray-300 text-base lg:text-lg leading-relaxed font-medium">
              We turn ideas into powerful visuals. From concept to
              creation, we craft compelling videos that tell your story
              and grow your brand.
            </p>

            <div className="flex flex-wrap items-center gap-6 mt-9">

              <a
                href="#services"
                className="group flex items-center gap-4 bg-yellow-400 hover:bg-yellow-300 text-black px-7 py-4 rounded-full font-bold text-base transition-all duration-300 hover:scale-105 shadow-lg shadow-yellow-400/20"
              >
                Our Services
                <span className="text-xl group-hover:translate-x-2 transition-transform">
                  →
                </span>
              </a>

              <a
                href="#showreel"
                className="flex items-center gap-4 text-white group"
              >
                <span className="w-16 h-16 rounded-full border-2 border-white/80 flex items-center justify-center group-hover:bg-yellow-400 group-hover:border-yellow-400 group-hover:text-black transition-all duration-300">
                  <span className="text-xl ml-1">▶</span>
                </span>

                <span className="text-base font-bold whitespace-nowrap">
                  Watch Our Showreel
                </span>
              </a>

            </div>
          </motion.div>
        </div>
      </div>


      {/* ================= MOBILE VIEW ================= */}
      <div className="md:hidden flex flex-col">

        {/* Top Image */}
        <motion.div
          initial={{ opacity: 0, y: -25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative w-full h-[280px] sm:h-[350px] overflow-hidden"
        >
          <img
            src={AboutBg}
            alt="Professional Videographer"
            className="w-full h-full object-cover object-center"
          />

          {/* Image Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#05070c] via-transparent to-black/10" />
        </motion.div>


        {/* Mobile Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative z-10 px-6 sm:px-10 pt-2 pb-14 -mt-2"
        >

          {/* About Label */}
          <div className="flex items-center gap-4 mb-5">
            <span className="w-11 h-[4px] bg-yellow-400" />

            <span className="text-white text-xs font-bold tracking-[4px]">
              ABOUT US
            </span>
          </div>


          {/* Heading */}
          <h2 className="text-white font-black uppercase leading-[1.05] tracking-tight text-[37px] sm:text-5xl">
            WE ARE
            <br />
            PROFESSIONAL
            <br />
            <span className="text-yellow-400">
              VIDEOGRAPHERS
            </span>
          </h2>


          {/* Description */}
          <p className="mt-5 text-gray-300 text-sm sm:text-base leading-relaxed font-medium max-w-[550px]">
            We turn ideas into powerful visuals. From concept to
            creation, we craft compelling videos that tell your story
            and grow your brand.
          </p>


          {/* Mobile Buttons */}
          <div className="flex flex-col xs:flex-row sm:flex-row items-start sm:items-center gap-5 mt-7">

            <a
              href="#services"
              className="group flex items-center justify-center gap-4 bg-yellow-400 hover:bg-yellow-300 text-black px-7 py-4 rounded-full font-bold text-sm sm:text-base transition-all duration-300 shadow-lg shadow-yellow-400/20"
            >
              Our Services

              <span className="text-xl group-hover:translate-x-2 transition-transform">
                →
              </span>
            </a>


            <a
              href="#showreel"
              className="flex items-center gap-3 text-white group"
            >
              <span className="w-12 h-12 rounded-full border-2 border-white/80 flex items-center justify-center group-hover:bg-yellow-400 group-hover:border-yellow-400 group-hover:text-black transition-all duration-300">
                <span className="text-base ml-1">▶</span>
              </span>

              <span className="text-sm font-bold whitespace-nowrap">
                Watch Our Showreel
              </span>
            </a>

          </div>

        </motion.div>
      </div>

    </section>
  );
};

export default AboutSection;
