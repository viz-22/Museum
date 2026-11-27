import React from 'react';

export type CoupleDoodleVariant =
  | 'smile'
  | 'sunflower'
  | 'umbrella'
  | 'chai'
  | 'bench'
  | 'walk';

const VARIANTS: CoupleDoodleVariant[] = [
  'smile',
  'sunflower',
  'umbrella',
  'chai',
  'bench',
  'walk',
];

export function pickCoupleDoodleVariant(index: number): CoupleDoodleVariant {
  return VARIANTS[Math.abs(index) % VARIANTS.length];
}

export const CoupleDoodleSvg: React.FC<{
  variant?: CoupleDoodleVariant;
  className?: string;
}> = ({ variant = 'smile', className = 'w-full h-full' }) => {
  return (
    <svg
      viewBox="0 0 320 360"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`doodle-bg-${variant}`} cx="50%" cy="46%" r="58%">
          <stop offset="0%" stopColor="#EFE5FA" stopOpacity="0.85" />
          <stop offset="65%" stopColor="#FBF6EC" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#F5ECE0" stopOpacity="1" />
        </radialGradient>
      </defs>

      {/* Archival Cream Sketchbook Card Backing */}
      <rect width="320" height="360" fill={`url(#doodle-bg-${variant})`} />
      <rect
        x="16"
        y="16"
        width="288"
        height="328"
        rx="12"
        stroke="#C6A36A"
        strokeOpacity="0.45"
        strokeWidth="1.2"
      />
      <path
        d="M34 318 C34 150, 34 90, 160 44 C286 90, 286 150, 286 318"
        stroke="#C6A36A"
        strokeOpacity="0.25"
        strokeWidth="1"
      />

      {/* Little decorative stars & botanical corners */}
      <circle cx="52" cy="54" r="2.2" fill="#C6A36A" opacity="0.55" />
      <circle cx="268" cy="54" r="2.2" fill="#B69AD6" opacity="0.7" />
      <path
        d="M160 66 L162.5 72 L168.5 74.5 L162.5 77 L160 83 L157.5 77 L151.5 74.5 L157.5 72 Z"
        fill="#F2B830"
        opacity="0.75"
      />

      {/* Ground shadow / sketch baseline */}
      <ellipse cx="160" cy="296" rx="92" ry="10" fill="#B69AD6" fillOpacity="0.22" />
      <path
        d="M66 296 Q160 291 254 296"
        stroke="#49372D"
        strokeOpacity="0.35"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeDasharray="4 6"
      />

      {/* Scene-specific props behind characters */}
      {variant === 'umbrella' && (
        <g>
          {/* Soft doodle raindrops */}
          {[
            [74, 118],
            [98, 92],
            [228, 96],
            [248, 124],
            [62, 164],
            [256, 168],
          ].map(([rx, ry], i) => (
            <path
              key={i}
              d={`M${rx} ${ry} Q${rx - 2} ${ry + 7}, ${rx} ${ry + 11}`}
              stroke="#8065A5"
              strokeWidth="1.6"
              strokeLinecap="round"
              opacity="0.55"
            />
          ))}
          {/* Cozy shared lavender umbrella */}
          <path
            d="M84 166 C94 110, 226 110, 236 166 Q210 156 186 166 Q160 156 134 166 Q110 156 84 166 Z"
            fill="#B69AD6"
            fillOpacity="0.45"
            stroke="#49372D"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d="M160 120 L160 226 C160 234, 152 236, 148 232" stroke="#49372D" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      )}

      {variant === 'bench' && (
        <g>
          {/* Crescent moon & tiny night stars */}
          <path
            d="M236 86 A16 16 0 1 0 254 106 A12 12 0 1 1 236 86 Z"
            fill="#F2B830"
            fillOpacity="0.65"
            stroke="#49372D"
            strokeWidth="1.4"
          />
          {/* Museum garden wooden bench */}
          <rect x="76" y="246" width="168" height="10" rx="4" fill="#D2BA8A" stroke="#49372D" strokeWidth="1.8" />
          <rect x="82" y="218" width="156" height="22" rx="4" fill="#EFE4CE" stroke="#49372D" strokeWidth="1.6" />
          <path d="M90 256 V292 M230 256 V292" stroke="#49372D" strokeWidth="2.6" strokeLinecap="round" />
        </g>
      )}

      {variant === 'chai' && (
        <g>
          {/* Tiny bistro table & two steaming elaichi chai cups */}
          <ellipse cx="160" cy="242" rx="40" ry="7" fill="#D2BA8A" stroke="#49372D" strokeWidth="1.8" />
          <path d="M160 249 V292 M142 292 H178" stroke="#49372D" strokeWidth="2.2" strokeLinecap="round" />
          {/* Cups */}
          <rect x="137" y="226" width="16" height="14" rx="3" fill="#F8F5EF" stroke="#49372D" strokeWidth="1.6" />
          <rect x="167" y="226" width="16" height="14" rx="3" fill="#F8F5EF" stroke="#49372D" strokeWidth="1.6" />
          {/* Steam wisps */}
          <path d="M145 220 Q142 212 146 205" stroke="#8065A5" strokeWidth="1.4" strokeLinecap="round" opacity="0.7" />
          <path d="M175 220 Q178 212 174 205" stroke="#8065A5" strokeWidth="1.4" strokeLinecap="round" opacity="0.7" />
        </g>
      )}

      {/* === LITTLE CHARACTER 1: THE BOY (Left) === */}
      <g transform={variant === 'bench' ? 'translate(0, -14)' : undefined}>
        {/* Legs & shoes */}
        <path d="M112 256 L108 288 M128 256 L132 288" stroke="#49372D" strokeWidth="2.4" strokeLinecap="round" />
        <ellipse cx="107" cy="291" rx="7" ry="4" fill="#49372D" />
        <ellipse cx="133" cy="291" rx="7" ry="4" fill="#49372D" />

        {/* Cozy cream & espresso sweater */}
        <path
          d="M100 212 C100 200, 140 200, 140 212 L142 256 C132 260, 108 260, 98 256 Z"
          fill="#EDE4D5"
          stroke="#49372D"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        {/* Boy arms */}
        <path
          d="M100 216 C92 228, 94 242, 102 246"
          stroke="#49372D"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d={
            variant === 'sunflower' || variant === 'smile'
              ? 'M140 216 C154 222, 166 218, 174 212'
              : 'M140 218 C150 228, 152 238, 148 245'
          }
          stroke="#49372D"
          strokeWidth="2.2"
          strokeLinecap="round"
        />

        {/* Head */}
        <circle cx="120" cy="176" r="24" fill="#FBE8D9" stroke="#49372D" strokeWidth="2.2" />
        {/* Messy doodle hair */}
        <path
          d="M96 174 C96 150, 118 142, 134 148 C142 152, 146 164, 144 172 C138 164, 130 161, 120 163 C110 165, 102 169, 96 174 Z"
          fill="#49372D"
        />
        <path d="M112 149 Q118 140 125 147" stroke="#49372D" strokeWidth="2" strokeLinecap="round" />
        {/* Soft blush & eyes */}
        <circle cx="110" cy="182" r="3" fill="#D6A6AE" opacity="0.65" />
        <circle cx="131" cy="182" r="3" fill="#D6A6AE" opacity="0.65" />
        <circle cx="114" cy="175" r="2" fill="#49372D" />
        <circle cx="128" cy="175" r="2" fill="#49372D" />
        <path d="M116 184 Q122 189 127 184" stroke="#49372D" strokeWidth="1.8" strokeLinecap="round" />
      </g>

      {/* === LITTLE CHARACTER 2: THE GIRL / RAYA DOODLE (Right) === */}
      <g transform={variant === 'bench' ? 'translate(0, -14)' : undefined}>
        {/* Legs & shoes */}
        <path d="M192 258 L190 288 M208 258 L210 288" stroke="#49372D" strokeWidth="2.4" strokeLinecap="round" />
        <ellipse cx="189" cy="291" rx="7" ry="4" fill="#8065A5" />
        <ellipse cx="211" cy="291" rx="7" ry="4" fill="#8065A5" />

        {/* Flowing lavender dress */}
        <path
          d="M184 210 C188 202, 212 202, 216 210 L226 258 C210 264, 190 264, 174 258 Z"
          fill="#D4C0EC"
          stroke="#49372D"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        {/* Girl arms */}
        <path
          d={
            variant === 'sunflower' || variant === 'smile'
              ? 'M184 216 C174 222, 168 218, 166 214'
              : 'M184 216 C174 226, 174 238, 180 244'
          }
          stroke="#49372D"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M216 216 C224 228, 224 240, 216 246"
          stroke="#49372D"
          strokeWidth="2.2"
          strokeLinecap="round"
        />

        {/* Hair behind shoulders */}
        <path
          d="M174 176 C172 198, 176 212, 182 216 M226 176 C228 198, 224 212, 218 216"
          stroke="#49372D"
          strokeWidth="5"
          strokeLinecap="round"
        />
        {/* Head */}
        <circle cx="200" cy="174" r="24" fill="#FBE8D9" stroke="#49372D" strokeWidth="2.2" />
        {/* Hair bangs & tiny sunflower hairpin */}
        <path
          d="M176 172 C176 146, 224 146, 224 172 C216 162, 206 160, 200 163 C192 160, 182 162, 176 172 Z"
          fill="#49372D"
        />
        <circle cx="216" cy="158" r="5" fill="#F2B830" stroke="#49372D" strokeWidth="1.2" />
        <circle cx="216" cy="158" r="2" fill="#49372D" />

        {/* Rosy cheeks & happy smile */}
        <circle cx="188" cy="180" r="3.2" fill="#D6A6AE" opacity="0.72" />
        <circle cx="212" cy="180" r="3.2" fill="#D6A6AE" opacity="0.72" />
        {variant === 'smile' ? (
          <>
            <path d="M189 173 Q192 170 195 173" stroke="#49372D" strokeWidth="1.9" strokeLinecap="round" />
            <path d="M205 173 Q208 170 211 173" stroke="#49372D" strokeWidth="1.9" strokeLinecap="round" />
          </>
        ) : (
          <>
            <circle cx="192" cy="173" r="2" fill="#49372D" />
            <circle cx="208" cy="173" r="2" fill="#49372D" />
          </>
        )}
        <path d="M194 182 Q200 189 206 182" stroke="#49372D" strokeWidth="1.9" strokeLinecap="round" />
      </g>

      {/* Center Sunflower held / shared between them (for smile, sunflower, walk) */}
      {(variant === 'smile' || variant === 'sunflower' || variant === 'walk') && (
        <g transform="translate(160, 202)">
          <path d="M0 10 L-2 36" stroke="#5F7A4D" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M-1 26 C-8 23, -10 19, -8 16 C-4 17, -2 21, -1 26Z" fill="#6D8C59" />
          {Array.from({ length: 12 }).map((_, i) => (
            <ellipse
              key={i}
              cx="0"
              cy="-11"
              rx="3.2"
              ry="7"
              fill={i % 2 === 0 ? '#F2B830' : '#E5A320'}
              transform={`rotate(${i * 30})`}
            />
          ))}
          <circle cx="0" cy="0" r="6.5" fill="#49372D" stroke="#C6A36A" strokeWidth="1" />
        </g>
      )}

      {/* Floating tiny doodle heart between them */}
      <path
        d="M160 144 C156 139, 150 139, 148 143 C146 147, 152 152, 160 158 C168 152, 174 147, 172 143 C170 139, 164 139, 160 144 Z"
        fill="#D6A6AE"
        stroke="#49372D"
        strokeWidth="1.4"
      />

      {/* Tiny butterfly accent on walk */}
      {variant === 'walk' && (
        <g transform="translate(242, 134)">
          <ellipse cx="-4" cy="0" rx="5" ry="3.5" fill="#B69AD6" stroke="#49372D" strokeWidth="1" />
          <ellipse cx="4" cy="0" rx="5" ry="3.5" fill="#F2B830" stroke="#49372D" strokeWidth="1" />
        </g>
      )}
    </svg>
  );
};
