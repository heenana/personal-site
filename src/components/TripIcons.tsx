import { FC, ReactNode } from 'react';

// Hand-drawn sticker icons for the trip highlights (in place of emojis).
// Each is drawn on a 96×96 canvas with a soft round "sticker" behind it.

const INK = '#2b2a27';
const PAPER = '#fffdf8';

const stroke = {
  fill: 'none',
  stroke: INK,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  strokeWidth: 3,
};

const outline = {
  stroke: INK,
  strokeLinejoin: 'round' as const,
  strokeWidth: 3,
};

const Sticker: FC<{ tint: string; children: ReactNode }> = ({
  tint,
  children,
}) => (
  <svg aria-hidden="true" fill="none" viewBox="0 0 96 96">
    <circle cx="48" cy="50" fill={tint} r="44" />
    <circle
      cx="48"
      cy="50"
      r="44"
      stroke={INK}
      strokeDasharray="2 7"
      strokeLinecap="round"
      strokeOpacity=".25"
      strokeWidth="2"
    />
    {children}
  </svg>
);

const CableCar: FC = () => (
  <Sticker tint="#dce9e7">
    <path d="M12 74 L34 50 L48 62 L64 42 L86 74Z" fill="#9cc0a0" {...outline} />
    <path d="M28 57 L34 50 L40 55 L35 58Z M58 49 L64 42 L70 50 L64 52Z" fill={PAPER} />
    <path d="M8 26 L90 14" {...stroke} />
    <path d="M50 20 V30" {...stroke} />
    <rect fill="#c4553a" height="26" rx="6" width="36" x="32" y="30" {...outline} />
    <rect fill={PAPER} height="9" rx="2" width="10" x="37" y="36" />
    <rect fill={PAPER} height="9" rx="2" width="10" x="53" y="36" />
    <path d="M32 49 H68" stroke={PAPER} strokeWidth="3" />
  </Sticker>
);

// Oeschinensee: a Swiss cow with her bell
const Cow: FC = () => (
  <Sticker tint="#e4efd8">
    {/* Horns */}
    <path d="M34 26 Q26 22 26 14 Q32 18 38 22Z M62 26 Q70 22 70 14 Q64 18 58 22Z" fill="#f1e4c3" {...outline} strokeWidth="2.5" />
    {/* Ears */}
    <ellipse cx="20" cy="36" fill="#b5653a" rx="11" ry="6" transform="rotate(-18 20 36)" {...outline} strokeWidth="2.5" />
    <ellipse cx="76" cy="36" fill={PAPER} rx="11" ry="6" transform="rotate(18 76 36)" {...outline} strokeWidth="2.5" />
    <ellipse cx="21" cy="36" fill="#e8a3a3" rx="6" ry="2.5" transform="rotate(-18 21 36)" />
    <ellipse cx="75" cy="36" fill="#e8a3a3" rx="6" ry="2.5" transform="rotate(18 75 36)" />
    {/* Head */}
    <path d="M30 30 Q48 18 66 30 Q72 46 66 60 H30 Q24 46 30 30Z" fill={PAPER} {...outline} />
    {/* Brown patch over one eye + forehead tuft */}
    <path d="M31 30 Q38 25 46 24 Q48 34 42 44 Q34 48 28 44 Q26 36 31 30Z" fill="#b5653a" />
    <path d="M44 24 Q48 18 52 24 Q50 22 48 25 Q46 22 44 24Z" fill="#b5653a" {...outline} strokeWidth="2" />
    {/* Eyes */}
    <circle cx="39" cy="41" fill={INK} r="3.2" />
    <circle cx="57" cy="41" fill={INK} r="3.2" />
    <circle cx="40" cy="40" fill={PAPER} r="1" />
    <circle cx="58" cy="40" fill={PAPER} r="1" />
    {/* Muzzle */}
    <ellipse cx="48" cy="60" fill="#f2b8b0" rx="20" ry="11" {...outline} />
    <ellipse cx="41" cy="59" fill="#b86c66" rx="2.6" ry="3.4" />
    <ellipse cx="55" cy="59" fill="#b86c66" rx="2.6" ry="3.4" />
    <path d="M44 66 Q48 69 52 66" stroke={INK} strokeLinecap="round" strokeWidth="2" />
    <circle cx="30" cy="50" fill="#e8879a" opacity=".6" r="3" />
    <circle cx="66" cy="50" fill="#e8879a" opacity=".6" r="3" />
    {/* Strap + brass bell */}
    <path d="M28 66 Q48 78 68 66" stroke="#c4553a" strokeLinecap="round" strokeWidth="6" />
    <path d="M32 69 L34 70 M40 72.5 L42 73 M54 73 L56 72.5 M62 70 L64 69" stroke={PAPER} strokeLinecap="round" strokeWidth="2" />
    <rect fill="#8a5a38" height="5" rx="1.5" width="10" x="43" y="72" {...outline} strokeWidth="2" />
    <path d="M40 77 H56 L60 90 Q48 93 36 90Z" fill="#e0b040" {...outline} />
    <path d="M43 80 L41 88" stroke="#f7dc8a" strokeLinecap="round" strokeWidth="2.5" />
    <circle cx="48" cy="92" fill="#8a5a38" r="2.4" {...outline} strokeWidth="1.5" />
  </Sticker>
);

// Bachalpsee: a well-worn pair of hiking boots
const Boot: FC<{ dark: string; leather: string }> = ({ dark, leather }) => (
  <>
    {/* Sole */}
    <path d="M-1 44 H37 Q38 50 34 52 H1 Q-2 50 -1 44Z" fill={INK} />
    {/* Upper */}
    <path d="M3 2 H21 L23 24 Q35 27 37 38 V44 H-1 V30 Q-1 14 3 2Z" fill={leather} {...outline} />
    {/* Toe cap + heel counter */}
    <path d="M25 33 Q32 32 36 38 V44 H24 Q22 38 25 33Z" fill={dark} />
    <path d="M-1 32 Q6 30 8 44 H-1Z" fill={dark} />
    {/* Midsole stripe */}
    <path d="M-1 44 H37" stroke="#f1e4c3" strokeWidth="2.5" />
    {/* Padded collar */}
    <rect fill="#f1e4c3" height="6" rx="3" width="22" x="1" y="-2" {...outline} strokeWidth="2.5" />
    {/* Laces through hooks */}
    <path d="M16 6 L22 12 M22 6 L16 12 M16 13 L23 19 M23 13 L16 19 M17 20 L25 26 M24 20 L18 26" stroke="#c4553a" strokeLinecap="round" strokeWidth="2" />
    <circle cx="16" cy="6" fill="#e0b040" r="1.6" />
    <circle cx="16" cy="13" fill="#e0b040" r="1.6" />
    <circle cx="17" cy="20" fill="#e0b040" r="1.6" />
    <path d="M22 4 Q30 0 28 8 M22 4 Q26 10 31 10" stroke="#c4553a" strokeLinecap="round" strokeWidth="2" />
  </>
);

const HikingBoots: FC = () => (
  <Sticker tint="#f3e3c4">
    {/* Ground + shadow */}
    <ellipse cx="48" cy="82" fill="#8fbf7f" rx="38" ry="6" />
    <path d="M14 80 L16 74 M18 80 L20 75 M80 80 L82 74 M76 80 L77 75" stroke="#3f7a4a" strokeLinecap="round" strokeWidth="2.5" />
    {/* Back boot, then front boot overlapping */}
    <g transform="translate(42 22)">
      <Boot dark="#6b4128" leather="#94603c" />
    </g>
    <g transform="translate(20 28)">
      <Boot dark="#7a4a2c" leather="#b07548" />
    </g>
  </Sticker>
);

const Paraglider: FC = () => (
  <Sticker tint="#e3eef5">
    <path d="M14 34 Q48 6 82 34 Q48 22 14 34Z" fill="#f2b230" {...outline} />
    <path d="M36 20 Q38 26 38 28 M48 16 V25 M60 20 Q58 26 58 28" stroke={INK} strokeWidth="2" />
    <path d="M26 28 Q34 26 38 27" stroke="#c4553a" strokeWidth="5" />
    <path d="M58 27 Q64 26 70 28" stroke="#c4553a" strokeWidth="5" />
    <path d="M18 33 L46 62 M38 28 L47 60 M58 28 L49 60 M78 33 L50 62" stroke={INK} strokeOpacity=".55" strokeWidth="1.5" />
    <circle cx="48" cy="62" fill="#f6d7b8" r="5" {...outline} strokeWidth="2.5" />
    <path d="M48 67 V76 M42 71 H54 M48 76 L43 84 M48 76 L53 84" {...stroke} strokeWidth="2.5" />
    <path d="M14 66 Q18 60 24 64 Q28 58 33 64" {...stroke} stroke="#8e9ea8" strokeWidth="2.5" />
    <path d="M66 78 Q70 72 76 76 Q80 70 85 76" {...stroke} stroke="#8e9ea8" strokeWidth="2.5" />
  </Sticker>
);

const Torii: FC = () => (
  <Sticker tint="#fbe3d6">
    <circle cx="48" cy="40" fill="#f6c27a" r="16" />
    <path d="M14 26 Q48 18 82 26 L80 33 Q48 26 16 33Z" fill={INK} />
    <rect fill="#d94a2b" height="7" rx="1.5" width="56" x="20" y="38" {...outline} strokeWidth="2.5" />
    <rect fill="#d94a2b" height="50" rx="2" width="8" x="26" y="32" {...outline} strokeWidth="2.5" />
    <rect fill="#d94a2b" height="50" rx="2" width="8" x="62" y="32" {...outline} strokeWidth="2.5" />
    <rect fill={INK} height="6" rx="1" width="12" x="24" y="80" />
    <rect fill={INK} height="6" rx="1" width="12" x="60" y="80" />
  </Sticker>
);

const Matcha: FC = () => (
  <Sticker tint="#e4efd8">
    {/* Steam */}
    <path d="M38 34 Q34 28 38 22 Q42 16 38 10 M50 32 Q46 26 50 20 Q54 14 50 8" stroke="#8e9ea8" strokeLinecap="round" strokeWidth="2.5" />
    {/* Bamboo whisk */}
    <rect fill="#d9b27a" height="22" rx="3" width="8" x="72" y="34" {...outline} strokeWidth="2" />
    <path d="M70 56 Q66 70 70 80 H82 Q86 70 82 56Z" fill="#ead6a8" {...outline} strokeWidth="2" />
    <path d="M73 58 V78 M76 58 V79 M79 58 V78" stroke="#b89a64" strokeWidth="1.2" />
    {/* Tea bowl */}
    <path d="M14 48 H66 Q64 76 40 78 Q16 76 14 48Z" fill="#3f5a4a" {...outline} />
    <path d="M18 60 Q40 66 62 60" stroke="#6e8a74" strokeWidth="3" />
    <rect fill="#3f5a4a" height="5" rx="2" width="20" x="30" y="77" {...outline} strokeWidth="2" />
    {/* Matcha with foam */}
    <ellipse cx="40" cy="48" fill="#8fbf4a" rx="26" ry="7" {...outline} />
    <path d="M28 48 Q34 44 40 48 Q46 52 52 48" stroke="#c9e39a" strokeLinecap="round" strokeWidth="2.5" />
    <circle cx="33" cy="46" fill="#c9e39a" r="1.5" />
    <circle cx="49" cy="51" fill="#c9e39a" r="1.2" />
    {/* A happy little bowl */}
    <circle cx="33" cy="66" fill={PAPER} r="1.8" />
    <circle cx="47" cy="66" fill={PAPER} r="1.8" />
    <path d="M37 69 Q40 72 43 69" stroke={PAPER} strokeLinecap="round" strokeWidth="1.8" />
    <circle cx="28" cy="69" fill="#e8879a" opacity=".8" r="2.2" />
    <circle cx="52" cy="69" fill="#e8879a" opacity=".8" r="2.2" />
  </Sticker>
);

const Deer: FC = () => (
  <Sticker tint="#efe6d3">
    <path d="M34 26 Q28 16 30 8 M30 16 Q24 14 22 10 M62 26 Q68 16 66 8 M66 16 Q72 14 74 10" {...stroke} stroke="#7a5236" strokeWidth="3.5" />
    <ellipse cx="26" cy="36" fill="#c58a5a" rx="11" ry="6" transform="rotate(-25 26 36)" {...outline} strokeWidth="2.5" />
    <ellipse cx="70" cy="36" fill="#c58a5a" rx="11" ry="6" transform="rotate(25 70 36)" {...outline} strokeWidth="2.5" />
    <path d="M32 34 Q48 22 64 34 Q68 56 56 72 Q48 80 40 72 Q28 56 32 34Z" fill="#c58a5a" {...outline} />
    <ellipse cx="48" cy="68" fill="#f3e3cf" rx="10" ry="8" />
    <ellipse cx="48" cy="64" fill={INK} rx="5" ry="3.5" />
    <circle cx="40" cy="46" fill={INK} r="3.2" />
    <circle cx="56" cy="46" fill={INK} r="3.2" />
    <circle cx="41" cy="45" fill={PAPER} r="1" />
    <circle cx="57" cy="45" fill={PAPER} r="1" />
    <circle cx="36" cy="55" fill="#e8879a" opacity=".6" r="3" />
    <circle cx="60" cy="55" fill="#e8879a" opacity=".6" r="3" />
    <circle cx="44" cy="34" fill={PAPER} r="1.8" />
    <circle cx="52" cy="32" fill={PAPER} r="1.8" />
  </Sticker>
);

const Skyline: FC = () => (
  <Sticker tint="#2f3c55">
    <path d="M68 20 A10 10 0 1 0 76 34 A8 8 0 1 1 68 20Z" fill="#f6d36b" />
    <circle cx="22" cy="28" fill={PAPER} r="1.6" />
    <circle cx="36" cy="18" fill={PAPER} r="1.4" />
    <circle cx="54" cy="24" fill={PAPER} r="1.6" />
    <rect fill="#599692" height="46" width="16" x="16" y="40" {...outline} strokeWidth="2.5" />
    <rect fill="#8e9ea8" height="58" width="18" x="38" y="28" {...outline} strokeWidth="2.5" />
    <path d="M34 28 H60 L58 22 H36Z" fill="#f2b230" {...outline} strokeWidth="2.5" />
    <rect fill="#c4553a" height="36" width="16" x="62" y="50" {...outline} strokeWidth="2.5" />
    <g fill="#f6d36b">
      <rect height="4" width="4" x="20" y="46" />
      <rect height="4" width="4" x="20" y="58" />
      <rect height="4" width="4" x="26" y="52" />
      <rect height="4" width="4" x="42" y="36" />
      <rect height="4" width="4" x="48" y="44" />
      <rect height="4" width="4" x="42" y="54" />
      <rect height="4" width="4" x="48" y="64" />
      <rect height="4" width="4" x="66" y="56" />
      <rect height="4" width="4" x="72" y="66" />
    </g>
  </Sticker>
);

export const tripIcons = {
  cableCar: CableCar,
  cow: Cow,
  deer: Deer,
  hikingBoots: HikingBoots,
  matcha: Matcha,
  paraglider: Paraglider,
  skyline: Skyline,
  torii: Torii,
};

export type TripIconName = keyof typeof tripIcons;

const TripIcon: FC<{ name: TripIconName }> = ({ name }) => {
  const Icon = tripIcons[name];
  return <Icon />;
};

export default TripIcon;
