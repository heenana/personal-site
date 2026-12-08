import { FC, ReactNode } from 'react';

// Fine line drawings for the trip highlights: one ink weight and a single
// terracotta accent, like the spot illustrations in a travel guide.

const INK = '#2b2a27';
const ACCENT = '#c4553a';

const Drawing: FC<{ children: ReactNode }> = ({ children }) => (
  <svg
    aria-hidden="true"
    fill="none"
    stroke={INK}
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth="2"
    viewBox="0 0 96 96"
  >
    {children}
  </svg>
);

const CableCar: FC = () => (
  <Drawing>
    {/* Peaks */}
    <path d="M6 84 L30 52 L42 64 L60 38 L90 84" />
    <path d="M54 46 L60 38 L66 47 L61 45 L58 48Z" />
    {/* Cable + gondola */}
    <path d="M6 22 L90 10" />
    <path d="M50 16 V26" />
    <path d="M42 26 H58" />
    <rect fill="#f6f1e7" height="24" rx="4" stroke={ACCENT} width="32" x="34" y="28" />
    <path d="M39 34 H47 V42 H39Z M53 34 H61 V42 H53Z" stroke={ACCENT} />
    <path d="M34 47 H66" stroke={ACCENT} />
    <path d="M6 84 H90" />
  </Drawing>
);

// Oeschinensee: a Swiss cow with her bell
const Cow: FC = () => (
  <Drawing>
    {/* Horns */}
    <path d="M35 24 Q28 22 27 13 Q34 16 39 21" />
    <path d="M61 24 Q68 22 69 13 Q62 16 57 21" />
    {/* Ears */}
    <path d="M32 32 Q20 27 13 33 Q20 41 31 38" />
    <path d="M64 32 Q76 27 83 33 Q76 41 65 38" />
    {/* Head */}
    <path d="M32 26 Q48 16 64 26 Q70 40 66 52 M32 26 Q26 40 30 52" />
    {/* Patch */}
    <path d="M36 27 Q42 24 46 25 Q47 34 41 38 Q35 38 33 33" />
    {/* Eyes */}
    <circle cx="40" cy="42" fill={INK} r="1.8" stroke="none" />
    <circle cx="56" cy="42" fill={INK} r="1.8" stroke="none" />
    {/* Muzzle */}
    <ellipse cx="48" cy="58" rx="19" ry="10" />
    <path d="M41 56 Q41 60 43 60 M55 56 Q55 60 53 60" />
    {/* Strap + bell */}
    <path d="M30 66 Q48 75 66 66" stroke={ACCENT} />
    <path d="M42 73 H54 L57 86 Q48 89 39 86Z" stroke={ACCENT} />
    <circle cx="48" cy="90" fill={ACCENT} r="1.8" stroke="none" />
  </Drawing>
);

// Bachalpsee: a well-worn pair of hiking boots
const BOOT = 'M4 0 H20 L22 24 Q34 27 36 38 V44 H0 V30 Q0 14 4 0Z';

const Boot: FC<{ mask?: boolean }> = ({ mask }) => (
  <>
    {mask && <path d={BOOT} fill="#f6f1e7" stroke="none" />}
    <path d={BOOT} />
    <path d="M0 44 V49 H36 V44" />
    <path d="M24 34 Q30 34 36 40" />
    <path d="M3 3 H21" />
    <path
      d="M15 8 L21 13 M21 8 L15 13 M15 15 L22 20 M22 15 L16 20 M16 22 L24 27"
      stroke={ACCENT}
    />
  </>
);

const HikingBoots: FC = () => (
  <Drawing>
    <g transform="translate(44 20)">
      <Boot />
    </g>
    <g transform="translate(18 30)">
      <Boot mask />
    </g>
    <path d="M8 84 H88" />
    <path d="M14 84 L16 79 M19 84 L20 80 M78 84 L80 79 M83 84 L84 80" />
  </Drawing>
);

const Paraglider: FC = () => (
  <Drawing>
    {/* Canopy */}
    <path d="M14 32 Q48 6 82 32 Q48 22 14 32Z" stroke={ACCENT} />
    <path
      d="M30 24 Q32 28 32 29 M48 18 V26 M66 24 Q64 28 64 29"
      stroke={ACCENT}
    />
    {/* Lines + pilot */}
    <path
      d="M15 32 L46 60 M32 29 L47 59 M64 29 L49 59 M81 32 L50 60"
      strokeOpacity=".5"
      strokeWidth="1.2"
    />
    <circle cx="48" cy="62" r="3.5" />
    <path d="M48 66 V73 M43 69 H53 M48 73 L45 78 M48 73 L51 78" />
    {/* Hills below */}
    <path d="M6 94 Q22 84 38 90 Q56 80 72 88 Q82 85 90 90" />
  </Drawing>
);

const Torii: FC = () => (
  <Drawing>
    <path d="M12 24 Q48 16 84 24 L82 31 Q48 25 14 31Z" stroke={ACCENT} />
    <path d="M20 40 H76 V46 H20Z" stroke={ACCENT} />
    <path d="M28 31 V84 M36 31 V84 M60 31 V84 M68 31 V84" stroke={ACCENT} />
    <path d="M46 31 V40 M50 31 V40" stroke={ACCENT} />
    <path d="M24 84 H40 M56 84 H72" />
    <path d="M6 88 H90" />
  </Drawing>
);

const Matcha: FC = () => (
  <Drawing>
    {/* Steam */}
    <path
      d="M34 34 Q30 28 34 22 Q38 16 34 10 M46 32 Q42 26 46 20 Q50 14 46 8"
      strokeOpacity=".55"
    />
    {/* Bowl */}
    <path d="M12 46 H68 Q66 74 40 76 Q14 74 12 46Z" />
    <path d="M30 76 V81 H50 V76" />
    <ellipse cx="40" cy="46" rx="28" ry="6" />
    {/* Whisked foam */}
    <path d="M24 46 Q30 42 36 46 Q42 50 48 46 Q53 43 57 46" stroke={ACCENT} />
    {/* Bamboo whisk */}
    <path d="M76 34 V54" />
    <path d="M72 34 H80" />
    <path d="M72 56 Q68 70 72 82 H82 Q86 70 82 56Z" />
    <path d="M75 60 V80 M77 59 V81 M79 60 V80" strokeWidth="1" />
    <path d="M6 86 H90" />
  </Drawing>
);

const Deer: FC = () => (
  <Drawing>
    {/* Antlers */}
    <path d="M36 26 Q30 16 32 6 M32 15 Q25 13 22 8 M60 26 Q66 16 64 6 M64 15 Q71 13 74 8" />
    {/* Ears */}
    <path d="M34 32 Q22 26 14 32 Q22 40 34 37" />
    <path d="M62 32 Q74 26 82 32 Q74 40 62 37" />
    {/* Face */}
    <path d="M34 30 Q48 20 62 30 Q66 52 56 70 Q48 78 40 70 Q30 52 34 30Z" />
    <ellipse cx="48" cy="66" fill={INK} rx="4.5" ry="3" stroke="none" />
    <circle cx="41" cy="45" fill={INK} r="2" stroke="none" />
    <circle cx="55" cy="45" fill={INK} r="2" stroke="none" />
    {/* Spots */}
    <circle cx="45" cy="32" fill={ACCENT} r="1.6" stroke="none" />
    <circle cx="52" cy="30" fill={ACCENT} r="1.6" stroke="none" />
    <circle cx="49" cy="36" fill={ACCENT} r="1.4" stroke="none" />
    {/* Collar */}
    <path d="M40 76 Q48 82 56 76" stroke={ACCENT} />
  </Drawing>
);

const Skyline: FC = () => (
  <Drawing>
    <path d="M70 12 A9 9 0 1 0 78 26 A7 7 0 1 1 70 12Z" />
    {/* Tower */}
    <path
      d="M48 8 V16 M44 16 L38 84 M52 16 L58 84 M44 16 H52 M42 38 H54 M40 58 H56"
      stroke={ACCENT}
    />
    <path d="M42 38 L54 58 M54 38 L42 58" stroke={ACCENT} strokeWidth="1.2" />
    {/* Blocks */}
    <path d="M10 84 V46 H26 V84 M26 84 V58 H36 V84 M60 84 V52 H74 V84 M74 84 V40 H86 V84" />
    <path
      d="M15 52 H21 M15 60 H21 M15 68 H21 M65 58 H69 M65 66 H69 M79 46 H81 M79 54 H81 M79 62 H81"
      strokeWidth="1.4"
    />
    <path d="M6 84 H90" />
  </Drawing>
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
