"use client";

import React from "react";

export type NetworkCountryId = "india" | "china" | "korea";

interface CountryNode {
  id: NetworkCountryId;
  x: number;
  y: number;
  label: string;
  labelDx: number;
  labelDy: number;
  anchor: "start" | "middle" | "end";
}

const NODES: CountryNode[] = [
  { id: "india", x: 714, y: 192, label: "India", labelDx: -12, labelDy: 20, anchor: "end" },
  { id: "china", x: 828, y: 164, label: "China", labelDx: -10, labelDy: -14, anchor: "end" },
  { id: "korea", x: 853, y: 146, label: "South Korea", labelDx: 12, labelDy: -10, anchor: "start" },
];

const CONTINENT_PATHS = [
  // North America
  "M 56 68 L 118 58 L 164 62 L 214 54 L 268 62 L 306 86 L 336 96 L 318 118 L 292 139 L 275 181 L 262 178 L 245 162 L 231 178 L 242 204 L 266 222 L 284 228 L 264 228 L 234 206 L 210 184 L 188 164 L 167 153 L 154 128 L 139 100 L 106 82 L 66 78 Z",
  // Greenland
  "M 342 46 L 376 22 L 424 24 L 444 39 L 418 64 L 382 82 L 352 68 Z",
  // South America
  "M 284 228 L 314 222 L 354 240 L 403 267 L 396 294 L 381 314 L 354 342 L 332 372 L 311 402 L 296 392 L 298 352 L 288 308 L 275 264 L 280 240 Z",
  // Europe
  "M 475 144 L 486 128 L 492 122 L 504 114 L 520 104 L 525 94 L 518 76 L 533 58 L 564 54 L 594 60 L 606 78 L 604 112 L 597 131 L 574 132 L 564 144 L 548 138 L 539 133 L 528 124 L 510 128 L 496 144 Z",
  // UK & Ireland
  "M 476 102 L 488 94 L 492 110 L 479 114 Z",
  // Africa
  "M 483 153 L 528 147 L 562 158 L 589 164 L 614 196 L 642 217 L 622 252 L 611 272 L 602 308 L 574 344 L 552 346 L 542 318 L 536 283 L 526 252 L 514 236 L 482 234 L 458 218 L 453 200 L 468 172 Z",
  // Madagascar
  "M 624 294 L 635 288 L 634 316 L 621 318 Z",
  // Asia Mainland
  "M 600 150 L 604 112 L 606 78 L 636 60 L 672 54 L 728 48 L 784 40 L 848 52 L 914 62 L 968 68 L 946 86 L 926 112 L 892 116 L 866 130 L 858 139 L 858 153 L 848 150 L 839 144 L 833 142 L 839 164 L 826 184 L 806 196 L 803 217 L 788 228 L 789 246 L 776 238 L 774 212 L 758 198 L 747 189 L 732 208 L 715 228 L 702 208 L 692 186 L 674 182 L 652 178 L 640 198 L 612 204 L 602 182 L 598 164 Z",
  // Japan
  "M 868 156 L 882 146 L 894 130 L 903 136 L 888 154 L 872 164 Z",
  // Southeast Asia Islands (Sumatra, Java, Borneo, Philippines)
  "M 766 236 L 782 254 L 792 266 L 776 260 L 762 244 Z",
  "M 794 268 L 818 270 L 816 276 L 792 273 Z",
  "M 806 244 L 824 236 L 828 252 L 812 258 Z",
  "M 836 198 L 846 206 L 850 228 L 839 224 Z",
  // Australia
  "M 817 311 L 846 292 L 868 282 L 894 281 L 914 298 L 925 325 L 912 348 L 896 356 L 874 344 L 848 338 L 819 344 L 812 328 Z",
  // New Zealand
  "M 968 352 L 982 346 L 976 368 L 962 378 Z",
];

interface InteractiveWorldMapProps {
  activeCountry: NetworkCountryId;
  onSelectCountry: (id: NetworkCountryId) => void;
  countryLabels: Record<NetworkCountryId, string>;
}

export function InteractiveWorldMap({
  activeCountry,
  onSelectCountry,
  countryLabels,
}: InteractiveWorldMapProps) {
  const routes: Array<{
    id: string;
    from: NetworkCountryId;
    to: NetworkCountryId;
    d: string;
  }> = [
    {
      id: "india-china",
      from: "india",
      to: "china",
      d: "M 714 192 Q 772 142 828 164",
    },
    {
      id: "china-korea",
      from: "china",
      to: "korea",
      d: "M 828 164 Q 842 138 853 146",
    },
    {
      id: "india-korea",
      from: "india",
      to: "korea",
      d: "M 714 192 Q 778 106 853 146",
    },
  ];

  return (
    <div className="relative w-full bg-white border border-[#E5E7EB] rounded-2xl overflow-hidden shadow-2xs">
      <svg
        viewBox="0 0 1000 440"
        role="img"
        aria-label="Interactive global trade network map highlighting India, China, and South Korea"
        className="w-full h-auto block select-none bg-white"
      >
        <defs>
          <radialGradient id="nodeGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#3899DA" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#3899DA" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Subtle Latitude & Longitude Grid */}
        <g stroke="#F1F5F9" strokeWidth="0.75">
          {[80, 160, 240, 320, 400].map((y) => (
            <line key={`h-${y}`} x1="0" y1={y} x2="1000" y2={y} />
          ))}
          {[125, 250, 375, 500, 625, 750, 875].map((x) => (
            <line key={`v-${x}`} x1={x} y1="0" x2={x} y2="440" />
          ))}
        </g>

        {/* Subtle Light Blue Continents */}
        <g fill="#EAF4FB" stroke="#CBE3F5" strokeWidth="1.1" strokeLinejoin="round">
          {CONTINENT_PATHS.map((d, idx) => (
            <path key={idx} d={d} />
          ))}
        </g>

        {/* Highlighted Trade Corridor Backdrop Glow */}
        <ellipse cx="788" cy="168" rx="115" ry="62" fill="url(#nodeGlow)" />

        {/* Animated Connection Curves */}
        <g fill="none">
          {routes.map((route) => {
            const isConnectedToActive =
              route.from === activeCountry || route.to === activeCountry;
            return (
              <g key={route.id}>
                <path
                  d={route.d}
                  stroke="#3899DA"
                  strokeOpacity={isConnectedToActive ? 0.35 : 0.18}
                  strokeWidth={isConnectedToActive ? 2.4 : 1.6}
                  strokeLinecap="round"
                />
                <path
                  d={route.d}
                  stroke="#3899DA"
                  strokeOpacity={isConnectedToActive ? 1 : 0.6}
                  strokeWidth={isConnectedToActive ? 2.4 : 1.6}
                  strokeDasharray="6 6"
                  strokeLinecap="round"
                  className="animate-trade-flow"
                />
              </g>
            );
          })}
        </g>

        {/* Country Nodes */}
        {NODES.map((node) => {
          const isActive = node.id === activeCountry;
          const displayLabel = countryLabels[node.id] || node.label;

          return (
            <g
              key={node.id}
              onClick={() => onSelectCountry(node.id)}
              onMouseEnter={() => onSelectCountry(node.id)}
              role="button"
              tabIndex={0}
              aria-label={`Select ${displayLabel}`}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onSelectCountry(node.id);
                }
              }}
              className="cursor-pointer focus:outline-none"
            >
              {/* Animated Outer Pulse */}
              <circle
                cx={node.x}
                cy={node.y}
                r={isActive ? 14 : 10}
                fill="#3899DA"
                className="animate-node-pulse"
              />

              {/* Outer Ring */}
              <circle
                cx={node.x}
                cy={node.y}
                r={isActive ? 8 : 6}
                fill="#FFFFFF"
                stroke="#3899DA"
                strokeWidth={isActive ? 3 : 2}
              />

              {/* Inner Core Dot */}
              <circle
                cx={node.x}
                cy={node.y}
                r={isActive ? 3.5 : 2.5}
                fill="#3899DA"
              />

              {/* Country Label Pill */}
              <text
                x={node.x + node.labelDx}
                y={node.y + node.labelDy}
                textAnchor={node.anchor}
                className={`text-[12px] font-bold tracking-tight transition-colors ${
                  isActive ? "fill-[#3899DA]" : "fill-[#17212D]"
                }`}
              >
                {displayLabel}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Subtle Map Caption Bar */}
      <div className="px-5 py-3 border-t border-[#E5E7EB] bg-white flex flex-wrap items-center justify-between gap-3 text-xs text-[#626C78]">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#3899DA]" aria-hidden="true" />
          <span className="font-medium text-[#17212D]">
            {countryLabels.india} ↔ {countryLabels.china} ↔ {countryLabels.korea}
          </span>
        </div>
        <span className="text-[11px] uppercase tracking-wider font-semibold text-[#3899DA]">
          Interactive Trade Map
        </span>
      </div>
    </div>
  );
}
