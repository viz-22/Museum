import React from 'react';
import type { CoupleDoodleVariant } from '../../types/museum';

export type { CoupleDoodleVariant };

const GENERAL_VARIANTS: CoupleDoodleVariant[] = [
  'smile',
  'sunflower',
  'umbrella',
  'chai',
  'bench',
  'walk',
];

export const MEMORY_DOODLE_OPTIONS: {
  value: CoupleDoodleVariant;
  label: string;
}[] = [
  { value: 'night-walk', label: 'Night Campus Walk' },
  { value: 'cab-drive', label: 'Cab Drive Together' },
  { value: 'video-call', label: 'Late-Night Google Meet' },
  { value: 'small-fight', label: 'Little Fight & Make-Up' },
  { value: 'reels', label: 'Sharing Reels & Laughs' },
  { value: 'whatsapp', label: 'WhatsApp Texts' },
  { value: 'holding-hands', label: 'Holding Hands' },
  { value: 'sattva-night', label: 'Late Night at Sattva' },
  { value: 'walk', label: 'Afternoon Stroll' },
  { value: 'chai', label: 'Elaichi Chai Pause' },
  { value: 'umbrella', label: 'Shared Umbrella' },
  { value: 'bench', label: 'Moonlit Bench' },
];

export function pickCoupleDoodleVariant(index: number): CoupleDoodleVariant {
  return GENERAL_VARIANTS[Math.abs(index) % GENERAL_VARIANTS.length];
}

const NIGHT_VARIANTS = new Set<CoupleDoodleVariant>([
  'night-walk',
  'cab-drive',
  'video-call',
  'whatsapp',
  'sattva-night',
]);

/**
 * Reusable doodle of the little Boy character (espresso hair, cream sweater).
 */
const BoyCharacter: React.FC<{
  cx: number;
  armPose?: 'neutral' | 'reach-right' | 'hold-phone' | 'cross-pout' | 'wave-screen';
  mood?: 'happy' | 'blush-peek' | 'sleepy-smile';
  seated?: boolean;
  scale?: number;
}> = ({
  cx,
  armPose = 'neutral',
  mood = 'happy',
  seated = false,
  scale = 1,
}) => {
  const dx = cx - 120;
  const dy = seated ? -14 : 0;

  return (
    <g transform={`translate(${dx}, ${dy}) scale(${scale})`}>
      {/* Legs & shoes */}
      {!seated ? (
        <>
          <path
            d="M112 256 L108 288 M128 256 L132 288"
            stroke="#49372D"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <ellipse cx="107" cy="291" rx="7" ry="4" fill="#49372D" />
          <ellipse cx="133" cy="291" rx="7" ry="4" fill="#49372D" />
        </>
      ) : (
        <>
          <path
            d="M112 256 L108 274 M128 256 L132 274"
            stroke="#49372D"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <ellipse cx="108" cy="276" rx="6.5" ry="3.8" fill="#49372D" />
          <ellipse cx="132" cy="276" rx="6.5" ry="3.8" fill="#49372D" />
        </>
      )}

      {/* Cozy cream sweater */}
      <path
        d="M100 212 C100 200, 140 200, 140 212 L142 256 C132 260, 108 260, 98 256 Z"
        fill="#EDE4D5"
        stroke="#49372D"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />

      {/* Left arm */}
      <path
        d={
          armPose === 'cross-pout'
            ? 'M100 218 C94 230, 108 236, 120 232'
            : 'M100 216 C92 228, 94 242, 102 246'
        }
        stroke="#49372D"
        strokeWidth="2.2"
        strokeLinecap="round"
      />

      {/* Right arm */}
      <path
        d={
          armPose === 'reach-right'
            ? 'M140 216 C152 224, 160 228, 162 232'
            : armPose === 'hold-phone'
              ? 'M140 216 C148 224, 152 222, 149 212'
              : armPose === 'wave-screen'
                ? 'M140 214 C150 206, 154 198, 150 190'
                : armPose === 'cross-pout'
                  ? 'M140 218 C144 230, 130 236, 118 232'
                  : 'M140 218 C150 228, 152 238, 148 245'
        }
        stroke="#49372D"
        strokeWidth="2.2"
        strokeLinecap="round"
      />

      {/* Little phone in hand */}
      {armPose === 'hold-phone' && (
        <rect
          x="145"
          y="200"
          width="11"
          height="17"
          rx="2.5"
          fill="#F8F5EF"
          stroke="#49372D"
          strokeWidth="1.6"
        />
      )}

      {/* Head */}
      <circle
        cx="120"
        cy="176"
        r="24"
        fill="#FBE8D9"
        stroke="#49372D"
        strokeWidth="2.2"
      />
      {/* Messy doodle hair */}
      <path
        d="M96 174 C96 150, 118 142, 134 148 C142 152, 146 164, 144 172 C138 164, 130 161, 120 163 C110 165, 102 169, 96 174 Z"
        fill="#49372D"
      />
      <path
        d="M112 149 Q118 140 125 147"
        stroke="#49372D"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Soft blush & eyes */}
      <circle cx="110" cy="182" r="3" fill="#D6A6AE" opacity="0.65" />
      <circle cx="131" cy="182" r="3" fill="#D6A6AE" opacity="0.65" />
      {mood === 'blush-peek' ? (
        <>
          <path
            d="M111 169 L117 171 M125 171 L131 169"
            stroke="#49372D"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <circle cx="116" cy="175" r="2" fill="#49372D" />
          <circle cx="130" cy="175" r="2" fill="#49372D" />
          <path
            d="M117 185 Q121 183 125 185"
            stroke="#49372D"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </>
      ) : (
        <>
          <circle cx="114" cy="175" r="2" fill="#49372D" />
          <circle cx="128" cy="175" r="2" fill="#49372D" />
          <path
            d="M116 184 Q122 189 127 184"
            stroke="#49372D"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </>
      )}
    </g>
  );
};

/**
 * Reusable doodle of the little Girl / Raya character (lavender dress, sunflower clip).
 */
const GirlCharacter: React.FC<{
  cx: number;
  armPose?: 'neutral' | 'reach-left' | 'hold-phone' | 'cross-pout' | 'lean-left';
  mood?: 'happy' | 'smiling-eyes' | 'blush-peek';
  seated?: boolean;
}> = ({
  cx,
  armPose = 'neutral',
  mood = 'happy',
  seated = false,
}) => {
  const dx = cx - 200;
  const dy = seated ? -14 : 0;

  return (
    <g transform={`translate(${dx}, ${dy})`}>
      {/* Legs & shoes */}
      {!seated ? (
        <>
          <path
            d="M192 258 L190 288 M208 258 L210 288"
            stroke="#49372D"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <ellipse cx="189" cy="291" rx="7" ry="4" fill="#8065A5" />
          <ellipse cx="211" cy="291" rx="7" ry="4" fill="#8065A5" />
        </>
      ) : (
        <>
          <path
            d="M192 258 L190 274 M208 258 L210 274"
            stroke="#49372D"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <ellipse cx="189" cy="276" rx="6.5" ry="3.8" fill="#8065A5" />
          <ellipse cx="211" cy="276" rx="6.5" ry="3.8" fill="#8065A5" />
        </>
      )}

      {/* Flowing lavender dress */}
      <path
        d="M184 210 C188 202, 212 202, 216 210 L226 258 C210 264, 190 264, 174 258 Z"
        fill="#D4C0EC"
        stroke="#49372D"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />

      {/* Left arm */}
      <path
        d={
          armPose === 'reach-left'
            ? 'M184 216 C172 224, 164 228, 162 232'
            : armPose === 'hold-phone'
              ? 'M184 216 C174 224, 168 220, 172 211'
              : armPose === 'lean-left'
                ? 'M184 216 C174 222, 168 218, 164 214'
                : armPose === 'cross-pout'
                  ? 'M184 218 C180 230, 194 236, 204 232'
                  : 'M184 216 C174 226, 174 238, 180 244'
        }
        stroke="#49372D"
        strokeWidth="2.2"
        strokeLinecap="round"
      />

      {/* Right arm */}
      <path
        d={
          armPose === 'cross-pout'
            ? 'M216 218 C220 230, 206 236, 196 232'
            : 'M216 216 C224 228, 224 240, 216 246'
        }
        stroke="#49372D"
        strokeWidth="2.2"
        strokeLinecap="round"
      />

      {/* Little phone in hand */}
      {armPose === 'hold-phone' && (
        <rect
          x="164"
          y="199"
          width="11"
          height="17"
          rx="2.5"
          fill="#F8F5EF"
          stroke="#49372D"
          strokeWidth="1.6"
        />
      )}

      {/* Hair behind shoulders */}
      <path
        d="M174 176 C172 198, 176 212, 182 216 M226 176 C228 198, 224 212, 218 216"
        stroke="#49372D"
        strokeWidth="5"
        strokeLinecap="round"
      />

      {/* Head */}
      <circle
        cx="200"
        cy="174"
        r="24"
        fill="#FBE8D9"
        stroke="#49372D"
        strokeWidth="2.2"
      />
      {/* Hair bangs & tiny sunflower hairpin */}
      <path
        d="M176 172 C176 146, 224 146, 224 172 C216 162, 206 160, 200 163 C192 160, 182 162, 176 172 Z"
        fill="#49372D"
      />
      <circle
        cx="216"
        cy="158"
        r="5"
        fill="#F2B830"
        stroke="#49372D"
        strokeWidth="1.2"
      />
      <circle cx="216" cy="158" r="2" fill="#49372D" />

      {/* Rosy cheeks & eyes */}
      <circle cx="188" cy="180" r="3.2" fill="#D6A6AE" opacity="0.72" />
      <circle cx="212" cy="180" r="3.2" fill="#D6A6AE" opacity="0.72" />
      {mood === 'smiling-eyes' ? (
        <>
          <path
            d="M189 173 Q192 170 195 173"
            stroke="#49372D"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          <path
            d="M205 173 Q208 170 211 173"
            stroke="#49372D"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          <path
            d="M194 182 Q200 189 206 182"
            stroke="#49372D"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
        </>
      ) : mood === 'blush-peek' ? (
        <>
          <path
            d="M189 169 L195 171 M205 171 L211 169"
            stroke="#49372D"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <circle cx="190" cy="175" r="2" fill="#49372D" />
          <circle cx="206" cy="175" r="2" fill="#49372D" />
          <path
            d="M195 184 Q200 182 205 184"
            stroke="#49372D"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </>
      ) : (
        <>
          <circle cx="192" cy="173" r="2" fill="#49372D" />
          <circle cx="208" cy="173" r="2" fill="#49372D" />
          <path
            d="M194 182 Q200 189 206 182"
            stroke="#49372D"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
        </>
      )}
    </g>
  );
};

export const CoupleDoodleSvg: React.FC<{
  variant?: CoupleDoodleVariant;
  className?: string;
}> = ({ variant = 'smile', className = 'w-full h-full' }) => {
  const isNight = NIGHT_VARIANTS.has(variant);

  return (
    <svg
      viewBox="0 0 320 360"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`doodle-bg-${variant}`} cx="50%" cy="44%" r="60%">
          {isNight ? (
            <>
              <stop offset="0%" stopColor="#DDD0F0" stopOpacity="0.95" />
              <stop offset="65%" stopColor="#ECE3F6" stopOpacity="0.98" />
              <stop offset="100%" stopColor="#F5ECE0" stopOpacity="1" />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor="#EFE5FA" stopOpacity="0.85" />
              <stop offset="65%" stopColor="#FBF6EC" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#F5ECE0" stopOpacity="1" />
            </>
          )}
        </radialGradient>
        <radialGradient id={`lamp-glow-${variant}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F5C953" stopOpacity="0.48" />
          <stop offset="100%" stopColor="#F5C953" stopOpacity="0" />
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
        strokeOpacity="0.48"
        strokeWidth="1.2"
      />
      <path
        d="M34 318 C34 150, 34 90, 160 44 C286 90, 286 150, 286 318"
        stroke="#C6A36A"
        strokeOpacity="0.28"
        strokeWidth="1"
      />

      {/* Night Sky Arch Backdrop for nocturnal scenes */}
      {isNight && (
        <g>
          <path
            d="M40 218 C40 120, 40 96, 160 52 C280 96, 280 120, 280 218 Z"
            fill="#3B2D4A"
            fillOpacity="0.14"
          />
          {/* Twinkling little night stars */}
          {[
            [78, 102],
            [114, 84],
            [208, 86],
            [246, 108],
            [92, 134],
          ].map(([sx, sy], i) => (
            <circle
              key={i}
              cx={sx}
              cy={sy}
              r={i % 2 === 0 ? 1.8 : 1.3}
              fill="#F2B830"
              opacity="0.85"
            />
          ))}
          {/* Crescent Moon */}
          <path
            d="M238 82 A14 14 0 1 0 254 100 A10.5 10.5 0 1 1 238 82 Z"
            fill="#F2B830"
            fillOpacity="0.78"
            stroke="#49372D"
            strokeWidth="1.3"
          />
        </g>
      )}

      {/* Little decorative stars & botanical corners */}
      <circle cx="52" cy="54" r="2.2" fill="#C6A36A" opacity="0.55" />
      <circle cx="268" cy="54" r="2.2" fill="#B69AD6" opacity="0.7" />
      <path
        d="M160 64 L162.5 70 L168.5 72.5 L162.5 75 L160 81 L157.5 75 L151.5 72.5 L157.5 70 Z"
        fill="#F2B830"
        opacity="0.78"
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

      {/* ================= GENERAL SCENES ================= */}

      {variant === 'umbrella' && (
        <g>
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
          <path
            d="M84 166 C94 110, 226 110, 236 166 Q210 156 186 166 Q160 156 134 166 Q110 156 84 166 Z"
            fill="#B69AD6"
            fillOpacity="0.45"
            stroke="#49372D"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M160 120 L160 226 C160 234, 152 236, 148 232"
            stroke="#49372D"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <BoyCharacter cx={120} />
          <GirlCharacter cx={200} />
        </g>
      )}

      {variant === 'bench' && (
        <g>
          <path
            d="M236 86 A16 16 0 1 0 254 106 A12 12 0 1 1 236 86 Z"
            fill="#F2B830"
            fillOpacity="0.65"
            stroke="#49372D"
            strokeWidth="1.4"
          />
          <rect
            x="76"
            y="246"
            width="168"
            height="10"
            rx="4"
            fill="#D2BA8A"
            stroke="#49372D"
            strokeWidth="1.8"
          />
          <rect
            x="82"
            y="218"
            width="156"
            height="22"
            rx="4"
            fill="#EFE4CE"
            stroke="#49372D"
            strokeWidth="1.6"
          />
          <path
            d="M90 256 V292 M230 256 V292"
            stroke="#49372D"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <BoyCharacter cx={122} seated />
          <GirlCharacter cx={198} seated />
        </g>
      )}

      {variant === 'chai' && (
        <g>
          <ellipse
            cx="160"
            cy="242"
            rx="40"
            ry="7"
            fill="#D2BA8A"
            stroke="#49372D"
            strokeWidth="1.8"
          />
          <path
            d="M160 249 V292 M142 292 H178"
            stroke="#49372D"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <rect
            x="137"
            y="226"
            width="16"
            height="14"
            rx="3"
            fill="#F8F5EF"
            stroke="#49372D"
            strokeWidth="1.6"
          />
          <rect
            x="167"
            y="226"
            width="16"
            height="14"
            rx="3"
            fill="#F8F5EF"
            stroke="#49372D"
            strokeWidth="1.6"
          />
          <path
            d="M145 220 Q142 212 146 205"
            stroke="#8065A5"
            strokeWidth="1.4"
            strokeLinecap="round"
            opacity="0.7"
          />
          <path
            d="M175 220 Q178 212 174 205"
            stroke="#8065A5"
            strokeWidth="1.4"
            strokeLinecap="round"
            opacity="0.7"
          />
          <BoyCharacter cx={114} />
          <GirlCharacter cx={206} />
        </g>
      )}

      {(variant === 'smile' || variant === 'sunflower' || variant === 'walk') && (
        <g>
          <BoyCharacter cx={120} armPose={variant === 'walk' ? 'reach-right' : 'neutral'} />
          <GirlCharacter
            cx={200}
            armPose={variant === 'walk' ? 'reach-left' : 'lean-left'}
            mood={variant === 'smile' ? 'smiling-eyes' : 'happy'}
          />
          {/* Shared sunflower */}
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
          {variant === 'walk' && (
            <g transform="translate(242, 134)">
              <ellipse cx="-4" cy="0" rx="5" ry="3.5" fill="#B69AD6" stroke="#49372D" strokeWidth="1" />
              <ellipse cx="4" cy="0" rx="5" ry="3.5" fill="#F2B830" stroke="#49372D" strokeWidth="1" />
            </g>
          )}
        </g>
      )}

      {/* ================= MEMORY-SPECIFIC SCENES ================= */}

      {/* 1. Night walks in Oasis campus */}
      {variant === 'night-walk' && (
        <g>
          {/* Oasis Campus pathway trees & warm streetlamp */}
          <ellipse cx="66" cy="186" rx="22" ry="30" fill="#7D9672" fillOpacity="0.35" stroke="#49372D" strokeWidth="1.4" />
          <path d="M66 216 V288" stroke="#49372D" strokeWidth="2" strokeLinecap="round" />

          {/* Campus Lamp Post */}
          <circle cx="250" cy="128" r="36" fill={`url(#lamp-glow-${variant})`} />
          <path d="M250 132 V292 M238 292 H262" stroke="#49372D" strokeWidth="2.2" strokeLinecap="round" />
          <path
            d="M241 132 L244 118 H256 L259 132 Z"
            fill="#F6D56B"
            stroke="#49372D"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />

          {/* Winding night campus path */}
          <path
            d="M90 296 Q160 278 242 296"
            stroke="#C6A36A"
            strokeWidth="1.6"
            strokeOpacity="0.65"
          />

          <BoyCharacter cx={126} armPose="reach-right" />
          <GirlCharacter cx={194} armPose="reach-left" mood="smiling-eyes" />
        </g>
      )}

      {/* 2. Cab drives to office and back home */}
      {variant === 'cab-drive' && (
        <g>
          {/* Soft passing city lights */}
          <rect x="52" y="138" width="24" height="58" rx="3" fill="#8065A5" fillOpacity="0.18" />
          <rect x="82" y="122" width="28" height="74" rx="3" fill="#8065A5" fillOpacity="0.14" />
          <rect x="216" y="130" width="26" height="66" rx="3" fill="#8065A5" fillOpacity="0.16" />

          {/* Cozy Cab Body */}
          <path
            d="M66 220 L86 154 C90 144, 102 140, 120 140 H200 C218 140, 230 144, 234 154 L254 220 Z"
            fill="#F7EFE2"
            stroke="#49372D"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          {/* Cab rear/side panoramic window showing them sitting together */}
          <rect
            x="92"
            y="149"
            width="136"
            height="68"
            rx="14"
            fill="#DFD3F0"
            stroke="#49372D"
            strokeWidth="1.8"
          />
          {/* Little characters clipped inside window */}
          <g transform="translate(0, -14)">
            <circle cx="132" cy="186" r="17" fill="#FBE8D9" stroke="#49372D" strokeWidth="2" />
            <path d="M115 184 C115 168, 134 162, 146 168 C150 172, 151 178, 149 184 C143 178, 126 177, 115 184 Z" fill="#49372D" />
            <circle cx="127" cy="186" r="1.7" fill="#49372D" />
            <circle cx="137" cy="186" r="1.7" fill="#49372D" />
            <path d="M129 192 Q132 195 135 192" stroke="#49372D" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M118 205 C118 198, 146 198, 146 205 L147 229 H117 Z" fill="#EDE4D5" stroke="#49372D" strokeWidth="1.8" />

            <circle cx="188" cy="186" r="17" fill="#FBE8D9" stroke="#49372D" strokeWidth="2" />
            <path d="M171 184 C171 166, 205 166, 205 184 C198 176, 178 176, 171 184 Z" fill="#49372D" />
            <circle cx="199" cy="173" r="4" fill="#F2B830" stroke="#49372D" strokeWidth="1" />
            <circle cx="183" cy="186" r="1.7" fill="#49372D" />
            <circle cx="193" cy="186" r="1.7" fill="#49372D" />
            <path d="M185 192 Q188 196 191 192" stroke="#49372D" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M174 205 C174 198, 202 198, 202 205 L204 229 H172 Z" fill="#D4C0EC" stroke="#49372D" strokeWidth="1.8" />
          </g>

          {/* Lower car body & headlights */}
          <rect
            x="56"
            y="214"
            width="208"
            height="50"
            rx="16"
            fill="#E5D5EE"
            stroke="#49372D"
            strokeWidth="2.2"
          />
          <rect x="114" y="232" width="92" height="14" rx="5" fill="#F8F5EF" stroke="#49372D" strokeWidth="1.4" />
          <circle cx="78" cy="238" r="9" fill="#F6D56B" stroke="#49372D" strokeWidth="1.6" />
          <circle cx="242" cy="238" r="9" fill="#F6D56B" stroke="#49372D" strokeWidth="1.6" />
          {/* Wheels */}
          <rect x="74" y="264" width="28" height="22" rx="7" fill="#49372D" />
          <rect x="218" y="264" width="28" height="22" rx="7" fill="#49372D" />
        </g>
      )}

      {/* 3. Late night Google Meet calls */}
      {variant === 'video-call' && (
        <g>
          {/* Cozy desk */}
          <rect x="64" y="250" width="192" height="10" rx="4" fill="#D2BA8A" stroke="#49372D" strokeWidth="1.8" />
          <path d="M84 260 V294 M236 260 V294" stroke="#49372D" strokeWidth="2.4" strokeLinecap="round" />

          {/* Glowing laptop showing Google Meet window */}
          <rect x="148" y="148" width="112" height="84" rx="9" fill="#F8F5EF" stroke="#49372D" strokeWidth="2.2" />
          <rect x="156" y="156" width="96" height="62" rx="5" fill="#E8DDF7" stroke="#49372D" strokeWidth="1.4" />
          {/* Meet camera bar dots */}
          <circle cx="194" cy="225" r="3" fill="#6D8C59" />
          <circle cx="204" cy="225" r="3" fill="#F2B830" />
          <circle cx="214" cy="225" r="3" fill="#D6A6AE" />

          {/* Girl smiling on the Google Meet screen */}
          <circle cx="204" cy="182" r="16" fill="#FBE8D9" stroke="#49372D" strokeWidth="1.8" />
          <path d="M188 180 C188 162, 220 162, 220 180 C213 172, 195 172, 188 180 Z" fill="#49372D" />
          <circle cx="215" cy="170" r="3.5" fill="#F2B830" stroke="#49372D" strokeWidth="1" />
          <path d="M196 181 Q198 179 200 181 M208 181 Q210 179 212 181" stroke="#49372D" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M200 187 Q204 191 208 187" stroke="#49372D" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M188 218 C188 202, 220 202, 220 218 Z" fill="#D4C0EC" stroke="#49372D" strokeWidth="1.6" />

          {/* Laptop keyboard base */}
          <path d="M138 238 H266 L256 250 H148 Z" fill="#EDE4D5" stroke="#49372D" strokeWidth="1.8" strokeLinejoin="round" />

          {/* Boy sitting warmly beside the laptop */}
          <BoyCharacter cx={104} armPose="wave-screen" seated />
        </g>
      )}

      {/* 4. Small fights with you */}
      {variant === 'small-fight' && (
        <g>
          {/* Cute little grumpy doodle squiggle clouds */}
          <path
            d="M110 122 C110 116, 118 115, 120 120 C123 115, 130 117, 128 123 C131 126, 125 131, 118 128 C113 130, 108 126, 110 122 Z"
            fill="#EDE4D5"
            stroke="#49372D"
            strokeWidth="1.5"
          />
          <path
            d="M194 122 C194 116, 202 115, 204 120 C207 115, 214 117, 212 123 C215 126, 209 131, 202 128 C197 130, 192 126, 194 122 Z"
            fill="#E8DDF7"
            stroke="#49372D"
            strokeWidth="1.5"
          />

          {/* Both crossing arms, glancing sideways toward the center heart */}
          <BoyCharacter cx={108} armPose="cross-pout" mood="blush-peek" />
          <GirlCharacter cx={212} armPose="cross-pout" mood="blush-peek" />

          {/* Tiny dotted glance lines meeting at a warm heart */}
          <path
            d="M140 176 H151 M169 176 H180"
            stroke="#D6A6AE"
            strokeWidth="1.5"
            strokeDasharray="2.5 3"
          />
        </g>
      )}

      {/* 5. Those reels sharing and lovely talks */}
      {variant === 'reels' && (
        <g>
          {/* Musical notes & laughter doodles above */}
          <path d="M96 124 V108 L108 104 V120" stroke="#8065A5" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="93" cy="124" r="3" fill="#8065A5" />
          <circle cx="105" cy="120" r="3" fill="#8065A5" />

          <path
            d="M222 114 Q230 104 238 114 Q244 122 232 126 L226 132 L226 125 Q218 122 222 114 Z"
            fill="#F8F5EF"
            stroke="#49372D"
            strokeWidth="1.4"
          />

          <BoyCharacter cx={120} armPose="reach-right" />
          <GirlCharacter cx={200} armPose="lean-left" mood="smiling-eyes" />

          {/* Shared phone in the middle playing a reel */}
          <rect
            x="149"
            y="196"
            width="22"
            height="34"
            rx="4"
            fill="#30243A"
            stroke="#49372D"
            strokeWidth="1.8"
          />
          <rect x="152" y="200" width="16" height="25" rx="2" fill="#EFE5FA" />
          <polygon points="157,208 157,218 165,213" fill="#8065A5" />
        </g>
      )}

      {/* 6. WhatsApp texts with you */}
      {variant === 'whatsapp' && (
        <g>
          {/* Floating WhatsApp message bubbles between them */}
          <rect
            x="118"
            y="108"
            width="62"
            height="20"
            rx="9"
            fill="#DFF1E3"
            stroke="#49372D"
            strokeWidth="1.5"
          />
          <line x1="128" y1="118" x2="158" y2="118" stroke="#49372D" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M164 118 L167 121 L172 115" stroke="#5A8F69" strokeWidth="1.6" strokeLinecap="round" />

          <rect
            x="146"
            y="134"
            width="64"
            height="20"
            rx="9"
            fill="#F8F5EF"
            stroke="#49372D"
            strokeWidth="1.5"
          />
          <line x1="156" y1="144" x2="188" y2="144" stroke="#8065A5" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="198" cy="144" r="3" fill="#D6A6AE" />

          <BoyCharacter cx={110} armPose="hold-phone" />
          <GirlCharacter cx={210} armPose="hold-phone" mood="smiling-eyes" />
        </g>
      )}

      {/* 7. Holding hands */}
      {variant === 'holding-hands' && (
        <g>
          {/* Warm golden halo around their clasped hands */}
          <circle cx="160" cy="232" r="24" fill={`url(#lamp-glow-${variant})`} />
          <BoyCharacter cx={126} armPose="reach-right" />
          <GirlCharacter cx={194} armPose="reach-left" mood="smiling-eyes" />
          {/* Clasped hands heart sparkle */}
          <circle cx="160" cy="232" r="6" fill="#FBE8D9" stroke="#49372D" strokeWidth="1.8" />
          <path
            d="M160 212 C158 209, 154 209, 153 211 C152 214, 156 217, 160 220 C164 217, 168 214, 167 211 C166 209, 162 209, 160 212 Z"
            fill="#F2B830"
            stroke="#49372D"
            strokeWidth="1"
          />
        </g>
      )}

      {/* 8. Sitting at Sattva logo at late night */}
      {variant === 'sattva-night' && (
        <g>
          {/* Illuminated Architectural SATTVA Landmark Sign behind bench */}
          <rect
            x="104"
            y="108"
            width="112"
            height="34"
            rx="7"
            fill="#30243A"
            stroke="#C6A36A"
            strokeWidth="2"
          />
          <text
            x="160"
            y="130"
            textAnchor="middle"
            fill="#F5D98E"
            fontSize="14"
            fontWeight="700"
            letterSpacing="3.2"
            fontFamily="Georgia, serif"
          >
            SATTVA
          </text>
          {/* Soft ambient glow beneath sign */}
          <ellipse cx="160" cy="144" rx="46" ry="8" fill="#F5C953" fillOpacity="0.22" />

          {/* Stone plaza ledge / bench */}
          <rect
            x="72"
            y="246"
            width="176"
            height="12"
            rx="4"
            fill="#D8CFC6"
            stroke="#49372D"
            strokeWidth="1.8"
          />
          <rect
            x="84"
            y="258"
            width="152"
            height="32"
            rx="3"
            fill="#EDE6DF"
            stroke="#49372D"
            strokeWidth="1.6"
          />

          <BoyCharacter cx={124} armPose="reach-right" seated />
          <GirlCharacter cx={196} armPose="reach-left" mood="smiling-eyes" seated />
        </g>
      )}

      {/* Floating tiny doodle heart between them (shown on non-video-call variants) */}
      {variant !== 'video-call' && (
        <path
          d={
            variant === 'whatsapp'
              ? 'M160 166 C157 162, 152 162, 150 165 C148 168, 153 172, 160 177 C167 172, 172 168, 170 165 C168 162, 163 162, 160 166 Z'
              : variant === 'small-fight'
                ? 'M160 168 C156 163, 150 163, 148 167 C146 171, 152 176, 160 182 C168 176, 174 171, 172 167 C170 163, 164 163, 160 168 Z'
                : 'M160 144 C156 139, 150 139, 148 143 C146 147, 152 152, 160 158 C168 152, 174 147, 172 143 C170 139, 164 139, 160 144 Z'
          }
          fill="#D6A6AE"
          stroke="#49372D"
          strokeWidth="1.4"
        />
      )}
    </svg>
  );
};
