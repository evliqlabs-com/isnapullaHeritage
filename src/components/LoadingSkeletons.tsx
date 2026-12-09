"use client";

import Card from "@mui/material/Card";
import CardHeader from "@mui/material/CardHeader";
import CardContent from "@mui/material/CardContent";
import Skeleton from "@mui/material/Skeleton";

const WAVE_BG = "rgba(44, 47, 36, 0.08)";

/**
 * Heritage-styled MUI Wave Media Skeleton matching the standard
 * Card / CardHeader / Rectangular Media / CardContent wave layout.
 */
export function MuiMediaSkeletonCard({ dark = false }: { dark?: boolean }) {
  const waveSx = {
    bgcolor: dark ? "rgba(255, 255, 255, 0.08)" : WAVE_BG,
  };

  return (
    <Card
      elevation={0}
      sx={{
        width: "100%",
        borderRadius: "16px",
        border: dark
          ? "1px solid rgba(255,255,255,0.1)"
          : "1px solid #DBDFD0",
        bgcolor: dark ? "#1A1511" : "#FFFFFF",
      }}
    >
      <CardHeader
        avatar={
          <Skeleton
            animation="wave"
            variant="circular"
            width={40}
            height={40}
            sx={waveSx}
          />
        }
        title={
          <Skeleton
            animation="wave"
            height={10}
            width="80%"
            sx={{ ...waveSx, mb: "6px" }}
          />
        }
        subheader={
          <Skeleton animation="wave" height={10} width="40%" sx={waveSx} />
        }
      />
      <Skeleton
        sx={{ height: 190, ...waveSx }}
        animation="wave"
        variant="rectangular"
      />
      <CardContent>
        <Skeleton
          animation="wave"
          height={10}
          sx={{ ...waveSx, mb: "6px" }}
        />
        <Skeleton animation="wave" height={10} width="80%" sx={waveSx} />
      </CardContent>
    </Card>
  );
}

/**
 * Full-page MUI Wave Skeleton screen displayed during Suspense route transitions.
 */
export function PageRouteSkeleton() {
  return (
    <div className="min-h-screen bg-[#FAF7F2] px-4 sm:px-6 py-10 sm:py-14">
      <div className="max-w-[1296px] mx-auto space-y-8">
        <div className="space-y-3 max-w-xl">
          <Skeleton
            animation="wave"
            variant="rounded"
            width={140}
            height={22}
            sx={{ bgcolor: WAVE_BG, borderRadius: "999px" }}
          />
          <Skeleton
            animation="wave"
            variant="rounded"
            height={44}
            width="75%"
            sx={{ bgcolor: WAVE_BG, borderRadius: "12px" }}
          />
          <Skeleton
            animation="wave"
            height={14}
            width="92%"
            sx={{ bgcolor: WAVE_BG }}
          />
        </div>

        <Skeleton
          animation="wave"
          variant="rectangular"
          height={180}
          sx={{ bgcolor: WAVE_BG, borderRadius: "20px" }}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[0, 1, 2, 3].map((i) => (
            <MuiMediaSkeletonCard key={i} />
          ))}
        </div>
      </div>
    </div>
  );
}

/**
 * Grid-only Menu cards skeleton (for inline catalog hydration below the Menu heading).
 */
export function MenuGridSkeleton() {
  return (
    <div className="space-y-6">
      {/* Mobile Compact Cards Skeleton */}
      <div className="md:hidden space-y-3">
        {[0, 1, 2, 3].map((i) => (
          <Card
            key={`mob-sk-${i}`}
            elevation={0}
            sx={{
              p: 1.5,
              borderRadius: "18px",
              border: "1px solid #DBDFD0",
              display: "flex",
              gap: 1.75,
              alignItems: "center",
            }}
          >
            <Skeleton
              animation="wave"
              variant="rounded"
              width={96}
              height={96}
              sx={{ bgcolor: WAVE_BG, borderRadius: "14px", flexShrink: 0 }}
            />
            <div className="flex-1 space-y-2">
              <Skeleton
                animation="wave"
                height={12}
                width="78%"
                sx={{ bgcolor: WAVE_BG }}
              />
              <Skeleton
                animation="wave"
                height={10}
                width="95%"
                sx={{ bgcolor: WAVE_BG }}
              />
              <Skeleton
                animation="wave"
                height={10}
                width="45%"
                sx={{ bgcolor: WAVE_BG }}
              />
            </div>
          </Card>
        ))}
      </div>

      {/* Desktop 4-Col MUI Media Wave Cards Skeleton */}
      <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <MuiMediaSkeletonCard key={`desk-sk-${i}`} />
        ))}
      </div>
    </div>
  );
}

/**
 * Dedicated Menu page MUI Wave Skeleton (Suspense full-page fallback).
 */
export function MenuPageSkeleton() {
  return (
    <div className="max-w-[1296px] mx-auto px-4 sm:px-6 py-10 sm:py-16 space-y-8">
      <div className="max-w-xl md:mx-auto space-y-3 md:flex md:flex-col md:items-center">
        <Skeleton
          animation="wave"
          variant="rounded"
          height={48}
          width={240}
          sx={{ bgcolor: WAVE_BG, borderRadius: "14px" }}
        />
        <Skeleton
          animation="wave"
          height={14}
          width="85%"
          sx={{ bgcolor: WAVE_BG }}
        />
        <div className="flex flex-wrap gap-2.5 pt-2 w-full md:justify-center">
          {[110, 125, 115, 130, 120].map((w, idx) => (
            <Skeleton
              key={idx}
              animation="wave"
              variant="rounded"
              width={w}
              height={40}
              sx={{ bgcolor: WAVE_BG, borderRadius: "999px" }}
            />
          ))}
        </div>
      </div>

      {/* Cute top Offer Banner Wave Skeleton */}
      <Skeleton
        animation="wave"
        variant="rounded"
        height={76}
        sx={{ bgcolor: WAVE_BG, borderRadius: "18px" }}
      />

      <MenuGridSkeleton />
    </div>
  );
}

/**
 * Dedicated Offers & Promos Grid Wave Skeleton.
 */
export function OffersPageSkeleton() {
  return (
    <div className="space-y-8">
      <Skeleton
        animation="wave"
        variant="rounded"
        height={280}
        sx={{ bgcolor: WAVE_BG, borderRadius: "24px" }}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[0, 1, 2].map((i) => (
          <MuiMediaSkeletonCard key={i} />
        ))}
      </div>
    </div>
  );
}
