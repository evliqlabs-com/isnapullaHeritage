"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  ShoppingBag,
  MapPin,
  ExternalLink,
  ArrowUpRight,
} from "lucide-react";
import { useOrder } from "@/context/OrderContext";
import { EASE_OUT_EXPO } from "@/components/MotionPrimitives";

export default function BookPage() {
  const { items, subtotal, setDrawerOpen, formatPrice } = useOrder();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    date: "",
    time: "07:30 PM",
    name: "",
    phone: "",
    persons: "4 Persons (Heritage Sawan)",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="bg-[#F9F9F7]">
      {/* Top Heading Band (Figma Node 0:605) */}
      <section className="pt-8 sm:pt-20 pb-6 sm:pb-48 px-4 sm:px-6 text-center" data-node-id="0:605">
        <div className="max-w-[576px] mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
            className="font-display font-medium text-4xl min-[380px]:text-[42px] sm:text-6xl lg:text-[74px] leading-[1.05] text-[#2C2F24] mb-3 sm:mb-5"
          >
            Book A Table
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: EASE_OUT_EXPO }}
            className="text-[#495460] text-sm sm:text-lg leading-relaxed sm:leading-7 max-w-md sm:max-w-none mx-auto"
          >
            Reserve your table for dine-in or pre-book a 4 or 6 person Heritage
            Sawan &amp; catering package for your group.
          </motion.p>
        </div>
      </section>

      {/* Overlapping Form Card + Map Visual Section (Figma Nodes 0:611 & 0:603) */}
      <section className="relative pb-0">
        {/* Form Card overlapping the boundary */}
        <div className="max-w-[812px] mx-auto px-4 sm:px-6 mt-0 sm:-mt-36 relative z-20">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: EASE_OUT_EXPO }}
            className="rounded-[22px] sm:rounded-[16px] bg-white figma-card-shadow border border-[#DBDFD0]/70 sm:border-[#F9F9F7] p-5 sm:p-12 overflow-hidden"
            data-node-id="0:611"
          >
            {submitted ? (
              <div className="py-10 text-center space-y-4">
                <CheckCircle2 className="w-14 h-14 text-[#AD343E] mx-auto" />
                <h2 className="font-display font-semibold text-2xl sm:text-3xl text-[#2C2F24]">
                  Reservation Request Ready!
                </h2>
                <p className="text-[#414536] text-base max-w-md mx-auto break-words">
                  Thank you, <strong>{form.name}</strong>! Your booking for{" "}
                  <strong>{form.persons}</strong> at <strong>{form.time}</strong>{" "}
                  {form.date ? `on ${form.date}` : ""} has been prepared. Message
                  our Facebook desk to confirm instant availability.
                </p>
                <div className="pt-3 flex flex-wrap justify-center gap-3">
                  <a
                    href="https://www.facebook.com/profile.php?id=100063953413099"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-figma-primary px-7 py-3.5 text-sm inline-flex items-center gap-2"
                  >
                    Message on Facebook
                    <ExternalLink className="w-4 h-4" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="btn-figma-outline px-7 py-3.5 text-sm cursor-pointer"
                  >
                    Modify Booking
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
                {items.length > 0 && (
                  <div className="p-4 rounded-[12px] bg-[#F9F9F7] border border-[#DBDFD0] flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 text-sm text-[#2C2F24] min-w-0">
                      <ShoppingBag className="w-4 h-4 text-[#AD343E] shrink-0" />
                      <span>
                        <strong>{items.length} pre-selected dish(es)</strong>{" "}
                        attached ({formatPrice(subtotal)})
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setDrawerOpen(true)}
                      className="min-h-10 sm:min-h-0 text-xs font-bold text-[#AD343E] hover:underline cursor-pointer"
                    >
                      View / Edit Tray
                    </button>
                  </div>
                )}

                {/* Row 1: Date & Time */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
                  <div className="min-w-0">
                    <label className="block font-bold text-sm sm:text-base text-[#2C2F24] mb-2">
                      Date
                    </label>
                    <input
                      type="date"
                      required
                      value={form.date}
                      onChange={(e) =>
                        setForm({ ...form, date: e.target.value })
                      }
                      className="block w-full max-w-full min-w-0 appearance-none bg-white h-[52px] sm:h-[60px] rounded-[72px] border border-[#DBDFD0] focus:border-[#AD343E] px-4 sm:px-6 text-base text-[#2C2F24] focus:outline-none"
                    />
                  </div>
                  <div className="min-w-0">
                    <label className="block font-bold text-sm sm:text-base text-[#2C2F24] mb-2">
                      Time
                    </label>
                    {/* Mobile Quick-Tap Time Chips (clean wrapped grid, zero overflow) */}
                    <div className="grid grid-cols-3 min-[380px]:grid-cols-4 sm:hidden gap-2">
                      {[
                        "12:00 PM",
                        "01:30 PM",
                        "06:00 PM",
                        "06:30 PM",
                        "07:30 PM",
                        "08:30 PM",
                        "09:30 PM",
                      ].map((t) => {
                        const active = form.time === t;
                        return (
                          <button
                            key={t}
                            type="button"
                            onClick={() => setForm({ ...form, time: t })}
                            className={`px-2 py-2.5 rounded-full text-[11px] font-bold border text-center transition-colors cursor-pointer ${
                              active
                                ? "bg-[#2C2F24] border-[#2C2F24] text-white"
                                : "bg-[#F9F9F7] border-[#DBDFD0] text-[#414536]"
                            }`}
                          >
                            {t}
                          </button>
                        );
                      })}
                    </div>
                    <select
                      value={form.time}
                      onChange={(e) =>
                        setForm({ ...form, time: e.target.value })
                      }
                      className="hidden sm:block w-full min-w-0 h-[52px] sm:h-[60px] rounded-[72px] border border-[#DBDFD0] focus:border-[#AD343E] px-4 sm:px-6 text-base text-[#2C2F24] bg-white focus:outline-none"
                    >
                      {[
                        "12:00 PM",
                        "01:30 PM",
                        "06:00 PM",
                        "06:30 PM",
                        "07:30 PM",
                        "08:30 PM",
                        "09:30 PM",
                      ].map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Row 2: Name & Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
                  <div className="min-w-0">
                    <label className="block font-bold text-sm sm:text-base text-[#2C2F24] mb-2">
                      Name
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                      }
                      placeholder="Enter your name"
                      className="block w-full min-w-0 h-[52px] sm:h-[60px] rounded-[72px] border border-[#DBDFD0] focus:border-[#AD343E] px-4 sm:px-6 text-base text-[#2C2F24] placeholder-[#737865] focus:outline-none"
                    />
                  </div>
                  <div className="min-w-0">
                    <label className="block font-bold text-sm sm:text-base text-[#2C2F24] mb-2">
                      Phone
                    </label>
                    <input
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) =>
                        setForm({ ...form, phone: e.target.value })
                      }
                      placeholder="+94 7X XXX XXXX"
                      className="block w-full min-w-0 h-[52px] sm:h-[60px] rounded-[72px] border border-[#DBDFD0] focus:border-[#AD343E] px-4 sm:px-6 text-base text-[#2C2F24] placeholder-[#737865] focus:outline-none"
                    />
                  </div>
                </div>

                {/* Row 3: Total Person */}
                <div className="min-w-0">
                  <label className="block font-bold text-sm sm:text-base text-[#2C2F24] mb-2">
                    Total Person / Package
                  </label>
                  {/* Mobile Quick-Tap Package Chips */}
                  <div className="grid grid-cols-2 gap-2 sm:hidden">
                    {[
                      { label: "1 Person", value: "1 Person" },
                      { label: "2 Persons", value: "2 Persons (Set Menu / Dine-In)" },
                      { label: "4 Persons (Sawan)", value: "4 Persons (Heritage Sawan)" },
                      { label: "6 Persons (Sawan)", value: "6 Persons (Grand Heritage Sawan)" },
                      { label: "8–12 Persons", value: "8–12 Persons (Group Table)" },
                      { label: "25+ Catering", value: "25+ Guests (Event Catering Inquiry)" },
                    ].map((p) => {
                      const active = form.persons === p.value;
                      return (
                        <button
                          key={p.value}
                          type="button"
                          onClick={() => setForm({ ...form, persons: p.value })}
                          className={`px-3 py-2.5 rounded-xl text-xs font-bold border text-center transition-colors cursor-pointer ${
                            active
                              ? "bg-[#2C2F24] border-[#2C2F24] text-white"
                              : "bg-[#F9F9F7] border-[#DBDFD0] text-[#414536]"
                          }`}
                        >
                          {p.label}
                        </button>
                      );
                    })}
                  </div>
                  <select
                    value={form.persons}
                    onChange={(e) =>
                      setForm({ ...form, persons: e.target.value })
                    }
                    className="hidden sm:block w-full min-w-0 h-[52px] sm:h-[60px] rounded-[72px] border border-[#DBDFD0] focus:border-[#AD343E] px-4 sm:px-6 text-base text-[#2C2F24] bg-white focus:outline-none"
                  >
                    {[
                      "1 Person",
                      "2 Persons (Set Menu / Dine-In)",
                      "4 Persons (Heritage Sawan)",
                      "6 Persons (Grand Heritage Sawan)",
                      "8–12 Persons (Group Table)",
                      "25+ Guests (Event Catering Inquiry)",
                    ].map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full h-[54px] sm:h-[64px] btn-figma-primary text-base cursor-pointer"
                >
                  Book A Table
                </button>
              </form>
            )}
          </motion.div>

          {/* Large Gathering WhatsApp Catering Block */}
          <div className="mt-6 sm:mt-8 space-y-4">
            <p className="text-sm sm:text-base text-[#574D42] text-left sm:text-center leading-relaxed">
              Planning a larger gathering? Ask about catering for 25+ guests.
            </p>
            <a
              href="https://wa.me/94777262090?text=Hello%20Isnapulla%20Heritage!%20I%27d%20like%20to%20inquire%20about%20catering%20for%2025%2B%20guests."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-fit sm:mx-auto sm:px-10 rounded-full border border-[#CFC3B2] bg-[#F3EDE3]/60 hover:bg-[#EFE7DB] text-[#19140F] py-3.5 px-6 font-ui font-semibold text-sm flex items-center justify-center gap-1.5 transition-colors active:scale-[0.99]"
            >
              <span>Inquire on WhatsApp</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" />
            </a>
          </div>
        </div>

        {/* Map Backdrop Band Beneath Card (Figma Node 0:603) */}
        <div
          className="relative py-10 px-4 sm:py-16 mt-10 sm:mt-14 z-10 overflow-hidden bg-[#E8ECE2] border-t border-[#DBDFD0] flex items-center justify-center"
          data-node-id="0:603"
          style={{
            backgroundImage:
              "radial-gradient(#ADB29E 1px, transparent 1px), linear-gradient(to right, rgba(219,223,208,0.45) 1px, transparent 1px), linear-gradient(to bottom, rgba(219,223,208,0.45) 1px, transparent 1px)",
            backgroundSize: "24px 24px, 96px 96px, 96px 96px",
          }}
        >
          <div className="w-full max-w-2xl sm:w-auto bg-white/95 backdrop-blur-md rounded-[18px] sm:rounded-[16px] p-5 sm:px-6 sm:py-4 border border-[#DBDFD0] figma-card-shadow flex flex-col sm:flex-row items-center gap-3.5 sm:gap-4 text-center sm:text-left">
            <div className="w-11 h-11 rounded-full bg-[#AD343E] text-white flex items-center justify-center shrink-0">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <div className="font-bold text-base text-[#2C2F24] break-words">
                Isnapulla Heritage Restaurant &amp; Catering
              </div>
              <div className="text-sm text-[#414536]">
                Visit our official Facebook page for live directions &amp; daily
                Sawan specials
              </div>
            </div>
            <a
              href="https://www.facebook.com/profile.php?id=100063953413099"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-figma-outline px-5 py-2.5 min-h-10 text-xs shrink-0 inline-flex items-center gap-1.5"
            >
              Open Facebook
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
