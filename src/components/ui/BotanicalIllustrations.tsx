import React from 'react';
import { AdoreArtwork, TimelineMilestone } from '../../types/museum';

export const SunflowerIllustration: React.FC<{ className?: string }> = ({
  className = 'w-14 h-14',
}) => (
  <svg
    viewBox="0 0 120 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <g stroke="#49372D" strokeWidth="1.2" strokeLinecap="round">
      <path d="M60 72 C60 88, 58 102, 57 114" stroke="#5F7A4D" strokeWidth="2.4" />
      <path
        d="M59 94 C48 90, 42 84, 40 77 C48 79, 55 85, 59 94Z"
        fill="#6D8C59"
        stroke="#4F693F"
      />
      <path
        d="M59 101 C70 97, 77 92, 79 85 C71 87, 64 93, 59 101Z"
        fill="#6D8C59"
        stroke="#4F693F"
      />
    </g>
    <g transform="translate(60, 44)">
      {Array.from({ length: 16 }).map((_, i) => {
        const angle = (i * 360) / 16;
        const fill = i % 2 === 0 ? '#F2B830' : '#E5A320';
        return (
          <path
            key={i}
            d="M0 -11 C5 -22, 6 -33, 0 -39 C-6 -33, -5 -22, 0 -11Z"
            fill={fill}
            stroke="#C68714"
            strokeWidth="0.6"
            transform={`rotate(${angle})`}
          />
        );
      })}
      <circle cx="0" cy="0" r="14" fill="#49372D" stroke="#C6A36A" strokeWidth="1.5" />
      <circle cx="-4" cy="-3" r="1.3" fill="#C6A36A" opacity="0.7" />
      <circle cx="4" cy="-4" r="1.3" fill="#C6A36A" opacity="0.7" />
      <circle cx="0" cy="4" r="1.3" fill="#C6A36A" opacity="0.7" />
      <circle cx="6" cy="2" r="1.1" fill="#C6A36A" opacity="0.6" />
      <circle cx="-5" cy="4" r="1.1" fill="#C6A36A" opacity="0.6" />
    </g>
  </svg>
);

export const LavenderSprigSvg: React.FC<{ className?: string }> = ({
  className = 'w-12 h-12',
}) => (
  <svg
    viewBox="0 0 80 80"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path d="M40 74 L40 18" stroke="#647D5B" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M40 58 C31 54, 28 48, 28 42" stroke="#647D5B" strokeWidth="1.3" />
    <path d="M40 55 C49 51, 52 45, 52 39" stroke="#647D5B" strokeWidth="1.3" />
    {[18, 25, 32, 39, 46].map((y, idx) => (
      <g key={y}>
        <ellipse
          cx={idx % 2 === 0 ? 36 : 37}
          cy={y}
          rx="4"
          ry="2.6"
          transform={`rotate(-28 ${idx % 2 === 0 ? 36 : 37} ${y})`}
          fill="#B69AD6"
        />
        <ellipse
          cx={idx % 2 === 0 ? 44 : 43}
          cy={y + 1}
          rx="4"
          ry="2.6"
          transform={`rotate(28 ${idx % 2 === 0 ? 44 : 43} ${y + 1})`}
          fill="#8065A5"
        />
      </g>
    ))}
    <ellipse cx="40" cy="13" rx="3.2" ry="4.5" fill="#B69AD6" />
  </svg>
);

export const WaxSealSvg: React.FC<{
  color?: string;
  broken?: boolean;
  className?: string;
}> = ({ color = '#C6A36A', broken = false, className = 'w-12 h-12' }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M32 4 C39 5, 45 7, 51 11 C57 15, 59 23, 59 31 C59 40, 56 48, 49 53 C43 58, 37 60, 31 59 C23 59, 15 56, 10 49 C6 43, 4 36, 5 29 C6 21, 9 14, 16 9 C21 6, 26 4, 32 4Z"
      fill={color}
      opacity={broken ? 0.65 : 0.96}
    />
    <circle
      cx="32"
      cy="32"
      r="19"
      stroke="#F8F5EF"
      strokeOpacity="0.6"
      strokeWidth="1.5"
      strokeDasharray={broken ? '4 4' : undefined}
    />
    <text
      x="32"
      y="38"
      textAnchor="middle"
      fill="#F8F5EF"
      fontFamily="Cormorant Garamond, Georgia, serif"
      fontSize="20"
      fontStyle="italic"
      fontWeight="600"
    >
      R
    </text>
  </svg>
);

export const ArtworkCompositionSvg: React.FC<{
  motif: AdoreArtwork['motif'];
  accent: string;
}> = ({ motif, accent }) => {
  return (
    <svg
      viewBox="0 0 280 340"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-full w-full"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`glow-${motif}-${accent.replace('#', '')}`} cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor={accent} stopOpacity="0.32" />
          <stop offset="65%" stopColor="#B69AD6" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#F8F5EF" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="280" height="340" fill="#FBF8F3" />
      <rect
        width="280"
        height="340"
        fill={`url(#glow-${motif}-${accent.replace('#', '')})`}
      />
      <rect
        x="18"
        y="18"
        width="244"
        height="304"
        stroke="#C6A36A"
        strokeOpacity="0.35"
        strokeWidth="0.9"
      />
      <path
        d="M44 290 C44 170, 44 115, 140 62 C236 115, 236 170, 236 290"
        stroke={accent}
        strokeOpacity="0.28"
        strokeWidth="1"
      />

      {motif === 'sunflower' && (
        <g transform="translate(80, 95) scale(1.0)">
          <SunflowerIllustration className="w-32 h-32" />
        </g>
      )}
      {motif === 'lavender' && (
        <g transform="translate(84, 92)">
          <LavenderSprigSvg className="w-28 h-28" />
        </g>
      )}
      {motif === 'light' && (
        <g transform="translate(140, 165)">
          <circle cx="0" cy="0" r="64" stroke={accent} strokeWidth="1" strokeOpacity="0.55" />
          <circle cx="0" cy="0" r="42" stroke="#C6A36A" strokeWidth="1" strokeOpacity="0.7" />
          <circle cx="0" cy="0" r="18" fill={accent} fillOpacity="0.28" />
          <path d="M0 -84 L0 84 M-84 0 L84 0" stroke="#C6A36A" strokeOpacity="0.35" />
        </g>
      )}
      {motif === 'wave' && (
        <g stroke={accent} strokeWidth="1.4" strokeOpacity="0.65">
          {[0, 1, 2, 3, 4].map((i) => (
            <path
              key={i}
              d={`M48 ${142 + i * 16} Q 95 ${122 + i * 12}, 140 ${142 + i * 16} T 232 ${142 + i * 16}`}
            />
          ))}
        </g>
      )}
      {motif === 'star' && (
        <g transform="translate(140, 165)" stroke="#C6A36A" strokeWidth="1.2">
          <path d="M0 -62 L12 -12 L62 0 L12 12 L0 62 L-12 12 L-62 0 L-12 -12 Z" fill={accent} fillOpacity="0.2" />
          <circle cx="0" cy="0" r="34" stroke={accent} strokeDasharray="3 5" />
        </g>
      )}
      {motif === 'heart' && (
        <g transform="translate(140, 168)">
          <path
            d="M0 36 C-42 6, -54 -22, -32 -38 C-16 -49, 0 -32, 0 -22 C0 -32, 16 -49, 32 -38 C54 -22, 42 6, 0 36Z"
            fill={accent}
            fillOpacity="0.26"
            stroke={accent}
            strokeWidth="1.4"
          />
          <circle cx="0" cy="-6" r="56" stroke="#C6A36A" strokeOpacity="0.35" />
        </g>
      )}
    </svg>
  );
};

export const StoryMotifSvg: React.FC<{ motif: TimelineMilestone['motif'] }> = ({
  motif,
}) => (
  <svg
    viewBox="0 0 180 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="h-24 w-36 text-[#8065A5]"
    aria-hidden="true"
  >
    <rect
      x="6"
      y="6"
      width="168"
      height="108"
      rx="6"
      stroke="#C6A36A"
      strokeOpacity="0.45"
    />
    {motif === 'sunrise' && (
      <g>
        <path d="M24 88 H156" stroke="#C6A36A" strokeWidth="1.2" />
        <path d="M52 88 A38 38 0 0 1 128 88" fill="#F2B830" fillOpacity="0.28" stroke="#C6A36A" />
        <path d="M90 30 V42 M54 44 L62 52 M126 44 L118 52" stroke="#C6A36A" strokeWidth="1.2" />
      </g>
    )}
    {motif === 'hills' && (
      <g>
        <path d="M18 92 Q56 42 96 86 T162 84" stroke="#8065A5" strokeWidth="1.5" fill="#B69AD6" fillOpacity="0.16" />
        <path d="M18 96 Q78 58 142 96" stroke="#647D5B" strokeWidth="1.2" />
      </g>
    )}
    {motif === 'books' && (
      <g stroke="#49372D" strokeWidth="1.3">
        <path d="M36 86 C56 76, 74 78, 90 88 C106 78, 124 76, 144 86 V42 C124 34, 106 36, 90 46 C74 36, 56 34, 36 42 Z" fill="#F8F5EF" />
        <path d="M90 46 V88" stroke="#C6A36A" />
      </g>
    )}
    {motif === 'arch' && (
      <g stroke="#8065A5" strokeWidth="1.3">
        <path d="M46 94 V56 A44 44 0 0 1 134 56 V94" fill="#B69AD6" fillOpacity="0.14" />
        <path d="M62 94 V60 A28 28 0 0 1 118 60 V94" stroke="#C6A36A" />
      </g>
    )}
    {motif === 'horizon' && (
      <g>
        <path d="M24 88 H156" stroke="#C6A36A" strokeWidth="1.2" />
        <path d="M42 88 L74 42 L106 88" stroke="#8065A5" strokeWidth="1.3" fill="#B69AD6" fillOpacity="0.15" />
        <path d="M84 88 L112 52 L140 88" stroke="#C6A36A" strokeWidth="1.3" />
      </g>
    )}
  </svg>
);
