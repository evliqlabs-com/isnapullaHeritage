"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, ExternalLink, MapPin, Phone, Clock } from "lucide-react";
import { EASE_OUT_EXPO, ScrollReveal } from "@/components/MotionPrimitives";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="bg-white" data-node-id="0:353">
      {/* Top #F9F9F7 Hero Band (Figma Node 0:366) */}
      <section className="bg-[#F9F9F7] pt-8 sm:pt-20 pb-6 sm:pb-56 px-4 sm:px-6 text-left sm:text-center">
        <div className="max-w-[545px] sm:mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
            className="font-display font-medium text-4xl sm:text-6xl lg:text-[74px] leading-[1.05] text-[#2C2F24] mb-3 sm:mb-5"
          >
            Contact Us
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: EASE_OUT_EXPO }}
            className="text-[#495460] text-sm sm:text-lg leading-relaxed sm:leading-7"
          >
            Questions about our Heritage Sawans, wedding &amp; event catering, or
            group dining? Reach us directly or send a note below.
          </motion.p>

          {/* MOBILE INSTANT REACH PILLS */}
          <div className="sm:hidden grid grid-cols-3 gap-2 pt-4">
            <a
              href="tel:+94777262090"
              className="rounded-[14px] bg-white border border-[#DBDFD0] py-3 px-2 flex flex-col items-center gap-1 text-center shadow-2xs active:scale-95 transition-transform"
            >
              <Phone className="w-4 h-4 text-[#AD343E]" />
              <span className="text-[11px] font-bold text-[#2C2F24]">Call Now</span>
            </a>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Isnapulla+Heritage,+75B+Main+Street,+Dharga+Town+12090,+Sri+Lanka"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-[14px] bg-white border border-[#DBDFD0] py-3 px-2 flex flex-col items-center gap-1 text-center shadow-2xs active:scale-95 transition-transform"
            >
              <MapPin className="w-4 h-4 text-[#AD343E]" />
              <span className="text-[11px] font-bold text-[#2C2F24]">Directions</span>
            </a>
            <a
              href="https://www.facebook.com/profile.php?id=100063953413099"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-[14px] bg-[#2C2F24] text-white py-3 px-2 flex flex-col items-center gap-1 text-center shadow-2xs active:scale-95 transition-transform"
            >
              <Clock className="w-4 h-4 text-[#dfc085]" />
              <span className="text-[11px] font-bold">11am–11pm</span>
            </a>
          </div>
        </div>
      </section>

      {/* Overlapping White Form Card + Bottom 3 Info Columns (Figma Nodes 0:371 & 0:355) */}
      <section className="px-4 sm:px-6 pt-4 sm:pt-0 pb-12 sm:pb-24">
        <div className="max-w-[797px] mx-auto mt-0 sm:-mt-44 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: EASE_OUT_EXPO }}
            className="rounded-[22px] sm:rounded-[16px] bg-white figma-card-shadow border border-[#DBDFD0]/70 sm:border-[#F9F9F7] p-5 min-[360px]:p-6 sm:p-10"
            data-node-id="0:371"
          >
            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <CheckCircle2 className="w-14 h-14 text-[#AD343E] mx-auto" />
                <h2 className="font-display font-semibold text-2xl sm:text-3xl text-[#2C2F24]">
                  Message Prepared!
                </h2>
                <p className="text-[#414536] text-base max-w-md mx-auto break-words">
                  Thanks for reaching out, <strong>{form.name}</strong>! You can
                  also message our team directly on Facebook for immediate
                  assistance.
                </p>
                <div className="pt-3 flex flex-wrap justify-center gap-3">
                  <a
                    href="https://www.facebook.com/profile.php?id=100063953413099"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-figma-primary px-7 py-3.5 text-sm inline-flex items-center gap-2"
                  >
                    Visit Facebook Page
                    <ExternalLink className="w-4 h-4" />
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setForm({ name: "", email: "", subject: "", message: "" });
                    }}
                    className="btn-figma-outline px-7 py-3.5 text-sm cursor-pointer"
                  >
                    Send Another
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
                  <div>
                    <label className="block font-bold text-base text-[#2C2F24] mb-2">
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
                      className="w-full min-w-0 h-[52px] sm:h-[60px] rounded-[72px] border border-[#DBDFD0] focus:border-[#AD343E] px-4 sm:px-6 text-base text-[#2C2F24] placeholder-[#737865] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-base text-[#2C2F24] mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                      }
                      placeholder="Enter email address"
                      className="w-full min-w-0 h-[52px] sm:h-[60px] rounded-[72px] border border-[#DBDFD0] focus:border-[#AD343E] px-4 sm:px-6 text-base text-[#2C2F24] placeholder-[#737865] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-base text-[#2C2F24] mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    required
                    value={form.subject}
                    onChange={(e) =>
                      setForm({ ...form, subject: e.target.value })
                    }
                    placeholder="Write a subject (e.g., Catering for 50 guests)"
                    className="w-full min-w-0 h-[52px] sm:h-[60px] rounded-[72px] border border-[#DBDFD0] focus:border-[#AD343E] px-4 sm:px-6 text-base text-[#2C2F24] placeholder-[#737865] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-bold text-base text-[#2C2F24] mb-2">
                    Message
                  </label>
                  <textarea
                    rows={5}
                    required
                    value={form.message}
                    onChange={(e) =>
                      setForm({ ...form, message: e.target.value })
                    }
                    placeholder="Write your message"
                    className="w-full rounded-[16px] border border-[#DBDFD0] focus:border-[#AD343E] p-5 sm:p-6 text-base text-[#2C2F24] placeholder-[#737865] focus:outline-none resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full h-[64px] btn-figma-primary text-base cursor-pointer"
                >
                  Send
                </button>
              </form>
            )}
          </motion.div>

          {/* Bottom 3 Info Columns (Figma Node 0:355) */}
          <div
            className="mt-14 sm:mt-20 grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-10 text-center sm:text-left break-words"
            data-node-id="0:355"
          >
            <div>
              <h3 className="font-bold text-[20px] leading-[26px] text-[#2C2F24] mb-3 sm:mb-4">
                Call Us:
              </h3>
              <div className="space-y-1">
                <a
                  href="tel:+94777262090"
                  className="font-bold text-xl text-[#AD343E] hover:underline block py-1.5 sm:py-0"
                >
                  +94 77 726 2090
                </a>
                <a
                  href="tel:+94342270167"
                  className="font-medium text-base text-[#414536] hover:text-[#AD343E] block py-2 sm:py-0"
                >
                  +94 34 227 0167
                </a>
              </div>
            </div>

            <div>
              <h3 className="font-bold text-[20px] leading-[26px] text-[#2C2F24] mb-3 sm:mb-4">
                Hours:
              </h3>
              <p className="text-[#2C2F24] text-base leading-7">
                Mon–Fri: 11:00am – 10:30pm <br />
                Sat, Sun: 11:00am – 11:00pm
              </p>
            </div>

            <div>
              <h3 className="font-bold text-[20px] leading-[26px] text-[#2C2F24] mb-3 sm:mb-4">
                Our Location:
              </h3>
              <p className="text-[#2C2F24] text-base leading-7">
                75B Main Street, <br />
                Dharga Town 12090, Sri Lanka
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Google Map Location Section */}
      <section className="bg-[#F9F9F7] py-14 sm:py-20 px-4 sm:px-6 border-t border-[#DBDFD0]">
        <div className="max-w-[1296px] mx-auto">
          <ScrollReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <div className="inline-flex items-center gap-2 text-[#AD343E] text-xs font-bold uppercase tracking-[0.2em] mb-2">
                <MapPin className="w-4 h-4" />
                Find Us On The Map
              </div>
              <h2 className="font-display font-semibold text-[28px] min-[360px]:text-3xl sm:text-[40px] leading-tight text-[#2C2F24]">
                Visit Isnapulla Heritage
              </h2>
            </div>

            <a
              href="https://www.google.com/maps/search/?api=1&query=Isnapulla+Heritage,+75B+Main+Street,+Dharga+Town+12090,+Sri+Lanka"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-figma-outline px-6 py-3 text-sm inline-flex items-center gap-2 w-fit"
            >
              Get Directions
              <ExternalLink className="w-4 h-4" />
            </a>
          </ScrollReveal>

          <ScrollReveal className="rounded-[16px] overflow-hidden border border-[#DBDFD0] figma-card-shadow bg-white">
            <iframe
              title="Isnapulla Heritage Restaurant Location Map"
              src="https://maps.google.com/maps?q=Isnapulla+Heritage,+75B+Main+Street,+Dharga+Town+12090,+Sri+Lanka&t=&z=16&ie=UTF8&iwloc=&output=embed"
              width="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block w-full h-[300px] min-[400px]:h-[340px] sm:h-[400px] lg:h-[460px]"
            />
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
