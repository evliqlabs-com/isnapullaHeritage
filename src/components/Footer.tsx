"use client";

import { useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const emptySubscribe = () => () => {};

export default function Footer() {
  const pathname = usePathname();
  const year = useSyncExternalStore(
    emptySubscribe,
    () => new Date().getFullYear(),
    () => 2026
  );

  if (pathname?.startsWith("/admin")) return null;

  return (
    <footer className="bg-[#474747] text-white pt-12 sm:pt-20 pb-28 md:pb-12">
      <div className="max-w-[1296px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 pb-10 sm:pb-16 border-b border-[#414536]">
          {/* Col 1: Brand + Social */}
          <div className="col-span-2 lg:col-span-6 space-y-5 sm:space-y-6">
            <Link href="/" className="flex items-center gap-3 w-fit">
              <div className="relative w-11 h-11 sm:w-12 sm:h-12 rounded-full overflow-hidden border border-[#c9a66b]/45 shrink-0">
                <Image
                  src="/logo.png"
                  alt="Isnapulla Heritage"
                  fill
                  sizes="48px"
                  className="object-contain"
                />
              </div>
              <div>
                <span className="font-display font-semibold text-xl sm:text-[25px] leading-tight text-white block">
                  Isnapulla Heritage
                </span>
                <span className="font-ui text-[10px] sm:text-xs font-semibold tracking-[0.2em] uppercase text-[#DBDFD0] block">
                  Restaurant &amp; Catering
                </span>
              </div>
            </Link>

            <p className="text-[#ADB29E] text-base leading-6 max-w-md lg:max-w-[293px]">
              Bold contemporary flavours crafted fresh in the pot — from signature
              4 &amp; 6 person Sawans to sizzling Kottu, mojitos, and full-service
              event catering.
            </p>

            {/* Figma 35px Red Social Circles */}
            <div className="flex items-center gap-3">
              {[
                {
                  name: "Facebook",
                  href: "https://www.facebook.com/profile.php?id=100063953413099",
                  icon: (
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                  ),
                },
                {
                  name: "Instagram",
                  href: "https://www.facebook.com/profile.php?id=100063953413099",
                  icon: (
                    <>
                      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                    </>
                  ),
                },
                {
                  name: "X",
                  href: "https://www.facebook.com/profile.php?id=100063953413099",
                  icon: (
                    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
                  ),
                },
              ].map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.name}
                  className="w-[35px] h-[35px] rounded-full bg-[#AD343E] hover:bg-[#942932] flex items-center justify-center transition-transform hover:-translate-y-0.5"
                >
                  <svg
                    className="w-4 h-4 text-white"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    {s.icon}
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Col 2: Pages */}
          <div className="lg:col-span-3">
            <h4 className="font-bold text-base text-white mb-5 sm:mb-8">Pages</h4>
            <ul className="space-y-3.5 sm:space-y-4 text-[#DBDFD0] text-base">
              {[
                { label: "Home", href: "/" },
                { label: "About", href: "/about" },
                { label: "Menu", href: "/menu" },
                { label: "Book A Table", href: "/book" },
                { label: "Offers & Promos", href: "/offers" },
                { label: "Contact", href: "/contact" },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-white transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Menu Categories */}
          <div className="lg:col-span-3">
            <h4 className="font-bold text-base text-white mb-5 sm:mb-8">Menu Highlights</h4>
            <ul className="space-y-3.5 sm:space-y-4 text-[#DBDFD0] text-base">
              {[
                { label: "Heritage Sawan", href: "/menu?tab=sawan" },
                { label: "Rice & Kottu", href: "/menu?tab=rice-kottu" },
                { label: "Masala & Devil", href: "/menu?tab=curries-devil" },
                { label: "Pasta & Omelette", href: "/menu?tab=pasta-omelette" },
                { label: "Juices & Mojitos", href: "/menu?tab=drinks" },
                { label: "Shakes & Desserts", href: "/menu?tab=desserts" },
              ].map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="hover:text-white transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 text-center text-[#ADB29E] text-sm sm:text-base">
          Copyright © {year} Isnapulla Heritage Restaurant &amp; Catering — Taste of
          the Pot. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
