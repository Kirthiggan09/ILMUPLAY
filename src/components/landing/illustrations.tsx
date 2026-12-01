// ---------------------------------------------------------------------------
// ILMUplay landing illustrations — hand-authored SVG in the screen-printed
// wau-poster direction. Flat shapes, hard offsets, no gradients, no float.
// Palette: parchment #F3EBDD, forest #183D32, brick #D95D32,
// mustard #E5B94B, ink #20231F.
// ---------------------------------------------------------------------------

/** Wau Bulan kite — the brand mark of the whole illustration system. */
export function WauKiteFlat({
  width = 200,
  className = "",
}: {
  width?: number;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 120 150"
      width={width}
      className={className}
      role="img"
      aria-hidden="true"
    >
      {/* Tail string */}
      <path
        d="M60 128 L50 148 M60 128 L64 150"
        stroke="#20231F"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Sail: diamond body in forest, head crescent in brick */}
      <path d="M60 4 L112 36 L60 126 L8 36 Z" fill="#183D32" />
      {/* Mustard wing panel */}
      <path d="M60 4 L112 36 L60 62 L8 36 Z" fill="#E5B94B" />
      {/* Head crescent (bulan) */}
      <path d="M38 30 Q60 8 82 30 Q60 22 38 30 Z" fill="#D95D32" />
      {/* Wau rib lattice (traditional cross pattern) */}
      <path
        d="M60 62 L112 36 M60 62 L8 36 M60 62 L60 126"
        stroke="#F3EBDD"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M60 62 L88 49 M60 62 L32 49"
        stroke="#20231F"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      {/* Focal eye of the wau bulan */}
      <circle cx="60" cy="58" r="9" fill="#D95D32" />
      <circle cx="60" cy="58" r="4" fill="#F3EBDD" />
      {/* Tail bows */}
      <rect x="44" y="126" width="32" height="9" fill="#D95D32" />
      <rect x="47" y="137" width="26" height="7" fill="#E5B94B" />
    </svg>
  );
}

/** Tiny retro adventurer — the game character. */
export function ExplorerKid({
  height = 64,
  className = "",
}: {
  height?: number;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 48 64" height={height} className={className} aria-hidden="true">
      {/* Body: songkok-hatted kid in overalls */}
      <rect x="16" y="6" width="16" height="10" rx="1" fill="#20231F" />
      <rect x="14" y="16" width="20" height="22" rx="1" fill="#D95D32" />
      <rect x="18" y="20" width="12" height="14" fill="#E5B94B" />
      <rect x="14" y="30" width="6" height="4" fill="#20231F" />
      <rect x="28" y="30" width="6" height="4" fill="#20231F" />
      {/* Legs mid-stride */}
      <rect x="16" y="38" width="7" height="16" fill="#183D32" />
      <rect x="25" y="38" width="7" height="16" fill="#12291F" />
      {/* Arm pointing up — adventure pose */}
      <rect x="34" y="12" width="6" height="14" fill="#D95D32" />
      <rect x="36" y="8" width="6" height="6" rx="1" fill="#20231F" />
      {/* Face */}
      <rect x="19" y="18" width="3" height="3" fill="#F3EBDD" />
      <rect x="26" y="18" width="3" height="3" fill="#F3EBDD" />
      <path d="M22 24 Q24 26 26 24" stroke="#F3EBDD" strokeWidth="1.5" fill="none" />
    </svg>
  );
}

/** Golden coin with wau-print face. */
export function CoinFlat({
  size = 36,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 40 40" width={size} height={size} className={className} aria-hidden="true">
      <circle cx="20" cy="20" r="18" fill="#E5B94B" stroke="#20231F" strokeWidth="2.5" />
      <circle cx="20" cy="20" r="11" fill="none" stroke="#B4882A" strokeWidth="2" />
      <path d="M20 12 L27 17 L20 28 L13 17 Z" fill="#D95D32" />
    </svg>
  );
}

/** Platform block in the retro-terrain style. */
export function Platform({
  w = 120,
  h = 22,
  y = 0,
  x = 0,
  tone = "soil",
}: {
  w?: number;
  h?: number;
  y?: number;
  x?: number;
  tone?: "soil" | "grass";
}) {
  const fill = tone === "soil" ? "#4A4E47" : "#2E5C48";
  const top = tone === "soil" ? "#6B7166" : "#3E8E62";
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width={w} height={h} fill={fill} />
      <rect width={w} height={5} fill={top} />
      {/* Screen-print texture notches */}
      <rect x={6} y={9} width={8} height={3} fill="#20231F" opacity="0.35" />
      <rect x={Math.max(12, w - 18)} y={13} width={9} height={3} fill="#20231F" opacity="0.35" />
    </g>
  );
}

// ---------------------------------------------------------------------------
// HERO: the wau adventure game world — layered perspective, hard shadows.
// ---------------------------------------------------------------------------

export function HeroWorld({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 640 560"
      className={className}
      role="img"
      aria-label="Illustrated wau adventure game world: a kid explorer on hillside platforms beneath a traditional wau kite"
    >
      {/* Sky band (flat parchment — no gradient) with screen-print sun */}
      <rect width="640" height="560" fill="#F3EBDD" />
      <circle cx="510" cy="96" r="56" fill="#E5B94B" />
      <circle cx="510" cy="96" r="56" fill="none" stroke="#20231F" strokeWidth="3" />
      {/* Sun rays as printed marks */}
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
        <rect
          key={deg}
          x="505"
          y="26"
          width="10"
          height="18"
          fill="#20231F"
          transform={`rotate(${deg} 510 96)`}
        />
      ))}

      {/* Distant mountain ridge (mustard, flat) */}
      <path d="M0 240 L90 150 L170 240 L250 170 L340 250 L430 165 L530 245 L640 185 L640 300 L0 300 Z" fill="#E5B94B" />
      <path d="M0 240 L90 150 L170 240 L250 170 L340 250 L430 165 L530 245 L640 185 L640 300 L0 300 Z" fill="none" stroke="#20231F" strokeWidth="3" />

      {/* Mid ridge (forest) with paddy terraces */}
      <path d="M0 320 L120 230 L230 320 L360 240 L480 330 L640 260 L640 420 L0 420 Z" fill="#183D32" />
      {/* Paddy terrace lines */}
      <path d="M40 300 Q200 260 380 292 M380 292 Q520 272 640 300" stroke="#F3EBDD" strokeWidth="4" fill="none" opacity="0.5" />

      {/* Kampung rooftops silhouettes */}
      <path d="M60 318 L95 296 L130 318 Z" fill="#20231F" />
      <path d="M150 322 L180 302 L210 322 Z" fill="#D95D32" />
      <path d="M560 306 L590 286 L620 306 Z" fill="#20231F" />

      {/* Foreground ground band (ink shadow + forest top) */}
      <rect y="420" width="640" height="140" fill="#12291F" />
      <rect y="420" width="640" height="10" fill="#2E5C48" />

      {/* Layered platforms — playable terrain */}
      <Platform x={40} y={460} w={150} h={26} tone="soil" />
      <Platform x={230} y={430} w={120} h={22} tone="grass" />
      <Platform x={450} y={470} w={140} h={26} tone="soil" />

      {/* Coin tucked on the high platform */}
      <g transform="translate(285 396)">
        <CoinFlat size={34} />
      </g>

      {/* The explorer kid on the low platform */}
      <g transform="translate(96 396)">
        <ExplorerKid height={64} />
      </g>

      {/* THE WAU KITE — hero of the composition, hard offset shadow */}
      <g transform="translate(150 30)">
        <WauKiteFlat width={230} />
      </g>
      {/* Kite string to the kid's raised hand */}
      <path
        d="M255 170 Q180 320 128 402"
        stroke="#20231F"
        strokeWidth="2"
        fill="none"
        strokeDasharray="1 6"
        strokeLinecap="round"
      />

      {/* Framing crop marks — poster print language */}
      <path d="M12 12 H36 M12 12 V36 M628 12 H604 M628 12 V36 M12 548 H36 M12 548 V524 M628 548 H604 M628 548 V524" stroke="#20231F" strokeWidth="4" fill="none" />
    </svg>
  );
}

// ---------------------------------------------------------------------------
// DEMO SCENE: the small game used in the debugging section.
// The kite, coin and score readout; the kite stands on the start platform.
// ---------------------------------------------------------------------------

export function DemoWorld({
  collected,
  scoreFlash,
}: {
  collected: boolean;
  scoreFlash: boolean;
}) {
  return (
    <svg
      viewBox="0 0 480 340"
      className="h-full w-full"
      role="img"
      aria-label={`Game scene: the wau kite collects a coin; the score shows ${collected ? "the collected result" : "the coin waiting"}`}
    >
      <rect width="480" height="340" fill="#F3EBDD" />
      {/* Sun mark */}
      <circle cx="60" cy="52" r="26" fill="#E5B94B" stroke="#20231F" strokeWidth="2.5" />
      {/* Horizon ridge */}
      <path d="M0 190 L80 140 L160 190 L260 130 L360 195 L480 150 L480 250 L0 250 Z" fill="#183D32" />
      {/* Ground */}
      <rect y="250" width="480" height="90" fill="#12291F" />
      <rect y="250" width="480" height="8" fill="#2E5C48" />
      {/* Platforms */}
      <Platform x={30} y={280} w={130} h={22} tone="soil" />
      <Platform x={300} y={270} w={130} h={22} tone="grass" />
      {/* The coin (disappears when collected) */}
      {!collected && (
        <g transform="translate(352 224)">
          <CoinFlat size={40} />
        </g>
      )}
      {/* Score burst marks when the coin is collected */}
      {collected && (
        <g stroke="#D95D32" strokeWidth="4" strokeLinecap="round">
          <path d="M352 210 L344 196 M368 206 L368 190 M384 210 L392 196" />
        </g>
      )}
      {/* The kid flies the kite from the start platform */}
      <g transform="translate(70 216)">
        <ExplorerKid height={58} />
      </g>
      {/* The wau kite mid-flight, leaning toward the coin */}
      <g transform="translate(160 60)">
        <WauKiteFlat width={130} className={scoreFlash ? "" : ""} />
      </g>
      <path d="M215 150 Q150 230 104 250" stroke="#20231F" strokeWidth="2" fill="none" strokeDasharray="1 6" strokeLinecap="round" />
      {/* Printed label on the terrain — game HUD language */}
      <rect x="16" y="16" width="86" height="34" fill="#20231F" />
      <text x="59" y="39" textAnchor="middle" fill="#F3EBDD" fontSize="16" fontFamily="monospace" fontWeight="bold">
        SCORE
      </text>
    </svg>
  );
}

// ---------------------------------------------------------------------------
// SECTION C: panoramic wau adventure with the five mission signposts.
// ---------------------------------------------------------------------------

const MISSIONS = [
  { n: "01", title: "The Missing Point", x: 70, concept: "VARIABLES" },
  { n: "02", title: "Wrong Direction", x: 200, concept: "OPERATORS" },
  { n: "03", title: "The Invisible Barrier", x: 330, concept: "CONDITIONS" },
  { n: "04", title: "Missing Obstacles", x: 460, concept: "LOOPS" },
  { n: "05", title: "Broken Special Power", x: 580, concept: "FUNCTIONS" },
];

export function MissionPanorama({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 720 460"
      className={className}
      role="img"
      aria-label="Wau Adventure world map with five mission signposts along the path"
    >
      <rect width="720" height="460" fill="#F3EBDD" />
      {/* Sun */}
      <circle cx="80" cy="70" r="34" fill="#E5B94B" stroke="#20231F" strokeWidth="3" />
      {/* Far ridge */}
      <path d="M0 210 L100 140 L200 215 L320 150 L440 220 L560 155 L720 215 L720 300 L0 300 Z" fill="#E5B94B" stroke="#20231F" strokeWidth="3" />
      {/* Mid ridge with terraces */}
      <path d="M0 260 L130 200 L280 265 L430 205 L580 270 L720 215 L720 340 L0 340 Z" fill="#183D32" />
      <path d="M60 245 Q240 215 420 248 M420 248 Q560 230 700 252" stroke="#F3EBDD" strokeWidth="4" fill="none" opacity="0.45" />
      {/* River curve */}
      <path d="M300 340 Q330 380 280 460 M420 340 Q390 400 470 460" stroke="#4E8E7B" strokeWidth="14" fill="none" strokeLinecap="round" opacity="0.6" />
      {/* Ground */}
      <rect y="340" width="720" height="120" fill="#12291F" />

      {/* The winding adventure path connecting the signposts */}
      <path
        d="M110 380 Q160 320 230 360 Q290 400 330 350 Q390 300 460 345 Q520 385 570 335 Q610 300 640 340"
        stroke="#E5B94B"
        strokeWidth="8"
        fill="none"
        strokeDasharray="14 10"
        strokeLinecap="round"
      />

      {/* The big wau flying above the panorama */}
      <g transform="translate(290 24)">
        <WauKiteFlat width={150} />
      </g>

      {/* Mission signposts — wooden boards with hard shadows */}
      {MISSIONS.map((m, i) => {
        const postY = 340 + (i % 2 === 0 ? -12 : 8);
        return (
          <g key={m.n} transform={`translate(${m.x} ${postY})`}>
            {/* Post */}
            <rect x="-5" y="0" width="10" height="46" fill="#4A4E47" />
            <rect x="-5" y="0" width="10" height="4" fill="#6B7166" />
            {/* Board with hard offset shadow */}
            <rect x="-8" y="-6" width="86" height="44" fill="#20231F" />
            <rect x="-12" y="-10" width="86" height="44" fill="#F3EBDD" stroke="#20231F" strokeWidth="3" />
            {/* Mission number stamp */}
            <rect x="-12" y="-10" width="24" height="24" fill="#D95D32" />
            <text x="0" y="6" textAnchor="middle" fill="#F3EBDD" fontSize="13" fontFamily="monospace" fontWeight="bold">
              {m.n}
            </text>
            {/* Title + concept */}
            <text x="18" y="6" fontSize="9.5" fill="#20231F" fontFamily="sans-serif" fontWeight="bold">
              {m.title.length > 16 ? m.title.slice(0, 15) + "…" : m.title}
            </text>
            <text x="18" y="22" fontSize="8" fill="#4A4E47" fontFamily="monospace">
              {m.concept}
            </text>
          </g>
        );
      })}

      {/* Crop marks */}
      <path d="M12 12 H32 M12 12 V32 M708 12 H688 M708 12 V32 M12 448 H32 M12 448 V428 M708 448 H688 M708 448 V428" stroke="#20231F" strokeWidth="4" fill="none" />
    </svg>
  );
}

/** Rectangular poster-style logo mark for the landing nav. */
export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 210 44" className={className} role="img" aria-label="ILMUplay">
      {/* Kite glyph */}
      <g transform="translate(4 6) scale(0.16)">
        <path d="M60 4 L112 36 L60 126 L8 36 Z" fill="#183D32" />
        <path d="M60 4 L112 36 L60 62 L8 36 Z" fill="#E5B94B" />
        <path d="M38 30 Q60 8 82 30 Q60 22 38 30 Z" fill="#D95D32" />
        <path d="M60 62 L112 36 M60 62 L8 36 M60 62 L60 126" stroke="#F3EBDD" strokeWidth="5" strokeLinecap="round" />
        <circle cx="60" cy="58" r="9" fill="#D95D32" />
        <circle cx="60" cy="58" r="4" fill="#F3EBDD" />
      </g>
      {/* Wordmark */}
      <text x="40" y="32" fontSize="27" fill="#20231F" fontFamily="var(--font-archivo), sans-serif" fontWeight="900" letterSpacing="0.5">
        ILMUplay
      </text>
    </svg>
  );
}
