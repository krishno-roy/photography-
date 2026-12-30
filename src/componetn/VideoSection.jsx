
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaPlay,
  FaChevronLeft,
  FaChevronRight,
  FaPlus,
  FaMinus,
} from "react-icons/fa";

// ================= VIDEO DATA =================

const videos = [
  {
    title: "Forever Together",
    category: "WEDDING CINEMATOGRAPHY",
    description: "Beautiful moments captured for a lifetime.",
    url: "https://www.youtube.com/watch?v=ScMzIvxBSi4",
  },
  {
    title: "A Beautiful Love Story",
    category: "PRE WEDDING FILM",
    description: "Every love story deserves a beautiful film.",
    url: "https://www.youtube.com/watch?v=ysz5S6PUM-U",
  },
  {
    title: "Luxury Celebration",
    category: "EVENT CINEMATOGRAPHY",
    description: "Capturing every unforgettable celebration.",
    url: "https://www.youtube.com/watch?v=aqz-KE-bpKQ",
  },
  {
    title: "Special Memories",
    category: "CINEMATIC FILM",
    description: "A cinematic journey of special moments.",
    url: "https://www.youtube.com/watch?v=jfKfPfyJRdk",
  },
  {
    title: "Wedding Highlights",
    category: "WEDDING FILM",
    description: "The magic of a beautiful wedding day.",
    url: "https://www.youtube.com/watch?v=ScMzIvxBSi4",
  },
  {
    title: "Wedding Cinematic",
    category: "WEDDING FILM",
    description: "Beautiful wedding memories.",
    url: "https://www.youtube.com/watch?v=ysz5S6PUM-U",
  },
  {
    title: "Couple Memories",
    category: "PRE WEDDING",
    description: "A beautiful love story.",
    url: "https://www.youtube.com/watch?v=aqz-KE-bpKQ",
  },
  {
    title: "Event Highlights",
    category: "EVENT FILM",
    description: "Unforgettable event moments.",
    url: "https://www.youtube.com/watch?v=jfKfPfyJRdk",
  },
];

// ================= VIDEO HELPERS =================

const getYouTubeId = (url) => {
  try {
    const parsed = new URL(url);

    if (parsed.hostname.includes("youtu.be")) {
      return parsed.pathname.split("/").filter(Boolean)[0];
    }

    if (parsed.hostname.includes("youtube.com")) {
      return (
        parsed.searchParams.get("v") ||
        parsed.pathname.split("/").filter(Boolean).pop()
      );
    }
  } catch {
    return null;
  }

  return null;
};

const getEmbedUrl = (url) => {
  const youtubeId = getYouTubeId(url);

  if (youtubeId) {
    return `https://www.youtube.com/embed/${youtubeId}`;
  }

  try {
    const parsed = new URL(url);

    if (parsed.hostname.includes("vimeo.com")) {
      if (parsed.hostname.includes("player.vimeo.com")) {
        return url;
      }

      const id = parsed.pathname.split("/").filter(Boolean).pop();

      return `https://player.vimeo.com/video/${id}`;
    }
  } catch {
    return url;
  }

  return url;
};

const getThumbnail = (video) => {
  if (video.thumbnail) return video.thumbnail;

  const id = getYouTubeId(video.url);

  return id
    ? `https://img.youtube.com/vi/${id}/hqdefault.jpg`
    : null;
};

const isDirectVideo = (url) =>
  /\.(mp4|webm|ogg)(\?.*)?$/i.test(url);

// ================= MAIN COMPONENT =================

const VideoSection = () => {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [showMore, setShowMore] = useState(false);

  const currentVideo = videos[active];

  const visibleVideos = showMore
    ? videos
    : videos.slice(0, 5);

  // Next Video
  const nextVideo = () => {
    setActive((prev) => (prev + 1) % videos.length);
    setPlaying(false);
  };

  // Previous Video
  const prevVideo = () => {
    setActive(
      (prev) => (prev - 1 + videos.length) % videos.length
    );
    setPlaying(false);
  };

  // Select Video
  const selectVideo = (index) => {
    setActive(index);
    setPlaying(true);
  };

  return (
    <section
      id="video-gallery"
      className="relative w-full overflow-hidden
      bg-[#080808] py-12 md:py-16 text-white"
    >

      {/* ================= BACKGROUND LIGHTING ================= */}

      <div className="absolute inset-0 pointer-events-none">

        <div
          className="absolute -top-40 left-[-150px]
          w-[400px] h-[400px] bg-yellow-500/10
          rounded-full blur-[130px]"
        />

        <div
          className="absolute top-[30%] right-[-150px]
          w-[400px] h-[400px] bg-red-600/10
          rounded-full blur-[130px]"
        />

        <div
          className="absolute bottom-[-150px] left-1/2
          -translate-x-1/2 w-[500px] h-[300px]
          bg-orange-500/10 rounded-full blur-[130px]"
        />

        <div
          className="absolute inset-0
          bg-gradient-to-b from-black/20
          via-transparent to-black/80"
        />

      </div>

      {/* ================= MAIN CONTENT ================= */}

      <div className="relative z-10 max-w-7xl mx-auto px-5">

        {/* ================= SECTION HEADING ================= */}

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="flex flex-col md:flex-row
          justify-between items-center md:items-end
          gap-5 mb-8 md:mb-10"
        >

          <div className="text-center md:text-left">

            <p
              className="text-yellow-500 text-[10px]
              tracking-[5px] font-semibold mb-3"
            >
              OUR CINEMATIC COLLECTION
            </p>

            <h2
              className="text-3xl sm:text-4xl md:text-6xl
              font-black uppercase tracking-wide"
            >
              FILM{" "}
              <span className="text-yellow-500">
                GALLERY.
              </span>
            </h2>

            <p className="mt-3 text-gray-400 text-xs md:text-sm">
              Moments become memories. Memories become films.
            </p>

          </div>

          <div className="hidden md:flex items-center gap-3">

            <span className="text-gray-500 text-[10px] tracking-widest">
              EXPLORE OUR WORK
            </span>

            <div className="w-12 h-[1px] bg-yellow-500" />

          </div>

        </motion.div>

        {/* ================= FEATURED VIDEO ================= */}

        <div className="relative w-full">

          <AnimatePresence mode="wait">

            <motion.div
              key={active}
              initial={{ opacity: 0, y: 15, scale: 0.99 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4 }}
              className="relative overflow-hidden
              rounded-xl border border-white/10
              bg-[#151515]
              shadow-[0_20px_70px_rgba(0,0,0,0.7)]"
            >

              {/* Main Player */}

              <div
                className="relative aspect-[16/8]
                md:aspect-[16/7] w-full overflow-hidden
                bg-black"
              >

                {playing ? (

                  isDirectVideo(currentVideo.url) ? (

                    <video
                      key={currentVideo.url}
                      src={currentVideo.url}
                      controls
                      autoPlay
                      playsInline
                      className="absolute inset-0
                      w-full h-full object-contain"
                    />

                  ) : (

                    <iframe
                      key={currentVideo.url}
                      src={`${getEmbedUrl(currentVideo.url)}?autoplay=1&rel=0`}
                      title={currentVideo.title}
                      allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
                      allowFullScreen
                      className="absolute inset-0
                      w-full h-full border-0"
                    />

                  )

                ) : (

                  <>

                    {getThumbnail(currentVideo) ? (

                      <img
                        src={getThumbnail(currentVideo)}
                        alt={currentVideo.title}
                        className="absolute inset-0
                        w-full h-full object-cover
                        transition-transform duration-1000
                        hover:scale-105"
                      />

                    ) : (

                      <div
                        className="absolute inset-0
                        bg-gradient-to-br from-yellow-900
                        via-black to-red-950"
                      />

                    )}

                    {/* Overlay */}

                    <div
                      className="absolute inset-0
                      bg-gradient-to-t from-black/90
                      via-black/20 to-black/30"
                    />

                    <div
                      className="absolute inset-0
                      bg-gradient-to-r from-black/40
                      via-transparent to-transparent"
                    />

                    {/* Featured Badge */}

                    <div
                      className="absolute top-4 left-4
                      md:top-6 md:left-7 z-20"
                    >

                      <span
                        className="px-3 py-2
                        text-[8px] md:text-[10px]
                        tracking-[3px] font-bold
                        bg-yellow-500 text-black"
                      >
                        FEATURED FILM
                      </span>

                    </div>

                    {/* Play Button */}

                    <button
                      onClick={() => setPlaying(true)}
                      aria-label="Play featured video"
                      className="absolute left-1/2 top-1/2
                      -translate-x-1/2 -translate-y-1/2
                      z-20 group"
                    >

                      <span
                        className="flex items-center
                        justify-center w-14 h-14
                        md:w-20 md:h-20 rounded-full
                        bg-yellow-500 text-black
                        shadow-[0_0_40px_rgba(234,179,8,0.4)]
                        group-hover:scale-110
                        transition-all duration-300"
                      >

                        <FaPlay className="ml-1 text-xl md:text-2xl" />

                      </span>

                    </button>

                    {/* Bottom Information */}

                    <div
                      className="absolute bottom-0 left-0
                      w-full z-10 p-4 md:p-8
                      pointer-events-none"
                    >

                      <p
                        className="text-yellow-400
                        text-[9px] md:text-[10px]
                        tracking-[4px] font-bold mb-2"
                      >
                        {currentVideo.category}
                      </p>

                      <h3
                        className="text-xl sm:text-3xl
                        md:text-5xl font-black uppercase
                        tracking-wide max-w-3xl"
                      >
                        {currentVideo.title}
                      </h3>

                      <p
                        className="mt-2 text-gray-300
                        text-[10px] md:text-xs max-w-lg"
                      >
                        {currentVideo.description}
                      </p>

                      <div
                        className="mt-4 flex items-center gap-3"
                      >

                        <span className="text-yellow-500 text-[10px] font-bold">
                          0{active + 1}
                        </span>

                        <div className="w-20 h-[2px] bg-white/20">

                          <motion.div
                            key={active}
                            initial={{ width: 0 }}
                            animate={{
                              width: `${
                                ((active + 1) / videos.length) * 100
                              }%`,
                            }}
                            transition={{ duration: 0.5 }}
                            className="h-full bg-yellow-500"
                          />

                        </div>

                        <span className="text-gray-400 text-[10px]">
                          0{videos.length}
                        </span>

                      </div>

                    </div>

                  </>

                )}

              </div>

              {/* Gold Border */}

              <div
                className="h-[2px] w-full
                bg-gradient-to-r from-yellow-400
                via-orange-500 to-red-600"
              />

            </motion.div>

          </AnimatePresence>

        </div>

        {/* ================= THUMBNAIL HEADER ================= */}

        <div
          className="flex justify-between
          items-center mt-7 mb-4"
        >

          <h3
            className="text-xs md:text-sm
            font-bold tracking-[3px] uppercase"
          >
            MORE{" "}
            <span className="text-yellow-500">
              FILMS
            </span>
          </h3>

          <div className="flex gap-2">

            <button
              onClick={prevVideo}
              aria-label="Previous video"
              className="w-9 h-9 flex items-center
              justify-center border border-white/20
              text-white hover:bg-yellow-500
              hover:text-black hover:border-yellow-500
              transition-all"
            >
              <FaChevronLeft size={12} />
            </button>

            <button
              onClick={nextVideo}
              aria-label="Next video"
              className="w-9 h-9 flex items-center
              justify-center border border-white/20
              text-white hover:bg-yellow-500
              hover:text-black hover:border-yellow-500
              transition-all"
            >
              <FaChevronRight size={12} />
            </button>

          </div>

        </div>

        {/* ================= THUMBNAIL GRID ================= */}

        <motion.div
          layout
          className="grid grid-cols-2
          sm:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-4"
        >

          <AnimatePresence>

            {visibleVideos.map((video, index) => {

              const isActive = active === index;

              return (

                <motion.button
                  key={index}
                  layout
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.3 }}
                  onClick={() => selectVideo(index)}
                  className={`relative text-left
                  overflow-hidden rounded-lg
                  border transition-all duration-300
                  ${
                    isActive
                      ? "border-yellow-500 shadow-[0_0_20px_rgba(234,179,8,0.15)]"
                      : "border-white/10 hover:border-white/40"
                  }`}
                >

                  {/* Thumbnail Image */}

                  <div
                    className="relative aspect-video
                    overflow-hidden bg-[#202020]"
                  >

                    {getThumbnail(video) ? (

                      <img
                        src={getThumbnail(video)}
                        alt={video.title}
                        loading="lazy"
                        className="w-full h-full
                        object-cover transition-transform
                        duration-700 hover:scale-110"
                      />

                    ) : (

                      <div
                        className="w-full h-full
                        flex items-center justify-center
                        bg-gradient-to-br from-yellow-900
                        to-red-950"
                      >
                        <FaPlay className="text-yellow-400 text-xl" />
                      </div>

                    )}

                    <div
                      className="absolute inset-0
                      bg-black/30 hover:bg-black/10
                      transition-all"
                    />

                    {/* Play Icon */}

                    <div
                      className="absolute inset-0
                      flex items-center justify-center"
                    >

                      <div
                        className={`w-8 h-8 rounded-full
                        flex items-center justify-center
                        ${
                          isActive
                            ? "bg-yellow-500 text-black"
                            : "bg-black/60 text-white"
                        }`}
                      >
                        <FaPlay size={9} />
                      </div>

                    </div>

                    {/* Active Line */}

                    {isActive && (
                      <div
                        className="absolute bottom-0
                        left-0 w-full h-[3px]
                        bg-yellow-500"
                      />
                    )}

                  </div>

                  {/* Thumbnail Details */}

                  <div className="p-2.5 bg-[#111111]">

                    <p
                      className="text-[8px]
                      tracking-[1.5px] text-yellow-500 mb-1.5"
                    >
                      {video.category}
                    </p>

                    <h4
                      className="text-[11px] md:text-xs
                      font-semibold text-white truncate"
                    >
                      {video.title}
                    </h4>

                  </div>

                </motion.button>

              );

            })}

          </AnimatePresence>

        </motion.div>

        {/* ================= MORE VIDEOS BUTTON ================= */}

        {videos.length > 5 && (

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex justify-center mt-7"
          >

            <button
              onClick={() => setShowMore(!showMore)}
              className="group relative flex
              items-center gap-3 overflow-hidden
              px-7 py-3 border border-yellow-500
              text-yellow-500 text-[10px]
              md:text-xs font-bold tracking-[3px]
              uppercase transition-all duration-300
              hover:text-black"
            >

              <span
                className="absolute inset-0
                bg-yellow-500 translate-y-full
                group-hover:translate-y-0
                transition-transform duration-300"
              />

              <span className="relative z-10">
                {showMore ? "SHOW LESS" : "MORE VIDEOS"}
              </span>

              <span className="relative z-10">
                {showMore ? <FaMinus size={10} /> : <FaPlus size={10} />}
              </span>

            </button>

          </motion.div>

        )}

      </div>

    </section>
  );
};

export default VideoSection;
