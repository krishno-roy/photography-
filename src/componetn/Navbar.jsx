
import React, { useState, useEffect } from "react";

// Logo public folder থেকে load হবে
const Logo = "/logo.png";

const Navbar = () => {
  const [navScrolled, setNavScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const yOffset = -100;

  useEffect(() => {
    const handleScroll = () => {
      setNavScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const scrollToSection = (id) => {
    const section = document.getElementById(id);

    if (section) {
      const y =
        section.getBoundingClientRect().top +
        window.scrollY +
        yOffset;

      window.scrollTo({
        top: y,
        behavior: "smooth",
      });
    }

    setMenuOpen(false);
  };

  const sections = [
    "home",
    "about",
    "services",
    "testimonial",
    "pricing",
    "contact",
  ];

  return (
    <>
      <nav
        className={`fixed left-0 top-0 z-50 w-full transition-all duration-500 ${
          navScrolled ? "px-3 pt-3 sm:px-6" : "px-0 pt-0"
        }`}
      >
        <div
          className={`mx-auto flex items-center justify-between transition-all duration-500 ${
            navScrolled
              ? "max-w-[1350px] rounded-full border border-white/15 bg-[#091426]/65 px-5 py-2 shadow-[0_8px_40px_rgba(0,0,0,0.3)] backdrop-blur-2xl sm:px-7"
              : "w-full border border-transparent bg-transparent px-4 py-3 sm:px-6 md:px-10"
          }`}
        >
          {/* Logo */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => scrollToSection("home")}
              aria-label="Go to homepage"
            >
              <img
                src={Logo}
                alt="Rongchitro Photography"
                onError={(e) => {
                  console.error("Logo image not found:", e.currentTarget.src);
                }}
                className={`w-auto object-contain transition-all duration-500 ${
                  navScrolled
                    ? "h-8 sm:h-12"
                    : "h-10 sm:h-20 md:h-24"
                }`}
              />
            </button>
          </div>

          {/* Desktop Menu */}
          <ul className="hidden items-center gap-1 text-sm font-semibold text-white md:flex lg:gap-3 lg:text-base">
            {sections.map((section) => (
              <li key={section}>
                <button
                  onClick={() => scrollToSection(section)}
                  className="rounded-full px-3 py-2 capitalize transition-all duration-300 hover:bg-white/10 hover:text-[#a99bff] lg:px-4"
                >
                  {section}
                </button>
              </li>
            ))}
          </ul>

          {/* Desktop Button */}
          <div className="hidden items-center gap-3 md:flex">
            <button
              onClick={() => scrollToSection("booking")}
              className="rounded-full bg-gradient-to-r from-[#5b5bff] via-[#7A68F8] to-[#9b59b6] px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-purple-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_25px_rgba(122,104,248,0.5)]"
            >
              Book a Call
            </button>
          </div>

          {/* Mobile Hamburger */}
          <div className="z-[100] flex items-center md:hidden">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="rounded-xl border border-white/20 bg-white/10 p-2.5 backdrop-blur-md focus:outline-none"
              aria-label="Toggle Menu"
              aria-expanded={menuOpen}
            >
              {menuOpen ? (
                <span className="flex h-6 w-6 items-center justify-center text-2xl font-bold text-white">
                  ✕
                </span>
              ) : (
                <div className="space-y-1.5">
                  <span className="block h-0.5 w-6 bg-white" />
                  <span className="block h-0.5 w-6 bg-white" />
                  <span className="block h-0.5 w-4 bg-white" />
                </div>
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        onClick={() => setMenuOpen(false)}
        className={`fixed inset-0 z-[80] bg-black/60 backdrop-blur-sm transition-opacity duration-300 md:hidden ${
          menuOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      />

      {/* Mobile Menu */}
      <div
        className={`fixed right-0 top-0 z-[90] h-screen w-[min(85%,360px)] overflow-y-auto border-l border-white/10 bg-gradient-to-b from-[#0a1931] to-[#101d38] shadow-2xl transition-transform duration-500 ease-in-out md:hidden ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col gap-5 px-7 pb-10 pt-28">
          {sections.map((section) => (
            <button
              key={section}
              onClick={() => scrollToSection(section)}
              className="rounded-2xl border border-white/10 bg-white/5 px-6 py-4 text-left text-lg font-semibold capitalize text-white transition-all duration-300 hover:translate-x-2 hover:border-[#7A68F8]/40 hover:bg-white/10 hover:text-[#a99bff]"
            >
              {section}
            </button>
          ))}

          <div className="mt-4 flex flex-col gap-4">
            <button
              onClick={() => scrollToSection("audit")}
              className="w-full rounded-2xl border-2 border-white/50 bg-white/5 px-6 py-4 text-lg font-semibold text-white transition hover:border-[#7A68F8]"
            >
              Free Audit
            </button>

            <button
              onClick={() => scrollToSection("booking")}
              className="w-full rounded-2xl bg-gradient-to-r from-[#5b5bff] via-[#7A68F8] to-[#9b59b6] px-6 py-4 text-lg font-semibold text-white shadow-lg transition hover:scale-[1.02]"
            >
              Book a Call
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
