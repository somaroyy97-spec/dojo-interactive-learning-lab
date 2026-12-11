import React, { useId } from 'react';

interface HeroArtworkProps {
  className?: string;
  variant?: 'desktop' | 'mobile';
}

export const HeroArtwork: React.FC<HeroArtworkProps> = ({
  className = '',
  variant = 'desktop',
}) => {
  const uid = useId().replace(/:/g, '');
  const id = (name: string) => `dojo-${name}-${uid}`;

  // Mobile uses a closer crop centered on the sun, torii, pine, and karate practitioner
  const viewBox = variant === 'mobile' ? '330 28 570 432' : '0 0 920 480';

  return (
    <svg
      viewBox={viewBox}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Japanese ink-print landscape with a large textured vermilion setting sun, misty mountains, a torii gate, a dark pine branch, and a female karate practitioner in a gi looking toward the sun"
      className={className}
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        {/* Woodblock grain filter scoped with unique instance ID */}
        <filter id={id('sun-grain')} x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.72"
            numOctaves="2"
            seed="17"
            result="noise"
          />
          <feColorMatrix
            type="matrix"
            values="1 0 0 0 0  0 0.32 0 0 0  0 0.22 0 0 0  0 0 0 0.18 0"
            in="noise"
            result="tintedNoise"
          />
          <feComposite in="tintedNoise" in2="SourceGraphic" operator="atop" result="textured" />
          <feBlend in="SourceGraphic" in2="textured" mode="multiply" />
        </filter>

        <radialGradient id={id('sun-glow')} cx="64%" cy="46%" r="50%">
          <stop offset="0%" stopColor="#ff5138" stopOpacity="0.44" />
          <stop offset="46%" stopColor="#ff5138" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#0d1013" stopOpacity="0" />
        </radialGradient>

        <linearGradient id={id('sun-disc')} x1="570" y1="80" x2="650" y2="375" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ff684a" />
          <stop offset="55%" stopColor="#ff5138" />
          <stop offset="100%" stopColor="#cc331f" />
        </linearGradient>

        <linearGradient id={id('mountain-far')} x1="0" y1="210" x2="0" y2="410" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1d242d" />
          <stop offset="100%" stopColor="#0d1013" />
        </linearGradient>

        <linearGradient id={id('mountain-mid')} x1="0" y1="255" x2="0" y2="440" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#141a21" />
          <stop offset="100%" stopColor="#0d1013" />
        </linearGradient>

        <linearGradient id={id('mist-grad')} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#f5f0e5" stopOpacity="0" />
          <stop offset="32%" stopColor="#f5f0e5" stopOpacity="0.24" />
          <stop offset="68%" stopColor="#ff927d" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#f5f0e5" stopOpacity="0" />
        </linearGradient>

        <linearGradient id={id('gi-shade')} x1="555" y1="265" x2="635" y2="455" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#f5f0e5" />
          <stop offset="58%" stopColor="#e2dacb" />
          <stop offset="100%" stopColor="#bcb3a4" />
        </linearGradient>

        <linearGradient id={id('gi-shadow')} x1="570" y1="275" x2="620" y2="445" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#d2c8b6" />
          <stop offset="100%" stopColor="#928a7d" />
        </linearGradient>

        <linearGradient id={id('left-fade')} x1="0" y1="0" x2="340" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0d1013" stopOpacity="1" />
          <stop offset="55%" stopColor="#0d1013" stopOpacity="0.74" />
          <stop offset="100%" stopColor="#0d1013" stopOpacity="0" />
        </linearGradient>

        <linearGradient id={id('bottom-fade')} x1="0" y1="415" x2="0" y2="480" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0d1013" stopOpacity="0" />
          <stop offset="100%" stopColor="#0d1013" stopOpacity="1" />
        </linearGradient>
      </defs>

      {/* Base ink sky canvas */}
      <rect width="920" height="480" fill="#0d1013" />

      {/* Subtle architectural notebook ruling lines in upper sky */}
      <g opacity="0.065" stroke="#f5f0e5" strokeWidth="1">
        <line x1="180" y1="68" x2="880" y2="68" />
        <line x1="240" y1="128" x2="880" y2="128" />
        <line x1="280" y1="188" x2="880" y2="188" />
      </g>

      {/* Atmospheric horizon glow */}
      <rect width="920" height="480" fill={`url(#${id('sun-glow')})`} />

      {/* Huge Textured Vermilion Setting Sun */}
      <g filter={`url(#${id('sun-grain')})`}>
        <circle cx="592" cy="216" r="144" fill={`url(#${id('sun-disc')})`} />
        {/* Delicate woodblock ink-wash bands inside the sun */}
        <path
          d="M466 250C520 245 646 255 718 247"
          stroke="#0d1013"
          strokeOpacity="0.1"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path
          d="M482 280C548 274 640 282 704 276"
          stroke="#0d1013"
          strokeOpacity="0.14"
          strokeWidth="6"
          strokeLinecap="round"
        />
      </g>

      {/* Far receding mountain range */}
      <path
        d="M80 390 L215 288 L302 320 L418 232 L516 286 L618 242 L738 296 L840 228 L920 272 L920 480 L80 480 Z"
        fill={`url(#${id('mountain-far')})`}
      />

      {/* Drifting upper valley mist */}
      <g className="dojo-mist-1">
        <path
          d="M170 318 C270 296 365 328 485 304 C595 282 710 314 865 292 L865 336 C715 352 585 326 470 344 C355 362 255 338 170 348 Z"
          fill={`url(#${id('mist-grad')})`}
        />
      </g>

      {/* Mid-ground mountain ridge */}
      <path
        d="M130 430 L265 336 L372 356 L472 296 L568 338 L684 310 L795 344 L920 302 L920 480 L130 480 Z"
        fill={`url(#${id('mountain-mid')})`}
      />

      {/* Traditional Torii Gate perched on mid-ridge looking into the sun */}
      <g transform="translate(428 242)" fill="#0d1013">
        <path d="M-8 6 C14 14 66 14 88 6 L84 13 C64 19 16 19 -4 13 Z" />
        <rect x="2" y="13" width="76" height="4" rx="1" />
        <rect x="4" y="25" width="72" height="4.5" rx="1" />
        <rect x="37" y="16" width="6" height="10" />
        <path d="M16 15 L22 15 L19 72 L12 72 Z" />
        <path d="M58 15 L64 15 L68 72 L61 72 Z" />
        <path d="M22 18 L19.8 66" stroke="#ff6c54" strokeOpacity="0.38" strokeWidth="1" />
        <path d="M58 18 L60.2 66" stroke="#ff6c54" strokeOpacity="0.38" strokeWidth="1" />
      </g>

      {/* Lower drifting atmospheric mist */}
      <g className="dojo-mist-2">
        <path
          d="M220 374 C345 352 470 384 610 360 C720 342 820 364 920 350 L920 395 C800 404 695 384 580 398 C455 412 330 392 220 404 Z"
          fill={`url(#${id('mist-grad')})`}
        />
      </g>

      {/* Dark Windswept Pine framing upper-right */}
      <g fill="#0b0e11">
        <path d="M920 48 C878 66 842 94 794 114 C758 129 724 132 694 146 L702 154 C736 142 772 138 812 121 C854 103 886 84 920 72 Z" />
        <path d="M846 98 C822 122 798 144 764 162 L770 168 C806 151 834 130 858 104 Z" />
        <path d="M674 144 C692 126 734 122 758 138 C744 148 708 154 674 144 Z" />
        <path d="M726 118 C754 96 806 94 836 114 C812 126 766 132 726 118 Z" />
        <path d="M792 84 C826 56 882 50 920 68 L920 96 C882 104 832 104 792 84 Z" />
        <path d="M736 164 C760 148 796 148 820 162 C798 174 762 176 736 164 Z" />
        <path d="M828 134 C856 116 894 114 920 126 L920 148 C890 154 854 150 828 134 Z" />
      </g>

      {/* Windblown Leaves drifting across the sunset */}
      <g fill="#191112" stroke="#ff5138" strokeOpacity="0.38" strokeWidth="0.7">
        <g className="dojo-leaf-1">
          <path d="M768 158 C775 153 782 155 785 160 C779 164 772 163 768 158 Z" />
        </g>
        <g className="dojo-leaf-2">
          <path d="M812 192 C818 188 825 190 827 195 C821 198 815 197 812 192 Z" />
        </g>
        <g className="dojo-leaf-3">
          <path d="M724 176 C730 172 736 174 738 178 C733 181 727 180 724 176 Z" />
        </g>
      </g>

      {/* Foreground Cliff / Ridge */}
      <path
        d="M320 480 C395 446 475 426 568 418 C660 410 756 420 858 394 L920 382 L920 480 Z"
        fill="#0b0e11"
      />
      <path
        d="M465 428 C535 416 615 412 695 418"
        stroke="#ff5138"
        strokeOpacity="0.24"
        strokeWidth="1.5"
        strokeLinecap="round"
      />

      {/* Lone Female Karate Practitioner seen from behind looking at the setting sun */}
      <g transform="translate(574 236)">
        <ellipse cx="42" cy="196" rx="44" ry="7" fill="#06080a" opacity="0.85" />

        {/* Back-view head & tied hair */}
        <g>
          <g className="dojo-hair-tail">
            <path
              d="M44 20 C52 24 58 36 55 52 C53 60 48 66 44 69 C45 58 46 46 42 35 C40 29 39 24 44 20 Z"
              fill="#0d1013"
            />
            <path
              d="M47 26 C53 33 54 45 50 56"
              stroke="#ff6c54"
              strokeOpacity="0.32"
              strokeWidth="1"
              strokeLinecap="round"
            />
          </g>
          <ellipse cx="38" cy="24" rx="11.5" ry="13.5" fill="#101419" />
          <circle cx="41" cy="12.5" r="7.2" fill="#0c0f13" />
          <path d="M35 16.5 C39 18.5 44 18.5 47.5 16" stroke="#ff5138" strokeWidth="2.2" strokeLinecap="round" />
          <path
            d="M31 15 C28 19 27 25 29 30"
            stroke="#f5f0e5"
            strokeOpacity="0.35"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <path d="M33 35 L43 35 L44 45 L32 45 Z" fill="#1b1c20" />
        </g>

        {/* Karate gi pants */}
        <path
          d="M23 128 L61 128 L69 188 L49 188 L42 150 L35 188 L15 188 Z"
          fill={`url(#${id('gi-shadow')})`}
        />
        <path d="M27 134 L22 184" stroke="#0d1013" strokeOpacity="0.22" strokeWidth="1.5" />
        <path d="M56 134 L62 184" stroke="#0d1013" strokeOpacity="0.22" strokeWidth="1.5" />
        <path d="M18 188 L32 188 L31 194 L16 194 Z" fill="#23252a" />
        <path d="M51 188 L66 188 L68 194 L52 194 Z" fill="#23252a" />

        {/* Karate Gi Jacket */}
        <path
          d="M17 50 C24 44 31 43 38 43 C45 43 52 44 59 50 L74 74 L63 86 L56 76 L57 104 L65 137 C50 142 30 142 15 137 L23 104 L22 76 L15 86 L4 74 Z"
          fill={`url(#${id('gi-shade')})`}
        />
        <path
          d="M31 44 C35 48 41 48 45 44"
          stroke="#0d1013"
          strokeOpacity="0.32"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path d="M38 47 L38 103" stroke="#0d1013" strokeOpacity="0.16" strokeWidth="1.3" />
        <path d="M27 56 C29 72 28 88 26 102" stroke="#0d1013" strokeOpacity="0.16" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M49 56 C47 72 48 88 50 102" stroke="#0d1013" strokeOpacity="0.16" strokeWidth="1.2" strokeLinecap="round" />
        <path
          d="M17 50 C25 44 33 43 40 43 C47 43 54 45 59 50 L72 72"
          stroke="#fff6eb"
          strokeOpacity="0.65"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path d="M7 77 L14 84 L12 96 L6 92 Z" fill="#23252a" />
        <path d="M69 77 L62 84 L64 96 L70 92 Z" fill="#23252a" />

        {/* Obi Belt */}
        <path d="M21 101 C32 104 46 104 59 101 L59 111 C46 114 32 114 21 111 Z" fill="#0d1013" />
        <path d="M22 103 C33 106 45 106 58 103" stroke="#f5f0e5" strokeOpacity="0.18" strokeWidth="1" />

        {/* Animated Obi Belt Tails */}
        <g className="dojo-belt-tail">
          <path d="M36 108 C31 124 23 138 12 151 L19 155 C30 142 37 128 42 110 Z" fill="#0d1013" />
          <path d="M37 112 C32 126 25 138 15 150" stroke="#ff5138" strokeOpacity="0.3" strokeWidth="1" strokeLinecap="round" />
        </g>
        <g className="dojo-belt-tail-secondary">
          <path d="M41 108 C43 125 40 142 33 158 L40 160 C46 144 49 127 46 109 Z" fill="#12161c" />
        </g>
      </g>

      {/* Seamless left & bottom ink blend masks */}
      {variant === 'desktop' && <rect width="340" height="480" fill={`url(#${id('left-fade')})`} />}
      <rect y="415" width="920" height="65" fill={`url(#${id('bottom-fade')})`} />
    </svg>
  );
};
