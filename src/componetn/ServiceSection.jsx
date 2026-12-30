
import React from "react";
import {
  Camera,
  Video,
  Gift,
  Users,
  ArrowUpRight,
  Aperture,
  Star,
} from "lucide-react";

const services = [
  {
    title: "Wedding Photography",
    description:
      "Capture the beauty, emotions and unforgettable moments of your wedding with stunning professional photography.",
    image:
      "https://images.unsplash.com/photo-1537633552985-df8429e8048b?w=900",
    icon: Camera,
  },
  {
    title: "Wedding Cinematography",
    description:
      "Turn your wedding memories into stunning cinematic films that last forever.",
    image:
      "https://images.unsplash.com/photo-1519741497674-611481863552?w=900",
    icon: Video,
  },
  {
    title: "Birthday & Party Events",
    description:
      "Capture the fun, excitement and special memories of birthdays and celebrations.",
    image:
      "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=900",
    icon: Gift,
  },
];

const ServiceCard = ({ service }) => {
  const Icon = service.icon;

  return (
    <div className="group relative flex h-[350px] flex-col justify-end overflow-hidden rounded-2xl border border-yellow-500/30 bg-[#0b0b12] transition-all duration-500 hover:-translate-y-2 hover:border-red-500 hover:shadow-[0_0_30px_rgba(234,88,12,0.20)]">

      {/* Background Image */}
      <img
        src={service.image}
        alt={service.title}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
      />

      {/* Background Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/75 to-black/10" />

      {/* Card Content */}
      <div className="relative z-10 p-6">

        {/* Icon + Title */}
        <div className="mb-4 flex items-center gap-3">

          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-yellow-400/40 bg-gradient-to-br from-red-600 to-red-500 text-yellow-300 shadow-lg shadow-red-600/30 transition-transform duration-300 group-hover:scale-110">
            <Icon size={23} strokeWidth={2.2} />
          </div>

          <h3 className="text-lg font-extrabold leading-tight text-transparent bg-gradient-to-r from-yellow-300 via-amber-400 to-red-500 bg-clip-text sm:text-xl">
            {service.title}
          </h3>

        </div>

        {/* Description + Arrow FIXED */}
        <div className="flex items-end gap-3">

          <p className="min-w-0 flex-1 text-sm leading-6 text-gray-200">
            {service.description}
          </p>

          {/* Arrow Button */}
          <button
            type="button"
            aria-label={`View ${service.title}`}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-yellow-400/40 bg-gradient-to-br from-red-600 to-red-500 text-yellow-300 shadow-lg shadow-red-600/30 transition-all duration-300 hover:scale-110 hover:from-yellow-400 hover:to-amber-500 hover:text-red-700"
          >
            <ArrowUpRight size={23} strokeWidth={2.5} />
          </button>

        </div>
      </div>
    </div>
  );
};

const ServiceSection = () => {
  return (
    <section
      id="services"
      className="relative overflow-hidden bg-black px-4 py-20 text-white sm:px-8 lg:px-12"
    >

      {/* Background Glow */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-red-600/10 blur-[120px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-yellow-500/10 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* Section Header */}
        <div className="mb-12 text-center">

          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-yellow-500/40 bg-red-500/10 px-5 py-2 text-sm font-semibold text-yellow-300">
            <Camera size={17} />
            Our Services
          </div>

          <h2 className="text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
            Every Moment Matters,{" "}
            <span className="bg-gradient-to-r from-yellow-300 via-amber-400 to-red-500 bg-clip-text text-transparent">
              Every Memory Lasts Forever
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base">
            We provide professional photography and cinematic
            videography services for weddings, special occasions
            and all types of events.
          </p>

          <div className="mx-auto mt-7 flex items-center justify-center gap-3">
            <div className="h-[2px] w-20 bg-gradient-to-r from-transparent to-yellow-400" />

            <Aperture size={27} className="text-red-500" />

            <div className="h-[2px] w-20 bg-gradient-to-l from-transparent to-red-500" />
          </div>

        </div>

        {/* Service Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">

          {services.map((service) => (
            <ServiceCard
              key={service.title}
              service={service}
            />
          ))}

        </div>

        {/* Corporate & Social Events */}
        <div className="group relative mt-8 overflow-hidden rounded-2xl border border-yellow-500/30 bg-[#0b0b12] transition-all duration-500 hover:border-red-500 hover:shadow-[0_0_30px_rgba(234,88,12,0.15)]">

          {/* Background Image */}
          <img
            src="https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=1600"
            alt="Corporate and social events"
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover opacity-50 transition-transform duration-700 group-hover:scale-105"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/90 to-black/50" />

          {/* Corporate Content */}
          <div className="relative z-10 flex min-h-[300px] flex-col justify-center p-7 sm:p-12">

            <div className="flex max-w-3xl items-start gap-5">

              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-yellow-400/40 bg-gradient-to-br from-red-600 to-red-500 text-yellow-300 shadow-lg shadow-red-600/30">
                <Users size={30} />
              </div>

              <div>
                <h3 className="text-2xl font-extrabold sm:text-3xl">
                  <span className="bg-gradient-to-r from-yellow-300 to-red-500 bg-clip-text text-transparent">
                    Corporate & Social Events
                  </span>
                </h3>

                <p className="mt-4 max-w-xl text-sm leading-7 text-gray-200 sm:text-base">
                  Professional photography and video coverage
                  for corporate programs, conferences, seminars
                  and social gatherings.
                </p>
              </div>

            </div>

          </div>

          {/* All Event Coverage */}
          <div className="relative z-10 border-t border-yellow-500/30 bg-black/85 px-5 py-7 text-center backdrop-blur-md">

            <h3 className="flex flex-wrap items-center justify-center gap-2 text-lg font-bold sm:text-xl">

              <Star
                size={23}
                className="fill-yellow-400 text-yellow-400"
              />

              <span className="bg-gradient-to-r from-yellow-300 to-red-500 bg-clip-text text-transparent">
                All Types of Event Coverage
              </span>

            </h3>

            <p className="mx-auto mt-3 max-w-4xl text-sm leading-6 text-gray-300">
              From engagements and anniversaries to concerts,
              cultural programs and private events, we capture
              every occasion with creativity and professionalism.
            </p>

          </div>

        </div>

      </div>
    </section>
  );
};

export default ServiceSection;
