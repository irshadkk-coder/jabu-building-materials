import React from 'react';
import type { TechnicalVisualType } from '../data/products';

interface ProductIllustrationProps {
  type: TechnicalVisualType;
  label: string;
}

/**
 * Architectural technical specification plates drawn in JABU Navy (#0F234A),
 * Sand (#E3C598), and White for product categories rendered as engineering schematics.
 */
export const ProductIllustration: React.FC<ProductIllustrationProps> = ({
  type,
  label,
}) => {
  return (
    <div
      role="img"
      aria-label={label}
      className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#0F234A] transition-transform duration-500 ease-out group-hover:scale-[1.04]"
    >
      {/* Subtle Architectural Coordinate Grid */}
      <svg
        viewBox="0 0 400 300"
        className="h-full w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id={`grid-${type}`}
            width="25"
            height="25"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 25 0 L 0 0 0 25"
              fill="none"
              stroke="rgba(255,255,255,0.06)"
              strokeWidth="0.75"
            />
          </pattern>
          <radialGradient
            id={`glow-${type}`}
            cx="50%"
            cy="45%"
            r="60%"
          >
            <stop offset="0%" stopColor="#1B3466" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#091733" stopOpacity="1" />
          </radialGradient>
        </defs>

        <rect width="400" height="300" fill={`url(#glow-${type})`} />
        <rect width="400" height="300" fill={`url(#grid-${type})`} />

        {/* Corner Registration Marks */}
        <path
          d="M22 36 V22 H36 M364 22 H378 V36 M22 264 V278 H36 M364 278 H378 V264"
          stroke="#E3C598"
          strokeOpacity="0.4"
          strokeWidth="1.2"
        />

        {type === 'paints' && (
          <g>
            {/* Layered Paint Swatch Cards + Roller Assembly */}
            <rect x="78" y="68" width="96" height="148" rx="4" fill="#172E5A" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="1.5" />
            <rect x="90" y="82" width="72" height="36" rx="2" fill="#E3C598" />
            <rect x="90" y="126" width="72" height="34" rx="2" fill="#F7F8FA" fillOpacity="0.88" />
            <rect x="90" y="168" width="72" height="34" rx="2" fill="#9BB0CE" fillOpacity="0.65" />

            {/* Paint Drum & Roller Schematic */}
            <ellipse cx="268" cy="116" rx="52" ry="14" fill="#1B3466" stroke="#E3C598" strokeWidth="1.75" />
            <path d="M216 116 V210 C216 218 239 224 268 224 C297 224 320 218 320 210 V116" stroke="#FFFFFF" strokeOpacity="0.85" strokeWidth="1.75" />
            <path d="M216 146 C216 154 239 160 268 160 C297 160 320 154 320 146" stroke="#E3C598" strokeOpacity="0.55" strokeWidth="1.25" strokeDasharray="4 4" />
            {/* Roller */}
            <rect x="234" y="66" width="68" height="24" rx="5" fill="#E3C598" fillOpacity="0.92" stroke="#FFFFFF" strokeWidth="1.5" />
            <path d="M302 78 H326 V100" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
          </g>
        )}

        {type === 'electrical' && (
          <g>
            {/* Multi-Core Cable Cross-Section */}
            <circle cx="136" cy="150" r="62" fill="#122750" stroke="#FFFFFF" strokeOpacity="0.8" strokeWidth="2" />
            <circle cx="136" cy="150" r="50" stroke="#E3C598" strokeOpacity="0.5" strokeWidth="1.25" strokeDasharray="4 4" />
            <circle cx="136" cy="122" r="15" fill="#E3C598" fillOpacity="0.9" stroke="#091733" strokeWidth="1.5" />
            <circle cx="111" cy="166" r="15" fill="#FFFFFF" fillOpacity="0.82" stroke="#091733" strokeWidth="1.5" />
            <circle cx="161" cy="166" r="15" fill="#7D97BC" fillOpacity="0.9" stroke="#091733" strokeWidth="1.5" />
            <circle cx="136" cy="122" r="6" fill="#0F234A" />
            <circle cx="111" cy="166" r="6" fill="#0F234A" />
            <circle cx="161" cy="166" r="6" fill="#0F234A" />

            {/* Switch Plate & GI Trunking Profile */}
            <rect x="234" y="84" width="96" height="96" rx="4" fill="#172E5A" stroke="#FFFFFF" strokeOpacity="0.8" strokeWidth="1.75" />
            <rect x="252" y="102" width="24" height="58" rx="2" stroke="#E3C598" strokeWidth="1.75" />
            <rect x="288" y="102" width="24" height="58" rx="2" stroke="#E3C598" strokeWidth="1.75" />
            <line x1="258" y1="131" x2="270" y2="131" stroke="#FFFFFF" strokeWidth="2" />
            <line x1="294" y1="131" x2="306" y2="131" stroke="#FFFFFF" strokeWidth="2" />
            {/* Trunking Channel */}
            <path d="M234 202 V224 H330 V202" stroke="#E3C598" strokeWidth="2" />
            <line x1="246" y1="214" x2="318" y2="214" stroke="#FFFFFF" strokeOpacity="0.5" strokeWidth="1.25" />
          </g>
        )}

        {type === 'water-pumps' && (
          <g>
            {/* Centrifugal Pump Volute & Motor Housing */}
            <circle cx="144" cy="156" r="56" fill="#172E5A" stroke="#FFFFFF" strokeOpacity="0.85" strokeWidth="2" />
            <circle cx="144" cy="156" r="36" stroke="#E3C598" strokeWidth="1.5" strokeDasharray="5 4" />
            <circle cx="144" cy="156" r="14" fill="#E3C598" />
            {/* Impeller Vanes */}
            <path d="M144 120 Q162 136 144 142 M180 156 Q164 174 158 156 M144 192 Q126 176 144 170 M108 156 Q124 138 130 156" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
            {/* Vertical Discharge Flange */}
            <rect x="128" y="64" width="32" height="36" fill="#1B3466" stroke="#FFFFFF" strokeWidth="1.75" />
            <rect x="118" y="56" width="52" height="10" rx="2" fill="#E3C598" />
            {/* Motor Finned Body */}
            <rect x="200" y="114" width="114" height="84" rx="8" fill="#172E5A" stroke="#FFFFFF" strokeOpacity="0.85" strokeWidth="1.75" />
            <line x1="216" y1="132" x2="298" y2="132" stroke="#E3C598" strokeOpacity="0.7" strokeWidth="1.5" />
            <line x1="216" y1="148" x2="298" y2="148" stroke="#E3C598" strokeOpacity="0.7" strokeWidth="1.5" />
            <line x1="216" y1="164" x2="298" y2="164" stroke="#E3C598" strokeOpacity="0.7" strokeWidth="1.5" />
            <line x1="216" y1="180" x2="298" y2="180" stroke="#E3C598" strokeOpacity="0.7" strokeWidth="1.5" />
            {/* Baseplate */}
            <path d="M104 222 H316" stroke="#E3C598" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        )}

        {type === 'tile-adhesives' && (
          <g>
            {/* Isometric Tile Grid with Cross Spacers & Notched Adhesive Bed */}
            <rect x="76" y="72" width="104" height="72" rx="2" fill="#172E5A" stroke="#FFFFFF" strokeOpacity="0.85" strokeWidth="1.75" />
            <rect x="196" y="72" width="104" height="72" rx="2" fill="#172E5A" stroke="#FFFFFF" strokeOpacity="0.85" strokeWidth="1.75" />
            <rect x="76" y="160" width="104" height="72" rx="2" fill="#172E5A" stroke="#FFFFFF" strokeOpacity="0.85" strokeWidth="1.75" />
            <rect x="196" y="160" width="104" height="72" rx="2" fill="#1B3466" stroke="#E3C598" strokeWidth="1.75" />

            {/* Precision Cross Spacer at Center Junction */}
            <path d="M188 134 V170 M170 152 H206" stroke="#E3C598" strokeWidth="5" strokeLinecap="round" />

            {/* Notched Trowel Adhesive Ridges in 4th Quadrant */}
            <path d="M210 176 H286 M210 190 H286 M210 204 H286 M210 218 H286" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="3" strokeDasharray="10 6" />

            {/* Levelling Clip Wedge Callout */}
            <polygon points="322,126 352,168 322,168" fill="#E3C598" fillOpacity="0.9" />
            <rect x="314" y="168" width="44" height="10" rx="2" fill="#FFFFFF" fillOpacity="0.85" />
          </g>
        )}

        {type === 'gypsum-channels' && (
          <g>
            {/* Architectural Extruded C-Stud & U-Track Metal Framing Profiles */}
            {/* C-Stud Isometric Extrusion */}
            <path
              d="M84 198 L168 92 H214 L130 198 Z"
              fill="#1B3466"
              stroke="#FFFFFF"
              strokeOpacity="0.85"
              strokeWidth="1.75"
            />
            <path
              d="M84 198 V224 H130 V198"
              fill="#122750"
              stroke="#E3C598"
              strokeWidth="2.2"
            />
            <path
              d="M130 224 L214 118 V92"
              stroke="#FFFFFF"
              strokeOpacity="0.7"
              strokeWidth="1.75"
            />
            {/* U-Track Cross Section Profile */}
            <path
              d="M236 106 V214 H322 V106"
              stroke="#E3C598"
              strokeWidth="6"
              strokeLinejoin="miter"
            />
            <path
              d="M250 112 V200 H308 V112"
              stroke="#FFFFFF"
              strokeOpacity="0.45"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
            {/* Dimension Callout */}
            <line x1="236" y1="88" x2="322" y2="88" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="1" />
            <line x1="236" y1="82" x2="236" y2="94" stroke="#E3C598" strokeWidth="1.25" />
            <line x1="322" y1="82" x2="322" y2="94" stroke="#E3C598" strokeWidth="1.25" />
          </g>
        )}

        {type === 'access-panels' && (
          <g>
            {/* Recessed Flush-Mount Ceiling / Wall Inspection Hatch */}
            <rect x="96" y="54" width="208" height="192" rx="3" fill="#142A54" stroke="#FFFFFF" strokeOpacity="0.85" strokeWidth="2" />
            <rect x="114" y="72" width="172" height="156" rx="2" fill="#1B3466" stroke="#E3C598" strokeWidth="1.75" />
            {/* Inner Hinged Door Slightly Opened Perspective */}
            <polygon
              points="114,72 264,86 264,214 114,228"
              fill="#0F234A"
              stroke="#FFFFFF"
              strokeOpacity="0.9"
              strokeWidth="1.5"
            />
            {/* Concealed Hinge Markers */}
            <rect x="110" y="96" width="8" height="22" rx="1" fill="#E3C598" />
            <rect x="110" y="182" width="8" height="22" rx="1" fill="#E3C598" />
            {/* Push-Latch Indicator */}
            <circle cx="246" cy="150" r="7" stroke="#E3C598" strokeWidth="2" />
            <circle cx="246" cy="150" r="2.5" fill="#FFFFFF" />
          </g>
        )}

        {type === 'gypsum-compounds' && (
          <g>
            {/* Seamless Board Junction, Fiberglass Mesh Tape & Putty Blade */}
            <rect x="66" y="168" width="128" height="44" fill="#172E5A" stroke="#FFFFFF" strokeOpacity="0.8" strokeWidth="1.75" />
            <rect x="206" y="168" width="128" height="44" fill="#172E5A" stroke="#FFFFFF" strokeOpacity="0.8" strokeWidth="1.75" />
            {/* Joint Compound Feather Layer */}
            <path
              d="M126 168 Q200 144 274 168 Z"
              fill="#E3C598"
              fillOpacity="0.88"
            />
            {/* Mesh Tape Lines */}
            <line x1="164" y1="163" x2="236" y2="163" stroke="#091733" strokeWidth="2" strokeDasharray="4 3" />
            {/* Finishing Trowel Blade */}
            <polygon points="154,126 246,126 232,84 168,84" fill="#FFFFFF" fillOpacity="0.88" stroke="#0F234A" strokeWidth="1.5" />
            <rect x="190" y="54" width="20" height="30" rx="4" fill="#E3C598" />
          </g>
        )}

        {type === 'waterproofing' && (
          <g>
            {/* Multi-Layer Concrete + Waterproof Membrane + Repelled Droplets */}
            {/* Concrete Substrate */}
            <rect x="74" y="186" width="252" height="48" rx="2" fill="#142A54" stroke="#FFFFFF" strokeOpacity="0.7" strokeWidth="1.5" />
            <circle cx="110" cy="210" r="3" fill="#FFFFFF" fillOpacity="0.3" />
            <circle cx="152" cy="202" r="2.5" fill="#FFFFFF" fillOpacity="0.3" />
            <circle cx="218" cy="214" r="3.5" fill="#FFFFFF" fillOpacity="0.3" />
            <circle cx="284" cy="204" r="2.5" fill="#FFFFFF" fillOpacity="0.3" />

            {/* Primer Coat */}
            <rect x="74" y="168" width="252" height="18" fill="#1B3466" stroke="#FFFFFF" strokeOpacity="0.6" strokeWidth="1.25" />

            {/* Protective Waterproofing Barrier */}
            <rect x="74" y="148" width="252" height="20" fill="#E3C598" fillOpacity="0.92" />

            {/* Repelled Water Droplets Above Barrier */}
            <path d="M138 78 C138 78 122 100 122 110 A16 16 0 0 0 154 110 C154 100 138 78 138 78 Z" fill="#1B3466" stroke="#FFFFFF" strokeWidth="1.75" />
            <path d="M200 62 C200 62 180 90 180 104 A20 20 0 0 0 220 104 C220 90 200 62 200 62 Z" fill="#1B3466" stroke="#E3C598" strokeWidth="1.75" />
            <path d="M262 84 C262 84 248 102 248 112 A14 14 0 0 0 276 112 C276 102 262 84 262 84 Z" fill="#1B3466" stroke="#FFFFFF" strokeWidth="1.75" />
          </g>
        )}

        {type === 'water-heaters' && (
          <g>
            {/* Insulated Cylindrical Water Heater Cutaway */}
            <rect x="136" y="54" width="128" height="174" rx="28" fill="#172E5A" stroke="#FFFFFF" strokeOpacity="0.88" strokeWidth="2" />
            <rect x="150" y="68" width="100" height="146" rx="20" stroke="#E3C598" strokeOpacity="0.45" strokeWidth="1.25" strokeDasharray="4 4" />
            {/* Heating Element Coil */}
            <path
              d="M200 204 V134 C200 122 214 122 214 134 V178 C214 188 186 188 186 178 V134"
              stroke="#E3C598"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            {/* Temperature Dial */}
            <circle cx="200" cy="96" r="14" fill="#0F234A" stroke="#FFFFFF" strokeWidth="1.75" />
            <line x1="200" y1="96" x2="208" y2="90" stroke="#E3C598" strokeWidth="2" strokeLinecap="round" />
            {/* Cold Inlet / Hot Outlet Pipes */}
            <line x1="176" y1="228" x2="176" y2="254" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
            <line x1="224" y1="228" x2="224" y2="254" stroke="#E3C598" strokeWidth="3.5" strokeLinecap="round" />
          </g>
        )}
      </svg>
    </div>
  );
};
