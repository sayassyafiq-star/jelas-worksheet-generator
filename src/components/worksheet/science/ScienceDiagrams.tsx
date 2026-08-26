import React from 'react';
import { LabellingTarget, LabelAnchor } from '../../../types';

interface DiagramProps {
  target: LabellingTarget;
  labels: LabelAnchor[];
}

export const ScienceDiagram: React.FC<DiagramProps> = ({ target, labels }) => {
  return (
    <div className="relative w-full max-w-[620px] mx-auto my-2 border border-stone-300 rounded-lg p-2 bg-white flex items-center justify-center">
      <svg
        viewBox="0 0 500 380"
        className="w-full h-auto max-h-[340px]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <marker
            id="arrow"
            viewBox="0 0 10 10"
            refX="6"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#000000" />
          </marker>
        </defs>

        {/* 1. KUCING (CAT) ILLUSTRATION */}
        {target === 'kucing' && (
          <g stroke="#000000" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round">
            {/* Tail */}
            <path
              d="M 315 260 C 355 260, 385 220, 375 160 C 370 135, 345 135, 350 155 C 355 185, 340 230, 305 240 Z"
              fill="#ffffff"
            />

            {/* Back Haunch */}
            <path
              d="M 270 200 C 315 210, 325 260, 305 295 C 290 305, 265 305, 260 295 C 255 270, 260 225, 270 200 Z"
              fill="#ffffff"
            />

            {/* Main Body */}
            <path
              d="M 185 180 C 185 160, 255 160, 285 180 C 310 200, 300 280, 275 295 C 240 305, 195 300, 185 275 Z"
              fill="#ffffff"
            />

            {/* Fur texture marks on back */}
            <path d="M 270 170 C 275 165, 285 165, 290 170" strokeWidth="1.5" />
            <path d="M 260 185 C 265 180, 275 180, 280 185" strokeWidth="1.5" />
            <path d="M 275 200 C 280 195, 290 195, 295 200" strokeWidth="1.5" />

            {/* Front Left Leg & Paw */}
            <path
              d="M 195 230 L 195 295 C 195 302, 215 302, 215 295 L 215 230"
              fill="#ffffff"
            />
            <line x1="202" y1="292" x2="202" y2="300" strokeWidth="1.5" />
            <line x1="208" y1="292" x2="208" y2="300" strokeWidth="1.5" />

            {/* Front Right Leg & Paw */}
            <path
              d="M 230 230 L 230 295 C 230 302, 250 302, 250 295 L 250 225"
              fill="#ffffff"
            />
            <line x1="237" y1="292" x2="237" y2="300" strokeWidth="1.5" />
            <line x1="243" y1="292" x2="243" y2="300" strokeWidth="1.5" />

            {/* Chest / Bib */}
            <path
              d="M 190 180 C 190 220, 220 240, 220 240 C 220 240, 240 220, 235 180"
              strokeWidth="1.5"
            />

            {/* Head */}
            <ellipse cx="190" cy="145" rx="44" ry="38" fill="#ffffff" />

            {/* Left Ear */}
            <path d="M 152 125 L 158 82 C 160 78, 168 80, 178 95 L 184 112" fill="#ffffff" />
            <path d="M 158 120 L 163 90 L 176 108" fill="none" strokeWidth="1.5" />

            {/* Right Ear */}
            <path d="M 196 112 L 202 95 C 212 80, 220 78, 222 82 L 228 125" fill="#ffffff" />
            <path d="M 204 108 L 217 90 L 222 120" fill="none" strokeWidth="1.5" />

            {/* Left Eye */}
            <ellipse cx="174" cy="138" rx="6.5" ry="7.5" fill="#000000" />
            <circle cx="172" cy="136" r="2.2" fill="#ffffff" stroke="none" />

            {/* Right Eye */}
            <ellipse cx="206" cy="138" rx="6.5" ry="7.5" fill="#000000" />
            <circle cx="204" cy="136" r="2.2" fill="#ffffff" stroke="none" />

            {/* Muzzle & Nose */}
            <polygon points="186,152 194,152 190,157" fill="#000000" />
            <path d="M 190 157 L 190 162" strokeWidth="1.8" />
            <path d="M 190 162 C 184 168, 178 165, 176 162" strokeWidth="1.8" />
            <path d="M 190 162 C 196 168, 202 165, 204 162" strokeWidth="1.8" />

            {/* Left Whiskers */}
            <line x1="168" y1="156" x2="132" y2="150" strokeWidth="1.5" />
            <line x1="168" y1="162" x2="128" y2="164" strokeWidth="1.5" />
            <line x1="168" y1="168" x2="134" y2="178" strokeWidth="1.5" />

            {/* Right Whiskers */}
            <line x1="212" y1="156" x2="248" y2="150" strokeWidth="1.5" />
            <line x1="212" y1="162" x2="252" y2="164" strokeWidth="1.5" />
            <line x1="212" y1="168" x2="246" y2="178" strokeWidth="1.5" />
          </g>
        )}

        {/* 2. AYAM (ROOSTER) ILLUSTRATION */}
        {target === 'ayam' && (
          <g stroke="#000000" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round">
            {/* Comb (Balung) on top */}
            <path
              d="M 195 95 C 190 70, 205 58, 212 68 C 220 54, 235 56, 238 72 C 248 62, 258 72, 250 94 Z"
              fill="#ffffff"
            />

            {/* Tail Feathers (Ekor) */}
            <path
              d="M 315 195 C 345 140, 385 115, 395 135 C 365 165, 345 195, 330 225 Z"
              fill="#ffffff"
            />
            <path
              d="M 320 205 C 355 160, 390 145, 390 170 C 360 195, 340 225, 325 240 Z"
              fill="#ffffff"
            />
            <path
              d="M 315 220 C 345 185, 375 180, 370 205 C 345 225, 325 245, 310 250 Z"
              fill="#ffffff"
            />

            {/* Head & Neck Profile */}
            <path
              d="M 188 115 C 178 128, 180 155, 192 180 C 205 205, 215 225, 210 245"
            />
            <path
              d="M 245 95 C 255 120, 255 160, 245 190"
            />

            {/* Body */}
            <path
              d="M 210 245 C 210 285, 255 295, 295 280 C 330 260, 335 215, 315 190 C 290 165, 245 185, 225 205"
              fill="#ffffff"
            />

            {/* Wing (Kepak) */}
            <path
              d="M 235 205 C 265 185, 295 200, 290 235 C 285 255, 255 260, 235 235 Z"
              fill="#ffffff"
            />
            <path d="M 252 215 C 265 228, 275 235, 280 235" strokeWidth="1.5" />
            <path d="M 245 228 C 258 240, 268 245, 272 245" strokeWidth="1.5" />

            {/* Beak (Paruh) */}
            <polygon points="188,118 152,126 186,136" fill="#ffffff" />
            <line x1="186" y1="126" x2="156" y2="126" strokeWidth="1.5" />

            {/* Eye */}
            <circle cx="204" cy="112" r="5.5" fill="#000000" />
            <circle cx="202" cy="110" r="1.8" fill="#ffffff" stroke="none" />

            {/* Wattle (Gelambir) */}
            <path
              d="M 186 136 C 176 148, 185 162, 194 150 Z"
              fill="#ffffff"
            />

            {/* Left Leg & Claws (Kaki) */}
            <line x1="245" y1="285" x2="242" y2="330" strokeWidth="2.5" />
            <line x1="242" y1="330" x2="222" y2="335" strokeWidth="2" />
            <line x1="242" y1="330" x2="242" y2="340" strokeWidth="2" />
            <line x1="242" y1="330" x2="258" y2="335" strokeWidth="2" />
            {/* Spur (Taji) */}
            <line x1="243" y1="318" x2="254" y2="312" strokeWidth="1.8" />

            {/* Right Leg & Claws */}
            <line x1="280" y1="280" x2="284" y2="330" strokeWidth="2.5" />
            <line x1="284" y1="330" x2="266" y2="335" strokeWidth="2" />
            <line x1="284" y1="330" x2="286" y2="340" strokeWidth="2" />
            <line x1="284" y1="330" x2="302" y2="335" strokeWidth="2" />
            <line x1="283" y1="318" x2="272" y2="312" strokeWidth="1.8" />
          </g>
        )}

        {/* 3. IKAN (FISH) ILLUSTRATION */}
        {target === 'ikan' && (
          <g stroke="#000000" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round">
            {/* Dorsal Fin (Sirip Atas) */}
            <path
              d="M 225 132 C 255 78, 310 90, 325 140 Z"
              fill="#ffffff"
            />
            <line x1="248" y1="125" x2="265" y2="92" strokeWidth="1.5" />
            <line x1="272" y1="128" x2="288" y2="94" strokeWidth="1.5" />
            <line x1="295" y1="132" x2="308" y2="105" strokeWidth="1.5" />

            {/* Ventral / Pelvic Fin (Sirip Bawah) */}
            <path
              d="M 235 245 C 248 285, 275 285, 280 242 Z"
              fill="#ffffff"
            />
            <line x1="248" y1="250" x2="255" y2="278" strokeWidth="1.5" />
            <line x1="262" y1="248" x2="268" y2="276" strokeWidth="1.5" />

            {/* Anal Fin */}
            <path
              d="M 298 238 C 310 268, 330 268, 335 230 Z"
              fill="#ffffff"
            />

            {/* Tail Fin (Ekor) */}
            <path
              d="M 360 190 C 390 135, 435 125, 425 190 C 435 255, 390 245, 360 190 Z"
              fill="#ffffff"
            />
            <line x1="372" y1="190" x2="418" y2="152" strokeWidth="1.5" />
            <line x1="378" y1="190" x2="422" y2="190" strokeWidth="1.5" />
            <line x1="372" y1="190" x2="418" y2="228" strokeWidth="1.5" />

            {/* Main Streamlined Fish Body */}
            <path
              d="M 115 190 C 150 120, 295 110, 365 190 C 295 270, 150 260, 115 190 Z"
              fill="#ffffff"
            />

            {/* Mouth (Mulut) */}
            <path d="M 115 190 L 130 185" strokeWidth="2.2" />
            <path d="M 115 190 L 130 195" strokeWidth="2.2" />

            {/* Eye (Mata) */}
            <circle cx="158" cy="165" r="9" fill="#ffffff" strokeWidth="2.2" />
            <circle cx="158" cy="165" r="5" fill="#000000" />
            <circle cx="156" cy="163" r="1.8" fill="#ffffff" stroke="none" />

            {/* Gill Cover / Insang */}
            <path d="M 192 150 C 212 175, 212 205, 192 230" strokeWidth="2.2" />

            {/* Pectoral Fin (Sirip Dada) */}
            <path
              d="M 205 190 C 225 190, 242 205, 235 222 C 220 225, 205 210, 205 190 Z"
              fill="#ffffff"
              strokeWidth="1.8"
            />
            <line x1="210" y1="196" x2="230" y2="214" strokeWidth="1.2" />

            {/* Scales (Sisik) Pattern */}
            <path d="M 240 165 C 248 173, 258 173, 266 165" strokeWidth="1.5" />
            <path d="M 264 165 C 272 173, 282 173, 290 165" strokeWidth="1.5" />
            <path d="M 288 165 C 296 173, 306 173, 314 165" strokeWidth="1.5" />

            <path d="M 252 180 C 260 188, 270 188, 278 180" strokeWidth="1.5" />
            <path d="M 276 180 C 284 188, 294 188, 302 180" strokeWidth="1.5" />
            <path d="M 300 180 C 308 188, 318 188, 326 180" strokeWidth="1.5" />

            <path d="M 242 195 C 250 203, 260 203, 268 195" strokeWidth="1.5" />
            <path d="M 266 195 C 274 203, 284 203, 292 195" strokeWidth="1.5" />
            <path d="M 290 195 C 298 203, 308 203, 316 195" strokeWidth="1.5" />

            <path d="M 254 210 C 262 218, 272 218, 280 210" strokeWidth="1.5" />
            <path d="M 278 210 C 286 218, 296 218, 304 210" strokeWidth="1.5" />
          </g>
        )}

        {/* 4. TUMBUHAN (PLANT) ILLUSTRATION */}
        {target === 'tumbuhan' && (
          <g stroke="#000000" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round">
            {/* Ground / Soil line */}
            <line x1="110" y1="275" x2="390" y2="275" strokeWidth="2" strokeDasharray="6,4" />
            <text x="350" y="270" fontSize="11" stroke="none" fill="#444444" fontStyle="italic" fontFamily="Century Gothic, sans-serif">
              Permukaan Tanah
            </text>

            {/* Soil texture stipples */}
            <circle cx="160" cy="290" r="1.5" fill="#666666" stroke="none" />
            <circle cx="190" cy="305" r="1.5" fill="#666666" stroke="none" />
            <circle cx="320" cy="295" r="1.5" fill="#666666" stroke="none" />
            <circle cx="350" cy="315" r="1.5" fill="#666666" stroke="none" />

            {/* Stem (Batang) */}
            <path
              d="M 245 275 L 247 90 L 253 90 L 255 275 Z"
              fill="#ffffff"
            />

            {/* Flower at top (Bunga) */}
            <g>
              {/* Petals */}
              <ellipse cx="250" cy="44" rx="10" ry="12" fill="#ffffff" />
              <ellipse cx="270" cy="53" rx="12" ry="10" fill="#ffffff" />
              <ellipse cx="264" cy="76" rx="11" ry="11" fill="#ffffff" />
              <ellipse cx="236" cy="76" rx="11" ry="11" fill="#ffffff" />
              <ellipse cx="230" cy="53" rx="12" ry="10" fill="#ffffff" />
              {/* Flower Center */}
              <circle cx="250" cy="62" r="9" fill="#ffffff" strokeWidth="2.2" />
              <circle cx="250" cy="62" r="3" fill="#000000" stroke="none" />
            </g>

            {/* Left Leaf (Daun) */}
            <g>
              <path
                d="M 246 155 C 210 135, 165 140, 155 158 C 175 180, 220 178, 246 166"
                fill="#ffffff"
              />
              <line x1="246" y1="160" x2="162" y2="155" strokeWidth="1.5" />
              <line x1="220" y1="158" x2="208" y2="148" strokeWidth="1.2" />
              <line x1="200" y1="156" x2="190" y2="148" strokeWidth="1.2" />
              <line x1="220" y1="158" x2="212" y2="168" strokeWidth="1.2" />
              <line x1="200" y1="156" x2="192" y2="166" strokeWidth="1.2" />
            </g>

            {/* Right Leaf */}
            <g>
              <path
                d="M 254 195 C 290 175, 335 180, 345 198 C 325 220, 280 218, 254 206"
                fill="#ffffff"
              />
              <line x1="254" y1="200" x2="338" y2="195" strokeWidth="1.5" />
              <line x1="280" y1="198" x2="292" y2="188" strokeWidth="1.2" />
              <line x1="300" y1="197" x2="310" y2="188" strokeWidth="1.2" />
              <line x1="280" y1="198" x2="288" y2="208" strokeWidth="1.2" />
              <line x1="300" y1="197" x2="308" y2="206" strokeWidth="1.2" />
            </g>

            {/* Fruit (Buah) */}
            <g>
              <path d="M 252 125 C 268 118, 282 122, 288 126" strokeWidth="2" />
              <ellipse cx="292" cy="138" rx="14" ry="14" fill="#ffffff" strokeWidth="2.2" />
              <path d="M 288 126 C 290 122, 296 122, 298 126" strokeWidth="1.5" />
              <circle cx="288" cy="133" r="2" fill="#000000" stroke="none" />
            </g>

            {/* Taproot & Lateral Roots (Akar) */}
            <g>
              {/* Main Taproot (Akar Tunjang) */}
              <path d="M 250 275 L 250 355" strokeWidth="2.8" />
              {/* Lateral Branching Roots */}
              <path d="M 250 290 C 235 305, 215 315, 185 325" strokeWidth="2" />
              <path d="M 250 290 C 265 305, 285 315, 315 325" strokeWidth="2" />
              <path d="M 250 315 C 238 328, 222 338, 200 348" strokeWidth="1.8" />
              <path d="M 250 315 C 262 328, 278 338, 300 348" strokeWidth="1.8" />
              <path d="M 250 338 L 235 352" strokeWidth="1.5" />
              <path d="M 250 338 L 265 352" strokeWidth="1.5" />
            </g>
          </g>
        )}

        {/* 5. MANUSIA (HUMAN BODY) ILLUSTRATION */}
        {target === 'manusia' && (
          <g stroke="#000000" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round">
            {/* Shoes */}
            <ellipse cx="232" cy="330" rx="15" ry="7" fill="#ffffff" />
            <ellipse cx="268" cy="330" rx="15" ry="7" fill="#ffffff" />

            {/* Trousers / Legs (Kaki) */}
            <path
              d="M 218 195 L 282 195 L 278 324 L 256 324 L 252 230 L 248 230 L 244 324 L 222 324 Z"
              fill="#ffffff"
            />
            {/* Knee indication lines (Lutut) */}
            <path d="M 228 268 C 233 271, 239 271, 242 268" strokeWidth="1.5" />
            <path d="M 258 268 C 261 271, 267 271, 272 268" strokeWidth="1.5" />

            {/* Shirt / Torso */}
            <path
              d="M 224 108 L 276 108 L 284 195 L 216 195 Z"
              fill="#ffffff"
            />
            {/* Shirt Collar */}
            <polygon points="238,108 250,118 262,108" fill="#ffffff" strokeWidth="1.5" />

            {/* Left Arm & Hand (Tangan) */}
            <path
              d="M 224 112 L 182 162 C 176 168, 178 178, 185 178 C 190 178, 196 172, 198 166 L 220 132"
              fill="#ffffff"
            />

            {/* Right Arm & Hand */}
            <path
              d="M 276 112 L 318 162 C 324 168, 322 178, 315 178 C 310 178, 304 172, 302 166 L 280 132"
              fill="#ffffff"
            />

            {/* Neck */}
            <line x1="245" y1="98" x2="245" y2="108" strokeWidth="2" />
            <line x1="255" y1="98" x2="255" y2="108" strokeWidth="2" />

            {/* Head (Kepala) */}
            <ellipse cx="250" cy="70" rx="28" ry="30" fill="#ffffff" />

            {/* Hair (Rambut) */}
            <path
              d="M 222 65 C 222 38, 240 32, 250 32 C 265 32, 278 38, 278 65 C 272 48, 260 44, 250 46 C 240 44, 228 48, 222 65 Z"
              fill="#000000"
              stroke="none"
            />

            {/* Left Ear */}
            <path d="M 222 64 C 215 64, 215 76, 222 76" strokeWidth="2" />

            {/* Right Ear (Telinga) */}
            <path d="M 278 64 C 285 64, 285 76, 278 76" strokeWidth="2" />

            {/* Left Eye */}
            <circle cx="238" cy="66" r="3.2" fill="#000000" />
            <circle cx="237" cy="65" r="1" fill="#ffffff" stroke="none" />

            {/* Right Eye */}
            <circle cx="262" cy="66" r="3.2" fill="#000000" />
            <circle cx="261" cy="65" r="1" fill="#ffffff" stroke="none" />

            {/* Eyebrows */}
            <path d="M 233 59 C 237 57, 242 58, 244 60" strokeWidth="1.5" />
            <path d="M 256 60 C 258 58, 263 57, 267 59" strokeWidth="1.5" />

            {/* Nose (Hidung) */}
            <path d="M 250 68 L 247 77 L 253 77" strokeWidth="1.8" />

            {/* Smile / Mouth (Mulut) */}
            <path d="M 242 86 C 246 91, 254 91, 258 86" strokeWidth="2" />
          </g>
        )}

        {/* 6. CALLOUT ARROWS & LABELS */}
        {labels.map((lbl) => {
          // Calculate start & end of arrow line
          const startX = lbl.side === 'left' ? lbl.boxX + 90 : lbl.boxX - 5;
          const startY = lbl.boxY + 12;

          return (
            <g key={lbl.id}>
              {/* Connecting Line with Arrow pointing to diagram part */}
              <line
                x1={startX}
                y1={startY}
                x2={lbl.targetX}
                y2={lbl.targetY}
                stroke="#000000"
                strokeWidth="1.8"
                strokeDasharray="none"
                markerEnd="url(#arrow)"
              />
              {/* Target focus dot */}
              <circle cx={lbl.targetX} cy={lbl.targetY} r="3" fill="#000000" />
            </g>
          );
        })}
      </svg>

      {/* HTML DOTTED ANSWER BOXES (Rendered cleanly around diagram for student writing) */}
      {labels.map((lbl) => {
        const leftPercent = (lbl.boxX / 500) * 100;
        const topPercent = (lbl.boxY / 380) * 100;

        return (
          <div
            key={lbl.id}
            style={{
              position: 'absolute',
              left: `${leftPercent}%`,
              top: `${topPercent}%`,
              width: '115px',
              height: '30px',
            }}
            className="border-2 border-dashed border-black bg-white rounded flex items-center justify-center text-xs font-semibold px-1 text-center shadow-xs"
          >
            <span className="text-[11px] text-stone-400 select-none">Jawapan</span>
          </div>
        );
      })}
    </div>
  );
};
