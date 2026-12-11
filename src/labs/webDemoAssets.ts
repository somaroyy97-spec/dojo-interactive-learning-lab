/**
 * Locally bundled SVG demonstration images encoded as data URIs.
 * Guarantees 100% offline availability inside the CSP-restricted sandboxed iframe
 * (`img-src data: blob:`) with zero external network requests.
 */

function toSvgDataUri(svg: string): string {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg.trim())}`;
}

export const DEMO_IMAGES = {
  // Landscapes / Gallery / Image Filter scenes
  sunsetTorii: toSvgDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 420">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#14181f"/>
          <stop offset="55%" stop-color="#2c1d24"/>
          <stop offset="100%" stop-color="#4e2420"/>
        </linearGradient>
        <radialGradient id="sun" cx="50%" cy="46%" r="36%">
          <stop offset="0%" stop-color="#ff835c"/>
          <stop offset="65%" stop-color="#ff5138"/>
          <stop offset="100%" stop-color="#ff5138" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="640" height="420" fill="url(#sky)"/>
      <circle cx="320" cy="186" r="108" fill="url(#sun)"/>
      <circle cx="320" cy="186" r="70" fill="#ff5138"/>
      <path d="M0 300 L110 220 L215 275 L350 198 L490 278 L640 218 L640 420 L0 420 Z" fill="#171b22"/>
      <path d="M0 340 L170 288 L320 326 L480 282 L640 330 L640 420 L0 420 Z" fill="#0d1013"/>
      <g fill="#090b0e">
        <rect x="252" y="218" width="136" height="12" rx="4"/>
        <rect x="266" y="242" width="108" height="8" rx="2"/>
        <rect x="278" y="226" width="12" height="106"/>
        <rect x="350" y="226" width="12" height="106"/>
        <rect x="314" y="226" width="12" height="22"/>
      </g>
    </svg>
  `),

  bambooMist: toSvgDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 420">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#0f1b1a"/>
          <stop offset="55%" stop-color="#1a312c"/>
          <stop offset="100%" stop-color="#2c4b41"/>
        </linearGradient>
      </defs>
      <rect width="640" height="420" fill="url(#bg)"/>
      <circle cx="480" cy="110" r="64" fill="#f5f0e5" fill-opacity="0.16"/>
      <g stroke="#79b89c" stroke-opacity="0.45" stroke-width="14">
        <line x1="110" y1="0" x2="100" y2="420"/>
        <line x1="190" y1="0" x2="206" y2="420"/>
        <line x1="340" y1="0" x2="328" y2="420"/>
        <line x1="510" y1="0" x2="526" y2="420"/>
      </g>
      <g stroke="#101c1a" stroke-width="4">
        <line x1="94" y1="90" x2="122" y2="90"/>
        <line x1="92" y1="210" x2="118" y2="210"/>
        <line x1="184" y1="150" x2="210" y2="150"/>
        <line x1="322" y1="120" x2="352" y2="120"/>
        <line x1="320" y1="265" x2="348" y2="265"/>
        <line x1="504" y1="190" x2="534" y2="190"/>
      </g>
      <path d="M0 355 Q180 315 360 352 T640 335 L640 420 L0 420 Z" fill="#0c1413" fill-opacity="0.82"/>
    </svg>
  `),

  coastalWave: toSvgDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 420">
      <defs>
        <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#f2ead9"/>
          <stop offset="55%" stop-color="#d7ccb5"/>
          <stop offset="100%" stop-color="#19334d"/>
        </linearGradient>
      </defs>
      <rect width="640" height="420" fill="url(#sea)"/>
      <circle cx="505" cy="98" r="42" fill="#ff5138"/>
      <path d="M0 245 Q130 155 260 225 T530 190 Q590 178 640 205 L640 420 L0 420 Z" fill="#1a3b5c"/>
      <path d="M0 295 Q150 225 300 285 T640 265 L640 420 L0 420 Z" fill="#10253b"/>
      <path d="M90 232 Q155 180 220 218" fill="none" stroke="#f5f0e5" stroke-width="6" stroke-linecap="round"/>
      <path d="M350 250 Q420 208 495 236" fill="none" stroke="#f5f0e5" stroke-width="5" stroke-linecap="round" stroke-opacity="0.8"/>
    </svg>
  `),

  autumnCourtyard: toSvgDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 420">
      <defs>
        <linearGradient id="aut" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#22171b"/>
          <stop offset="100%" stop-color="#4b231e"/>
        </linearGradient>
      </defs>
      <rect width="640" height="420" fill="url(#aut)"/>
      <rect x="85" y="95" width="470" height="240" rx="10" fill="#14181c" stroke="#f5f0e5" stroke-opacity="0.22" stroke-width="3"/>
      <line x1="242" y1="95" x2="242" y2="335" stroke="#f5f0e5" stroke-opacity="0.18" stroke-width="2"/>
      <line x1="398" y1="95" x2="398" y2="335" stroke="#f5f0e5" stroke-opacity="0.18" stroke-width="2"/>
      <circle cx="170" cy="185" r="44" fill="#ff5138" fill-opacity="0.85"/>
      <circle cx="220" cy="160" r="30" fill="#f59e0b" fill-opacity="0.78"/>
      <circle cx="475" cy="175" r="38" fill="#ff5138" fill-opacity="0.75"/>
      <rect x="0" y="348" width="640" height="72" fill="#0d1013"/>
    </svg>
  `),

  // Product visuals (for Dynamic Product Display & Bootstrap E-Commerce)
  headphones: toSvgDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 320">
      <rect width="480" height="320" fill="#13171d"/>
      <circle cx="240" cy="160" r="110" fill="#ff5138" fill-opacity="0.12"/>
      <path d="M150 185 V150 A90 90 0 0 1 330 150 V185" fill="none" stroke="#f5f0e5" stroke-width="14" stroke-linecap="round"/>
      <rect x="128" y="168" width="38" height="76" rx="16" fill="#232a34" stroke="#ff5138" stroke-width="3"/>
      <rect x="314" y="168" width="38" height="76" rx="16" fill="#232a34" stroke="#ff5138" stroke-width="3"/>
      <text x="240" y="286" text-anchor="middle" fill="#a39e95" font-family="monospace" font-size="14">STUDIO ACOUSTIC · ANC</text>
    </svg>
  `),

  keyboard: toSvgDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 320">
      <rect width="480" height="320" fill="#13171d"/>
      <rect x="64" y="102" width="352" height="128" rx="14" fill="#1c222b" stroke="#f5f0e5" stroke-opacity="0.28" stroke-width="2.5"/>
      <g fill="#0d1013" stroke="#f5f0e5" stroke-opacity="0.22">
        <rect x="84" y="122" width="34" height="26" rx="4"/>
        <rect x="126" y="122" width="34" height="26" rx="4"/>
        <rect x="168" y="122" width="34" height="26" rx="4"/>
        <rect x="210" y="122" width="34" height="26" rx="4"/>
        <rect x="252" y="122" width="34" height="26" rx="4"/>
        <rect x="294" y="122" width="34" height="26" rx="4"/>
        <rect x="336" y="122" width="60" height="26" rx="4" fill="#ff5138"/>
        <rect x="84" y="156" width="52" height="26" rx="4"/>
        <rect x="144" y="156" width="34" height="26" rx="4"/>
        <rect x="186" y="156" width="34" height="26" rx="4"/>
        <rect x="228" y="156" width="34" height="26" rx="4"/>
        <rect x="270" y="156" width="34" height="26" rx="4"/>
        <rect x="312" y="156" width="84" height="26" rx="4"/>
        <rect x="132" y="190" width="214" height="22" rx="4"/>
      </g>
      <text x="240" y="280" text-anchor="middle" fill="#a39e95" font-family="monospace" font-size="14">TACTILE 75% · ALUMINIUM</text>
    </svg>
  `),

  watch: toSvgDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 320">
      <rect width="480" height="320" fill="#13171d"/>
      <rect x="212" y="34" width="56" height="252" rx="12" fill="#1f252f"/>
      <circle cx="240" cy="160" r="70" fill="#0d1013" stroke="#f5f0e5" stroke-width="4"/>
      <circle cx="240" cy="160" r="56" fill="none" stroke="#ff5138" stroke-opacity="0.45" stroke-width="2" stroke-dasharray="4 8"/>
      <line x1="240" y1="160" x2="240" y2="120" stroke="#f5f0e5" stroke-width="4" stroke-linecap="round"/>
      <line x1="240" y1="160" x2="274" y2="160" stroke="#ff5138" stroke-width="3" stroke-linecap="round"/>
      <circle cx="240" cy="160" r="5" fill="#ff5138"/>
    </svg>
  `),

  deskLamp: toSvgDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 320">
      <rect width="480" height="320" fill="#13171d"/>
      <polygon points="240,126 146,262 334,262" fill="#f5c06f" fill-opacity="0.14"/>
      <path d="M168 262 H312" stroke="#f5f0e5" stroke-width="6" stroke-linecap="round"/>
      <path d="M210 262 L188 158 L254 114" fill="none" stroke="#a39e95" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M222 104 L286 128 L268 154 L208 130 Z" fill="#ff5138"/>
      <text x="240" y="294" text-anchor="middle" fill="#a39e95" font-family="monospace" font-size="14">ARCHITECT LED · 3000K</text>
    </svg>
  `),
} as const;
