
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Camera,
  Video,
  Sparkles,
  Crown,
  Check,
  ArrowUpRight,
  X,
  User,
  Phone,
  MapPin,
  CalendarCheck,
  CheckCircle2,
  PartyPopper,
  MessageCircle,
} from "lucide-react";

// WhatsApp নম্বর
const whatsappNumber = "8801318011367";

// প্যাকেজসমূহ
const packages = [
  {
    id: 1,
    number: "01",
    title: "ফটোগ্রাফি + ভিডিওগ্রাফি",
    subtitle: "সেরা মুহূর্তগুলো",
    price: "12,900",
    icon: Camera,
    features: [
      "প্রফেশনাল ফটোগ্রাফি",
      "সম্পূর্ণ ইভেন্ট ভিডিওগ্রাফি",
      "সকল অরিজিনাল ছবি",
      "এডিট করা নির্বাচিত ছবি",
      "হাইলাইট ভিডিও",
      "প্রফেশনাল কালার গ্রেডিং",
    ],
  },
  {
    id: 2,
    number: "02",
    title: "সিনেমাটোগ্রাফি + ভিডিওগ্রাফি + ফটোগ্রাফি",
    subtitle: "স্মৃতির ক্লাসিক আয়োজন",
    price: "15,900",
    icon: Video,
    features: [
      "প্রফেশনাল ফটোগ্রাফি",
      "সিনেমাটিক ভিডিওগ্রাফি",
      "ক্রিয়েটিভ সিনেমাটোগ্রাফি",
      "সকল অরিজিনাল ছবি",
      "এডিট করা নির্বাচিত ছবি",
      "হাইলাইট সিনেমাটিক ভিডিও",
      "প্রফেশনাল কালার গ্রেডিং",
    ],
  },
  {
    id: 3,
    number: "03",
    title: "প্রিমিয়াম সিনেমাটোগ্রাফি + ভিডিওগ্রাফি + ফটোগ্রাফি",
    subtitle: "প্রিমিয়াম অভিজ্ঞতা",
    price: "20,900",
    icon: Crown,
    popular: true,
    features: [
      "প্রিমিয়াম ফটোগ্রাফি",
      "প্রিমিয়াম সিনেমাটোগ্রাফি",
      "প্রফেশনাল ভিডিওগ্রাফি",
      "ক্রিয়েটিভ স্টোরিটেলিং",
      "সকল অরিজিনাল ছবি",
      "প্রিমিয়াম এডিট করা ছবি",
      "সিনেমাটিক হাইলাইট ভিডিও",
      "অ্যাডভান্সড কালার গ্রেডিং",
    ],
  },
  {
    id: 4,
    number: "04",
    title: "প্রিমিয়াম প্যাকেজ + অ্যালবাম",
    subtitle: "বিলাসবহুল স্মৃতি",
    price: "24,900",
    icon: Sparkles,
    features: [
      "প্রিমিয়াম ফটোগ্রাফি",
      "প্রিমিয়াম সিনেমাটোগ্রাফি",
      "প্রফেশনাল ভিডিওগ্রাফি",
      "ক্রিয়েটিভ স্টোরিটেলিং",
      "সকল অরিজিনাল ছবি",
      "প্রিমিয়াম এডিট করা ছবি",
      "সিনেমাটিক হাইলাইট ভিডিও",
      "প্রিমিয়াম ফটো অ্যালবাম",
      "অ্যাডভান্সড কালার গ্রেডিং",
    ],
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: "easeOut" },
  },
};

export default function PricingSection() {
  const [selectedPackage, setSelectedPackage] = useState(null);

  const [customer, setCustomer] = useState({
    name: "",
    phone: "",
    address: "",
    eventDate: "",
  });

  const [error, setError] = useState("");
  const [bookingComplete, setBookingComplete] = useState(false);

  const openBooking = (pkg) => {
    setSelectedPackage(pkg);
    setBookingComplete(false);
    setError("");

    setCustomer({
      name: "",
      phone: "",
      address: "",
      eventDate: "",
    });
  };

  const closeBooking = () => {
    setSelectedPackage(null);
    setBookingComplete(false);
    setError("");
  };

  const handleBooking = (e) => {
    e.preventDefault();

    const name = customer.name.trim();
    const phone = customer.phone.trim();
    const address = customer.address.trim();
    const eventDate = customer.eventDate.trim();

    if (!name || !phone || !address || !eventDate) {
      setError("অনুগ্রহ করে সব তথ্য পূরণ করুন।");
      return;
    }

    if (!/^01[3-9]\d{8}$/.test(phone)) {
      setError("সঠিক ১১ সংখ্যার বাংলাদেশি মোবাইল নম্বর দিন।");
      return;
    }

    const message = `
📸 *নতুন বুকিং অনুরোধ*

━━━━━━━━━━━━━━━━━━

👤 *কাস্টমারের তথ্য*

নাম: ${name}
মোবাইল নম্বর: ${phone}
ঠিকানা: ${address}
ইভেন্টের তারিখ: ${eventDate}

━━━━━━━━━━━━━━━━━━

🎬 *প্যাকেজের বিবরণ*

প্যাকেজ: ${selectedPackage.title}
প্যাকেজের মূল্য: ৳${selectedPackage.price}

━━━━━━━━━━━━━━━━━━

📅 বুকিংয়ের অবস্থা: নতুন বুকিং অনুরোধ

আমাদের সার্ভিস বেছে নেওয়ার জন্য ধন্যবাদ! ❤️
    `.trim();

    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      message
    )}`;

    // নতুন ট্যাবে WhatsApp খুলবে
    window.open(whatsappURL, "_blank", "noopener,noreferrer");

    setBookingComplete(true);
    setError("");
  };

  return (
    <section
      id="pricing"
      className="relative overflow-hidden bg-[#080808] px-4 py-20 text-white sm:px-6 lg:px-8"
    >
      {/* Background lighting */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-yellow-500/10 blur-[130px]" />
      <div className="pointer-events-none absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-amber-500/10 blur-[130px]" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-yellow-500/[0.04] blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Heading */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="mx-auto mb-14 max-w-3xl text-center"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-yellow-500/30 bg-yellow-500/10 px-5 py-2 text-xs font-semibold tracking-[3px] text-yellow-400">
            <Sparkles size={15} />
            আমাদের প্যাকেজ মূল্য
          </div>

          <h2 className="text-3xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            আপনার সুন্দর মুহূর্তগুলো
            <span className="mt-2 block bg-gradient-to-r from-yellow-200 via-yellow-500 to-amber-300 bg-clip-text text-transparent">
              ধরে রাখুন স্মৃতির পাতায়
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-gray-400 sm:text-base">
            আপনার জীবনের বিশেষ মুহূর্তগুলো স্মরণীয় করে রাখতে
            বেছে নিন আপনার পছন্দের ফটোগ্রাফি ও সিনেমাটোগ্রাফি প্যাকেজ।
          </p>
        </motion.div>

        {/* Pricing cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {packages.map((pkg, index) => {
            const Icon = pkg.icon;

            return (
              <motion.div
                key={pkg.id}
                initial={{ opacity: 0, y: 45 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.12 }}
                whileHover={{ y: -8 }}
                className={`group relative flex flex-col overflow-hidden rounded-2xl border p-6 transition-all duration-500 ${
                  pkg.popular
                    ? "border-yellow-400/70 bg-gradient-to-b from-[#211b0b] via-[#14120c] to-[#0d0d0d] shadow-[0_0_45px_rgba(234,179,8,0.13)]"
                    : "border-white/10 bg-gradient-to-b from-[#171717] to-[#0d0d0d] hover:border-yellow-500/50"
                }`}
              >
                {pkg.popular && (
                  <div className="absolute right-0 top-0 rounded-bl-xl bg-gradient-to-r from-yellow-500 to-amber-300 px-4 py-2 text-[10px] font-extrabold tracking-wider text-black">
                    সবচেয়ে জনপ্রিয়
                  </div>
                )}

                <div className="mb-6 flex items-center justify-between">
                  <span className="text-sm font-bold tracking-[3px] text-yellow-500/60">
                    {pkg.number}
                  </span>

                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-yellow-500/30 bg-yellow-500/10 text-yellow-400 transition-all duration-300 group-hover:rotate-6 group-hover:scale-110">
                    <Icon size={23} />
                  </div>
                </div>

                <p className="mb-2 text-xs font-semibold tracking-[2px] text-yellow-500">
                  {pkg.subtitle}
                </p>

                <h3 className="mb-5 min-h-[76px] text-xl font-bold leading-7 text-white">
                  {pkg.title}
                </h3>

                <div className="mb-6 border-y border-white/10 py-5">
                  <p className="mb-1 text-xs text-gray-500">
                    প্যাকেজের মূল্য
                  </p>

                  <div className="flex items-start gap-1">
                    <span className="mt-1 text-xl font-semibold text-yellow-400">
                      ৳
                    </span>

                    <span className="text-4xl font-extrabold tracking-tight text-white">
                      {pkg.price}
                    </span>
                  </div>
                </div>

                <div className="mb-7 flex-1 space-y-3">
                  {pkg.features.map((feature, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-yellow-500/10 text-yellow-400">
                        <Check size={12} strokeWidth={3} />
                      </div>

                      <span className="text-sm leading-5 text-gray-300">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => openBooking(pkg)}
                  className={`group/btn flex w-full items-center justify-center gap-2 rounded-xl px-5 py-4 text-sm font-bold transition-all duration-300 ${
                    pkg.popular
                      ? "bg-gradient-to-r from-yellow-500 to-amber-300 text-black hover:shadow-[0_0_25px_rgba(234,179,8,0.3)]"
                      : "border border-yellow-500/40 bg-yellow-500/10 text-yellow-400 hover:bg-yellow-500 hover:text-black"
                  }`}
                >
                  বুকিং করুন

                  <ArrowUpRight
                    size={18}
                    className="transition-transform group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1"
                  />
                </button>
              </motion.div>
            );
          })}
        </div>

        {/* WhatsApp contact */}
        <div className="mt-12 text-center">
          <p className="mb-4 text-sm text-gray-400">
            কোনো প্রশ্ন আছে? সরাসরি আমাদের সাথে যোগাযোগ করুন।
          </p>

          <a
            href={`https://wa.me/${whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-green-500/40 bg-green-500/10 px-6 py-3 text-sm font-semibold text-green-400 transition hover:bg-green-500 hover:text-white"
          >
            <MessageCircle size={18} />
            WhatsApp: +8801318011367
          </a>
        </div>
      </div>

      {/* Booking modal */}
      <AnimatePresence>
        {selectedPackage && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/80 p-4 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeBooking}
          >
            <motion.div
              initial={{ opacity: 0, y: 35, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 25, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              className="relative my-auto max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-yellow-500/30 bg-[#111] p-6 shadow-[0_0_60px_rgba(234,179,8,0.12)] sm:p-8"
            >
              <button
                onClick={closeBooking}
                className="absolute right-4 top-4 rounded-full border border-white/10 p-2 text-gray-400 transition hover:border-yellow-500 hover:text-yellow-400"
                aria-label="বন্ধ করুন"
              >
                <X size={20} />
              </button>

              {!bookingComplete ? (
                <>
                  <div className="mb-6">
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-yellow-500/10 text-yellow-400">
                      <CalendarCheck size={25} />
                    </div>

                    <h3 className="text-2xl font-bold text-white">
                      বুকিং সম্পন্ন করুন
                    </h3>

                    <p className="mt-2 text-sm text-gray-400">
                      বুকিংয়ের জন্য নিচের তথ্যগুলো পূরণ করুন।
                    </p>
                  </div>

                  {/* Selected package */}
                  <div className="mb-6 rounded-xl border border-yellow-500/30 bg-yellow-500/[0.07] p-4">
                    <p className="mb-2 text-xs font-semibold tracking-widest text-yellow-500">
                      নির্বাচিত প্যাকেজ
                    </p>

                    <h4 className="pr-5 text-base font-bold text-white">
                      {selectedPackage.title}
                    </h4>

                    <p className="mt-2 text-2xl font-extrabold text-yellow-400">
                      ৳{selectedPackage.price}
                    </p>
                  </div>

                  <form onSubmit={handleBooking} className="space-y-4">
                    {/* Name */}
                    <div>
                      <label className="mb-2 block text-sm font-medium text-gray-300">
                        আপনার নাম
                      </label>

                      <div className="relative">
                        <User
                          size={18}
                          className="absolute left-4 top-1/2 -translate-y-1/2 text-yellow-500"
                        />

                        <input
                          type="text"
                          required
                          value={customer.name}
                          onChange={(e) =>
                            setCustomer({
                              ...customer,
                              name: e.target.value,
                            })
                          }
                          placeholder="আপনার সম্পূর্ণ নাম লিখুন"
                          className="w-full rounded-xl border border-white/10 bg-white/[0.04] py-3.5 pl-12 pr-4 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-yellow-500"
                        />
                      </div>
                    </div>

                    {/* Phone */}
                    <div>
                      <label className="mb-2 block text-sm font-medium text-gray-300">
                        মোবাইল নম্বর
                      </label>

                      <div className="relative">
                        <Phone
                          size={18}
                          className="absolute left-4 top-1/2 -translate-y-1/2 text-yellow-500"
                        />

                        <input
                          type="tel"
                          required
                          value={customer.phone}
                          onChange={(e) =>
                            setCustomer({
                              ...customer,
                              phone: e.target.value,
                            })
                          }
                          placeholder="01XXXXXXXXX"
                          maxLength={11}
                          className="w-full rounded-xl border border-white/10 bg-white/[0.04] py-3.5 pl-12 pr-4 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-yellow-500"
                        />
                      </div>
                    </div>

                    {/* Address */}
                    <div>
                      <label className="mb-2 block text-sm font-medium text-gray-300">
                        ইভেন্টের ঠিকানা
                      </label>

                      <div className="relative">
                        <MapPin
                          size={18}
                          className="absolute left-4 top-4 text-yellow-500"
                        />

                        <textarea
                          required
                          rows={3}
                          value={customer.address}
                          onChange={(e) =>
                            setCustomer({
                              ...customer,
                              address: e.target.value,
                            })
                          }
                          placeholder="ইভেন্টের সম্পূর্ণ ঠিকানা লিখুন"
                          className="w-full resize-none rounded-xl border border-white/10 bg-white/[0.04] py-3.5 pl-12 pr-4 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-yellow-500"
                        />
                      </div>
                    </div>

                    {/* Event date */}
                    <div>
                      <label className="mb-2 block text-sm font-medium text-gray-300">
                        ইভেন্টের তারিখ
                      </label>

                      <input
                        type="date"
                        required
                        value={customer.eventDate}
                        onChange={(e) =>
                          setCustomer({
                            ...customer,
                            eventDate: e.target.value,
                          })
                        }
                        className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3.5 text-sm text-white outline-none transition focus:border-yellow-500 [color-scheme:dark]"
                      />
                    </div>

                    {error && (
                      <p className="rounded-lg border border-red-500/20 bg-red-500/10 px-3 py-2 text-sm text-red-400">
                        {error}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-yellow-500 to-amber-300 py-4 text-sm font-extrabold text-black transition hover:shadow-[0_0_25px_rgba(234,179,8,0.25)]"
                    >
                      <MessageCircle size={18} />
                      বুকিং নিশ্চিত করুন
                    </button>

                    <p className="text-center text-xs leading-5 text-gray-500">
                      বুকিং নিশ্চিত করার পর নতুন ট্যাবে WhatsApp খুলবে।
                      Send বাটনে ক্লিক করলেই বুকিংয়ের মেসেজ পাঠানো হবে।
                    </p>
                  </form>
                </>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-8 text-center"
                >
                  <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full border border-green-500/30 bg-green-500/10 text-green-400">
                    <CheckCircle2 size={42} />
                  </div>

                  <PartyPopper
                    size={28}
                    className="mx-auto mb-3 text-yellow-400"
                  />

                  <h3 className="text-2xl font-bold text-white">
                    ধন্যবাদ, {customer.name}!
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-gray-400">
                    আপনার বুকিংয়ের তথ্য WhatsApp-এ তৈরি করা হয়েছে।
                    WhatsApp-এর Send বাটনে ক্লিক করে বুকিংটি পাঠিয়ে দিন।
                  </p>

                  <button
                    onClick={closeBooking}
                    className="mt-6 w-full rounded-xl bg-gradient-to-r from-yellow-500 to-amber-300 py-4 text-sm font-bold text-black transition hover:brightness-110"
                  >
                    বন্ধ করুন
                  </button>
                </motion.div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
