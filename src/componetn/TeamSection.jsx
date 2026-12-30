
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

const members = [
  {
    name: "Michael Steward",
    role: "Creative Director",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=900",
  },
  {
    name: "Sarah Williams",
    role: "Lead Photographer",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=900",
  },
  {
    name: "David Anderson",
    role: "Wedding Photographer",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=900",
  },
  {
    name: "Emma Johnson",
    role: "Creative Designer",
    image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=900",
  },
  {
    name: "James Wilson",
    role: "Video Director",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=900",
  },
];

const TeamSection = () => {
  const [active, setActive] = useState(0);

  const next = () => {
    setActive((prev) => (prev + 1) % members.length);
  };

  const prev = () => {
    setActive((prev) => (prev - 1 + members.length) % members.length);
  };

  const getMember = (offset) =>
    members[(active + offset + members.length) % members.length];

  const cardPositions = [
    {
      offset: -2,
      className:
        "left-[2%] md:left-[8%] w-[100px] sm:w-[130px] md:w-[155px] h-[140px] sm:h-[180px] md:h-[215px] z-10",
    },
    {
      offset: -1,
      className:
        "left-[12%] md:left-[21%] w-[120px] sm:w-[155px] md:w-[185px] h-[170px] sm:h-[215px] md:h-[255px] z-20",
    },
    {
      offset: 1,
      className:
        "right-[12%] md:right-[21%] w-[120px] sm:w-[155px] md:w-[185px] h-[170px] sm:h-[215px] md:h-[255px] z-20",
    },
    {
      offset: 2,
      className:
        "right-[2%] md:right-[8%] w-[100px] sm:w-[130px] md:w-[155px] h-[140px] sm:h-[180px] md:h-[215px] z-10",
    },
  ];

  return (
    <section
      id="team"
      className="relative w-full min-h-[850px] md:min-h-[1000px]
      overflow-hidden bg-black flex items-center justify-center
      py-20 md:py-24"
    >

      {/* ================= BACKGROUND LIGHTING ================= */}

      <div className="absolute inset-0 overflow-hidden pointer-events-none">

        {/* Yellow Light */}
        <div
          className="absolute top-[10%] left-[-200px]
          w-[550px] h-[550px] rounded-full
          bg-yellow-500/20 blur-[160px]"
        />

        {/* Red Light */}
        <div
          className="absolute top-[10%] right-[-200px]
          w-[550px] h-[550px] rounded-full
          bg-red-600/20 blur-[160px]"
        />

        {/* Center Orange Glow */}
        <div
          className="absolute top-[35%] left-1/2
          -translate-x-1/2
          w-[600px] h-[500px] rounded-full
          bg-orange-500/10 blur-[150px]"
        />

        {/* Bottom Red Glow */}
        <div
          className="absolute bottom-[-200px] left-1/2
          -translate-x-1/2
          w-[750px] h-[400px] rounded-full
          bg-red-700/10 blur-[160px]"
        />

        {/* Black Gradient */}
        <div
          className="absolute inset-0
          bg-gradient-to-b from-black/20
          via-transparent to-black/80"
        />

      </div>

      {/* ================= MAIN CONTENT ================= */}

      <div className="relative z-10 w-full max-w-7xl mx-auto px-3 sm:px-5">

        {/* Heading */}
        <div className="text-center mb-10 md:mb-14">

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-yellow-500 uppercase
            tracking-[5px] text-[10px] md:text-xs
            font-semibold mb-3"
          >
            Meet Our Professionals
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-4xl sm:text-5xl md:text-7xl
            font-black uppercase tracking-[3px] md:tracking-[7px]
            bg-gradient-to-r from-yellow-300
            via-yellow-500 to-red-600
            bg-clip-text text-transparent
            drop-shadow-[0_0_25px_rgba(255,140,0,0.3)]"
          >
            OUR TEAM
          </motion.h2>

          <div
            className="w-24 h-[3px] mx-auto mt-5
            bg-gradient-to-r from-yellow-400 to-red-600
            rounded-full shadow-[0_0_15px_rgba(255,120,0,0.6)]"
          />

        </div>

        {/* ================= SLIDER ================= */}

        <div className="relative max-w-[1150px] mx-auto">

          {/* Left Arrow */}
          <button
            onClick={prev}
            aria-label="Previous member"
            className="absolute left-0 md:left-2
            top-[43%] -translate-y-1/2 z-50
            w-9 h-11 md:w-12 md:h-12
            flex items-center justify-center
            bg-white/10 backdrop-blur-md
            border border-yellow-500/30
            text-yellow-400 rounded-sm
            transition-all duration-300
            hover:bg-gradient-to-r hover:from-yellow-400
            hover:to-red-600 hover:text-white
            hover:shadow-[0_0_25px_rgba(255,100,0,0.5)]"
          >
            <FaChevronLeft size={15} />
          </button>

          {/* Right Arrow */}
          <button
            onClick={next}
            aria-label="Next member"
            className="absolute right-0 md:right-2
            top-[43%] -translate-y-1/2 z-50
            w-9 h-11 md:w-12 md:h-12
            flex items-center justify-center
            bg-white/10 backdrop-blur-md
            border border-red-500/30
            text-red-400 rounded-sm
            transition-all duration-300
            hover:bg-gradient-to-r hover:from-yellow-400
            hover:to-red-600 hover:text-white
            hover:shadow-[0_0_25px_rgba(255,100,0,0.5)]"
          >
            <FaChevronRight size={15} />
          </button>

          {/* Image Gallery */}
          <div
            className="relative h-[390px] sm:h-[470px]
            md:h-[560px] flex items-center justify-center"
          >

            {/* Side Images */}
            {cardPositions.map((card) => {
              const member = getMember(card.offset);

              return (
                <motion.div
                  key={`${active}-${card.offset}`}
                  initial={{ opacity: 0, scale: 0.75 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                  onClick={card.offset < 0 ? prev : next}
                  className={`absolute top-1/2
                  -translate-y-1/2 ${card.className}
                  rounded-xl overflow-hidden
                  border border-white/20
                  shadow-[0_15px_45px_rgba(0,0,0,0.8)]
                  cursor-pointer group`}
                >

                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover
                    grayscale transition-all duration-700
                    group-hover:grayscale-0
                    group-hover:scale-110"
                  />

                  <div
                    className="absolute inset-0
                    bg-gradient-to-t from-red-950/70
                    via-black/10 to-yellow-500/10
                    group-hover:from-red-600/40
                    group-hover:to-yellow-400/20
                    transition-all duration-500"
                  />

                  <div
                    className="absolute bottom-0 left-0 w-full h-[4px]
                    bg-gradient-to-r from-yellow-400 to-red-600
                    opacity-70 group-hover:opacity-100"
                  />

                </motion.div>
              );
            })}

            {/* Center Lighting Glow */}
            <div
              className="absolute left-1/2 top-1/2
              -translate-x-1/2 -translate-y-1/2
              w-[350px] sm:w-[430px] md:w-[520px]
              h-[420px] sm:h-[480px] md:h-[550px]
              rounded-full bg-gradient-to-r
              from-yellow-500/25 to-red-600/25
              blur-[90px] pointer-events-none"
            />

            {/* Center Image */}
            <AnimatePresence mode="wait">

              <motion.div
                key={active}
                initial={{
                  opacity: 0,
                  scale: 0.85,
                  y: 20,
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  y: 0,
                }}
                exit={{
                  opacity: 0,
                  scale: 0.85,
                }}
                transition={{ duration: 0.55 }}
                className="relative z-30
                w-[230px] sm:w-[280px] md:w-[340px] lg:w-[360px]
                h-[300px] sm:h-[360px] md:h-[430px] lg:h-[450px]
                rounded-xl overflow-hidden
                border border-white/40
                shadow-[0_20px_80px_rgba(0,0,0,0.8)]
                group"
              >

                <img
                  src={members[active].image}
                  alt={members[active].name}
                  className="w-full h-full object-cover
                  transition-transform duration-700
                  group-hover:scale-110"
                />

                {/* Image Overlay */}
                <div
                  className="absolute inset-0
                  bg-gradient-to-t
                  from-black/60 via-transparent to-yellow-500/10
                  group-hover:from-red-950/50
                  group-hover:to-yellow-500/20
                  transition-all duration-500"
                />

                {/* Bottom Gradient */}
                <div
                  className="absolute bottom-0 left-0 w-full h-[5px]
                  bg-gradient-to-r
                  from-yellow-300 via-orange-500 to-red-600
                  shadow-[0_0_20px_rgba(255,100,0,0.8)]"
                />

              </motion.div>

            </AnimatePresence>

          </div>

          {/* ================= NAME & DESIGNATION ================= */}

          <AnimatePresence mode="wait">

            <motion.div
              key={`info-${active}`}
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.5 }}
              className="relative z-40 text-center
              mt-[-5px] pb-5"
            >

              {/* Background Shadow Text */}
              <div
                aria-hidden="true"
                className="absolute left-1/2
                -translate-x-1/2 top-[-35px]
                whitespace-nowrap
                text-[42px] sm:text-[55px] md:text-[75px]
                font-black uppercase tracking-wider
                text-white/[0.055] blur-[3px]
                pointer-events-none select-none"
              >
                {members[active].name}
              </div>

              {/* Member Name */}
              <h3
                className="relative z-10
                text-white text-2xl sm:text-3xl md:text-[34px]
                font-extrabold tracking-wide
                drop-shadow-[0_5px_15px_rgba(255,255,255,0.15)]
                [text-shadow:0_0_20px_rgba(255,180,0,0.3)]"
              >
                {members[active].name}
              </h3>

              {/* Designation */}
              <p
                className="relative z-10 mt-2
                text-[10px] sm:text-xs md:text-[12px]
                uppercase tracking-[4px]
                font-semibold
                bg-gradient-to-r from-yellow-300
                via-yellow-500 to-red-500
                bg-clip-text text-transparent"
              >
                {members[active].role}
              </p>

              {/* Decorative Line */}
              <div
                className="w-24 h-[2px] mx-auto mt-4
                rounded-full
                bg-gradient-to-r from-yellow-400 to-red-600
                shadow-[0_0_20px_rgba(255,100,0,0.7)]"
              />

            </motion.div>

          </AnimatePresence>

        </div>
      </div>

    </section>
  );
};

export default TeamSection;
