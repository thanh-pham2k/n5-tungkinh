'use client';

/**
 * Calico chibi cat typing on a laptop with sakura petals and paw prints,
 * used in EmptyState for the Kotoba Cozy Design System.
 */
export function KotobaCatIllustration() {
  return (
    <svg
      className="cozy-cat-svg"
      viewBox="0 0 220 140"
      width="190"
      height="121"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      {/* Floating sakura petals */}
      <path d="M34 86c-4-4-2-10 3-11 2 4 1 9-3 11Z" fill="#f5c2c7" opacity="0.85" />
      <path d="M192 94c-3-4 0-10 5-9 1 4-1 8-5 9Z" fill="#f5c2c7" opacity="0.75" />
      <path d="M168 24c-4-2-4-8 1-10 3 3 3 8-1 10Z" fill="#fde2e5" />

      {/* Tiny paw prints */}
      <g fill="#f5c2c7" opacity="0.8">
        <ellipse cx="42" cy="40" rx="5" ry="4" />
        <circle cx="36" cy="33" r="2" />
        <circle cx="42" cy="31" r="2" />
        <circle cx="48" cy="33" r="2" />
      </g>
      <g fill="#f5c2c7" opacity="0.8">
        <ellipse cx="182" cy="54" rx="5" ry="4" />
        <circle cx="176" cy="47" r="2" />
        <circle cx="182" cy="45" r="2" />
        <circle cx="188" cy="47" r="2" />
      </g>

      {/* Soft ground shadow */}
      <ellipse cx="112" cy="122" rx="68" ry="8" fill="#f5ece1" />

      {/* Cat tail */}
      <path
        d="M162 103c12 0 18-8 15-16-2-6-9-6-12-1"
        stroke="#ffb347"
        strokeWidth="10"
        strokeLinecap="round"
      />
      <path
        d="M162 103c12 0 18-8 15-16-2-6-9-6-12-1"
        stroke="#3d3028"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.25"
      />

      {/* Cat body */}
      <ellipse cx="128" cy="96" rx="34" ry="24" fill="#ffffff" stroke="#3d3028" strokeWidth="2.2" />
      {/* Calico back patch */}
      <path d="M138 76c12 3 21 12 22 23-8 4-18 1-23-7-4-6-3-12 1-16Z" fill="#ffb347" />
      <path d="M148 83c6 3 10 9 11 15-5 1-10-1-12-6-2-4-1-7 1-9Z" fill="#5a4a42" opacity="0.85" />

      {/* Cat head */}
      <ellipse cx="112" cy="58" rx="31" ry="26" fill="#ffffff" stroke="#3d3028" strokeWidth="2.2" />

      {/* Left ear (coffee patch) */}
      <path
        d="M86 43L82 22c0-2 2-3 4-2l17 12"
        fill="#5a4a42"
        stroke="#3d3028"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path d="M88 40l-2-12 11 8" fill="#f5c2c7" opacity="0.8" />

      {/* Right ear (honey patch) */}
      <path
        d="M121 32l17-12c2-1 4 0 4 2l-4 21"
        fill="#ffb347"
        stroke="#3d3028"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path d="M126 36l11-8-2 12" fill="#f5c2c7" opacity="0.8" />

      {/* Calico forehead patches */}
      <path d="M85 45c4-9 13-13 22-12-4 8-12 14-22 12Z" fill="#5a4a42" />
      <path d="M119 33c9 0 17 5 20 13-9 2-17-4-20-13Z" fill="#ffb347" />

      {/* Happy closed eyes */}
      <path d="M95 57c2.5 3 6.5 3 9 0" stroke="#3d3028" strokeWidth="2.3" strokeLinecap="round" />
      <path d="M118 57c2.5 3 6.5 3 9 0" stroke="#3d3028" strokeWidth="2.3" strokeLinecap="round" />

      {/* Sakura cheeks */}
      <ellipse cx="91" cy="64" rx="5" ry="3" fill="#f5c2c7" />
      <ellipse cx="131" cy="64" rx="5" ry="3" fill="#f5c2c7" />

      {/* Cute cat mouth (:3) */}
      <path
        d="M107 64c1.5 2 3.5 2 4 0 .5 2 2.5 2 4 0"
        stroke="#3d3028"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Whiskers */}
      <path
        d="M76 58l8 1M76 64l8-1"
        stroke="#3d3028"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.65"
      />
      <path
        d="M138 59l8-1M138 63l8 1"
        stroke="#3d3028"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.65"
      />

      {/* Laptop */}
      <path
        d="M50 78h46c2 0 4 1.5 4.5 3.5l5.5 26.5H58l-8-26.5c-.5-2 .8-3.5 2.5-3.5Z"
        fill="#d8cec4"
        stroke="#3d3028"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M54 82h38l4.5 22H59.5L54 82Z" fill="#fffaf3" opacity="0.7" />
      <rect
        x="58"
        y="107"
        width="56"
        height="7"
        rx="3.5"
        fill="#b8aa9d"
        stroke="#3d3028"
        strokeWidth="2"
      />

      {/* Cat front paws on keyboard */}
      <ellipse cx="98" cy="107" rx="7" ry="4.5" fill="#ffffff" stroke="#3d3028" strokeWidth="2" />
      <ellipse cx="114" cy="107" rx="7" ry="4.5" fill="#ffffff" stroke="#3d3028" strokeWidth="2" />
    </svg>
  );
}

/**
 * Decorative top-right Japanese motif: soft sakura branch and pastel Mount Fuji.
 */
export function CozyScenicAccent() {
  return (
    <div className="cozy-scenic-accent" aria-hidden="true">
      <svg viewBox="0 0 260 150" width="260" height="150" fill="none" focusable="false">
        <defs>
          <linearGradient
            id="cozy-fuji-grad"
            x1="175"
            y1="68"
            x2="175"
            y2="148"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#9ec0e6" stopOpacity="0.62" />
            <stop offset="100%" stopColor="#dce9f7" stopOpacity="0.06" />
          </linearGradient>
        </defs>

        {/* Soft Mount Fuji silhouette */}
        <path
          d="M95 148c28-14 48-44 64-72 4-6 12-6 16 0 16 28 36 58 64 72H95Z"
          fill="url(#cozy-fuji-grad)"
        />
        {/* Fuji snow cap */}
        <path
          d="M159 76c4-6 12-6 16 0l10 17c-5 2-9 0-13-2-4-2-7 1-11 2-4 1-8-1-12-2l10-15Z"
          fill="#ffffff"
          opacity="0.88"
        />

        {/* Sakura branch */}
        <path
          d="M260 18c-34 8-62 12-94 8-14-2-26-7-36-13"
          stroke="#9b7260"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          d="M214 25c-10 10-22 17-36 20"
          stroke="#9b7260"
          strokeWidth="2.4"
          strokeLinecap="round"
        />

        {/* Sakura blossoms */}
        {[
          { x: 146, y: 18, s: 1.0 },
          { x: 184, y: 26, s: 1.15 },
          { x: 224, y: 22, s: 1.05 },
          { x: 196, y: 44, s: 0.9 },
          { x: 242, y: 36, s: 0.95 },
        ].map((b, idx) => (
          <g key={idx} transform={`translate(${b.x} ${b.y}) scale(${b.s})`}>
            <circle cx="0" cy="-6" r="5" fill="#f5c2c7" />
            <circle cx="6" cy="-2" r="5" fill="#f8d1d5" />
            <circle cx="4" cy="5" r="5" fill="#f5c2c7" />
            <circle cx="-4" cy="5" r="5" fill="#f8d1d5" />
            <circle cx="-6" cy="-2" r="5" fill="#f5c2c7" />
            <circle cx="0" cy="0" r="2.5" fill="#ffb347" />
          </g>
        ))}

        {/* Drifting petals */}
        <ellipse
          cx="118"
          cy="44"
          rx="4.5"
          ry="2.5"
          transform="rotate(-25 118 44)"
          fill="#f5c2c7"
          opacity="0.75"
        />
        <ellipse
          cx="154"
          cy="64"
          rx="4"
          ry="2.2"
          transform="rotate(20 154 64)"
          fill="#f5c2c7"
          opacity="0.65"
        />
        <ellipse
          cx="236"
          cy="72"
          rx="4.5"
          ry="2.4"
          transform="rotate(-15 236 72)"
          fill="#fde2e5"
          opacity="0.85"
        />
      </svg>
    </div>
  );
}

/**
 * Friendly rounded honey notebook mark for the Kotoba Lab brand.
 */
export function KotobaBrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      言
    </span>
  );
}
