"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Skeleton from "@mui/material/Skeleton";
import { MuiMediaSkeletonCard } from "./LoadingSkeletons";

/**
 * Renders the MUI Wave Skeleton screen right at the start of initial page load,
 * then fades out smoothly once the page has mounted and painted without shifting
 * underlying GSAP ScrollTrigger or Three.js canvas dimensions.
 */
export default function InitialPageLoader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const timer = window.setTimeout(
      () => {
        setVisible(false);
      },
      reduced ? 50 : 750
    );

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[110] bg-[#FAF7F2] overflow-hidden pointer-events-none flex flex-col"
        >
          {/* Top Navbar MUI Wave Placeholder */}
          <div className="border-b border-[#E5DAC8] bg-white/80 px-4 sm:px-6 py-3">
            <div className="max-w-[1296px] mx-auto flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Skeleton
                  animation="wave"
                  variant="circular"
                  width={42}
                  height={42}
                  sx={{ bgcolor: "rgba(44,47,36,0.09)" }}
                />
                <div className="space-y-1.5">
                  <Skeleton
                    animation="wave"
                    height={12}
                    width={140}
                    sx={{ bgcolor: "rgba(44,47,36,0.09)" }}
                  />
                  <Skeleton
                    animation="wave"
                    height={9}
                    width={90}
                    sx={{ bgcolor: "rgba(44,47,36,0.07)" }}
                  />
                </div>
              </div>

              <div className="hidden md:flex items-center gap-3">
                {[64, 68, 64, 96, 72].map((w, idx) => (
                  <Skeleton
                    key={idx}
                    animation="wave"
                    variant="rounded"
                    width={w}
                    height={28}
                    sx={{
                      bgcolor: "rgba(44,47,36,0.08)",
                      borderRadius: "999px",
                    }}
                  />
                ))}
              </div>

              <Skeleton
                animation="wave"
                variant="circular"
                width={38}
                height={38}
                sx={{ bgcolor: "rgba(44,47,36,0.09)" }}
              />
            </div>
          </div>

          {/* Main Initial Page MUI Wave Content Skeleton */}
          <div className="flex-1 max-w-[1296px] w-full mx-auto px-4 sm:px-6 py-5 sm:py-8 space-y-6">
            {/* Hero / Showcase Rectangle Skeleton */}
            <div className="rounded-[24px] overflow-hidden border border-[#E5DAC8] bg-[#17120E] p-5 sm:p-8 flex flex-col justify-end min-h-[280px] sm:min-h-[360px] relative">
              <Skeleton
                animation="wave"
                variant="rectangular"
                sx={{
                  position: "absolute",
                  inset: 0,
                  height: "100%",
                  bgcolor: "rgba(255,255,255,0.06)",
                }}
              />
              <div className="relative z-10 max-w-md space-y-2.5">
                <Skeleton
                  animation="wave"
                  variant="circular"
                  width={54}
                  height={54}
                  sx={{ bgcolor: "rgba(223,192,133,0.22)" }}
                />
                <Skeleton
                  animation="wave"
                  height={12}
                  width="60%"
                  sx={{ bgcolor: "rgba(255,255,255,0.16)" }}
                />
                <Skeleton
                  animation="wave"
                  height={24}
                  width="92%"
                  sx={{ bgcolor: "rgba(255,255,255,0.14)" }}
                />
              </div>
            </div>

            {/* 4 MUI Media Wave Cards Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              <MuiMediaSkeletonCard />
              <div className="hidden sm:block">
                <MuiMediaSkeletonCard />
              </div>
              <div className="hidden lg:block">
                <MuiMediaSkeletonCard />
              </div>
              <div className="hidden lg:block">
                <MuiMediaSkeletonCard />
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
