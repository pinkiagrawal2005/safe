"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/cn";

/**
 * Hand-drawn SVG of a student with a backpack holding an open laptop.
 * Depth is faked with gradients, a rim light and a ground shadow so it reads
 * as a soft "3D" illustration without shipping an image asset.
 */
export function StudentIllustration({ className }: { className?: string }) {
  return (
    <div className={cn("relative", className)}>
      <div className="absolute left-1/2 top-1/2 z-0 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-indigo-300/40 via-violet-300/30 to-transparent blur-3xl" />

      <motion.div
        className="relative z-10"
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <svg
          viewBox="0 0 300 400"
          role="img"
          aria-label="Illustration of a student with a backpack holding a laptop"
          className="h-auto w-full"
        >
          <defs>
            <linearGradient id="miSkin" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f7c9a8" />
              <stop offset="100%" stopColor="#e8b18c" />
            </linearGradient>
            <linearGradient id="miHair" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3b2f4a" />
              <stop offset="100%" stopColor="#251c31" />
            </linearGradient>
            <linearGradient id="miShirt" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#a78bfa" />
              <stop offset="100%" stopColor="#6d28d9" />
            </linearGradient>
            <linearGradient id="miPack" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#6366f1" />
              <stop offset="100%" stopColor="#3730a3" />
            </linearGradient>
            <linearGradient id="miPants" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#475569" />
              <stop offset="100%" stopColor="#334155" />
            </linearGradient>
            <linearGradient id="miLaptop" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#e2e8f0" />
              <stop offset="100%" stopColor="#c3ccd9" />
            </linearGradient>
            <linearGradient id="miScreen" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#a5b4fc" />
              <stop offset="100%" stopColor="#818cf8" />
            </linearGradient>
          </defs>

          {/* ground shadow */}
          <ellipse cx="150" cy="374" rx="94" ry="13" fill="#4f46e5" opacity="0.12" />

          {/* legs */}
          <rect x="122" y="272" width="25" height="76" rx="12" fill="url(#miPants)" />
          <rect x="153" y="272" width="25" height="76" rx="12" fill="url(#miPants)" />

          {/* shoes */}
          <rect x="116" y="338" width="36" height="20" rx="10" fill="#1e293b" />
          <rect x="148" y="338" width="36" height="20" rx="10" fill="#1e293b" />

          {/* backpack (sits behind the torso) */}
          <rect x="62" y="182" width="66" height="108" rx="26" fill="url(#miPack)" />
          <rect x="74" y="216" width="42" height="44" rx="14" fill="#4338ca" opacity="0.85" />
          <rect x="88" y="170" width="16" height="34" rx="8" fill="#4338ca" />

          {/* torso */}
          <rect x="108" y="176" width="84" height="106" rx="34" fill="url(#miShirt)" />
          <path
            d="M122 184 q-10 38 0 84"
            stroke="#ffffff"
            strokeOpacity="0.35"
            strokeWidth="7"
            strokeLinecap="round"
            fill="none"
          />
          {/* backpack straps over the shirt */}
          <path d="M124 190 L138 258" stroke="#4338ca" strokeWidth="9" strokeLinecap="round" />
          <path d="M176 190 L162 258" stroke="#4338ca" strokeWidth="9" strokeLinecap="round" />

          {/* neck + head */}
          <rect x="140" y="158" width="20" height="26" rx="9" fill="#e8b18c" />
          <circle cx="112" cy="130" r="8" fill="url(#miSkin)" />
          <circle cx="188" cy="130" r="8" fill="url(#miSkin)" />
          <circle cx="150" cy="128" r="38" fill="url(#miSkin)" />

          {/* hair */}
          <path
            d="M112 126 C108 86 128 74 150 74 C174 74 194 88 190 128 C187 108 176 100 165 103 C155 106 148 100 139 104 C126 110 116 112 112 126 Z"
            fill="url(#miHair)"
          />

          {/* face */}
          <circle cx="138" cy="130" r="3.4" fill="#1f2937" />
          <circle cx="162" cy="130" r="3.4" fill="#1f2937" />
          <circle cx="127" cy="142" r="6" fill="#f4a4a4" opacity="0.45" />
          <circle cx="173" cy="142" r="6" fill="#f4a4a4" opacity="0.45" />
          <path
            d="M140 145 Q150 155 160 145"
            stroke="#b8735b"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
          />

          {/* arms */}
          <path
            d="M114 196 C100 230 100 270 116 296"
            stroke="url(#miShirt)"
            strokeWidth="21"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M186 196 C200 230 200 270 184 296"
            stroke="url(#miShirt)"
            strokeWidth="21"
            strokeLinecap="round"
            fill="none"
          />

          {/* laptop */}
          <rect x="116" y="244" width="68" height="54" rx="7" fill="#0f172a" />
          <rect x="122" y="250" width="56" height="42" rx="4" fill="url(#miScreen)" />
          <rect x="122" y="250" width="56" height="14" rx="4" fill="#ffffff" opacity="0.25" />
          <rect x="110" y="296" width="80" height="14" rx="6" fill="url(#miLaptop)" />
          <rect x="110" y="296" width="80" height="5" rx="2.5" fill="#ffffff" opacity="0.5" />

          {/* hands */}
          <circle cx="116" cy="298" r="10" fill="url(#miSkin)" />
          <circle cx="184" cy="298" r="10" fill="url(#miSkin)" />
        </svg>
      </motion.div>
    </div>
  );
}
