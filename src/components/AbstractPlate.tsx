import React from 'react';

interface AbstractPlateProps {
  variant?: number;
  label?: string;
  year?: string;
  aspect?: 'hero' | 'card' | 'wide';
  className?: string;
}

export const AbstractPlate: React.FC<AbstractPlateProps> = ({
  variant = 0,
  label,
  year,
  aspect = 'card',
  className = '',
}) => {
  const index = ((variant % 12) + 12) % 12;
  const viewBox = aspect === 'hero' ? '0 0 480 180' : '0 0 480 320';
  const h = aspect === 'hero' ? 180 : 320;

  return (
    <div className={`w-full border border-outline bg-surface-inverted p-gutter-md ${className}`}>
      <svg
        viewBox={viewBox}
        className="w-full h-auto block"
        role="img"
        aria-label={label ? `Composición geométrica abstracta: ${label}` : 'Composición geométrica abstracta de estilo suizo'}
      >
        <rect x="0" y="0" width="480" height={h} fill="#0D0D0D" />

        {/* Variant 0: Half-circle + Vermilion square + grid lines (Hero / Winterhafen) */}
        {index === 0 && (
          <>
            <circle cx="96" cy={h / 2} r={aspect === 'hero' ? 68 : 104} fill="#EDE8DC" />
            <rect
              x="96"
              y={aspect === 'hero' ? 22 : 56}
              width={aspect === 'hero' ? 68 : 104}
              height={aspect === 'hero' ? 136 : 208}
              fill="#0D0D0D"
            />
            <rect
              x="196"
              y={aspect === 'hero' ? 22 : 56}
              width={aspect === 'hero' ? 104 : 136}
              height={aspect === 'hero' ? 104 : 136}
              fill="#FF3B1F"
            />
            <line
              x1="196"
              y1={aspect === 'hero' ? 146 : 236}
              x2="452"
              y2={aspect === 'hero' ? 146 : 236}
              stroke="#EDE8DC"
              strokeWidth="2"
            />
            <line x1="340" y1="22" x2="340" y2={h - 22} stroke="#EDE8DC" strokeWidth="1" />
            <line x1="396" y1="22" x2="396" y2={h - 22} stroke="#EDE8DC" strokeWidth="1" />
            <line x1="452" y1="22" x2="452" y2={h - 22} stroke="#EDE8DC" strokeWidth="1" />
            <rect x="335" y={h / 2 - 15} width="10" height="10" fill="#FF3B1F" />
          </>
        )}

        {/* Variant 1: Venice Biennale modular spatial grid */}
        {index === 1 && (
          <>
            <rect x="28" y="28" width="148" height="264" fill="none" stroke="#EDE8DC" strokeWidth="1.5" />
            <line x1="28" y1="160" x2="452" y2="160" stroke="#EDE8DC" strokeWidth="1" />
            <rect x="102" y="28" width="74" height="132" fill="#EDE8DC" />
            <rect x="200" y="28" width="72" height="264" fill="#FF3B1F" />
            <circle cx="356" cy="160" r="68" fill="none" stroke="#EDE8DC" strokeWidth="1.5" />
            <circle cx="356" cy="160" r="18" fill="#FF3B1F" />
            <rect x="432" y="28" width="20" height="264" fill="#EDE8DC" />
          </>
        )}

        {/* Variant 2: Edition Übermass — Book Spread Symmetry */}
        {index === 2 && (
          <>
            <rect x="36" y="40" width="196" height="240" fill="#EDE8DC" />
            <rect x="248" y="40" width="196" height="240" fill="#EDE8DC" />
            <line x1="240" y1="24" x2="240" y2="296" stroke="#FF3B1F" strokeWidth="2" />
            <rect x="60" y="68" width="148" height="84" fill="#0D0D0D" />
            <rect x="60" y="172" width="72" height="72" fill="#FF3B1F" />
            <line x1="272" y1="88" x2="420" y2="88" stroke="#0D0D0D" strokeWidth="4" />
            <line x1="272" y1="108" x2="392" y2="108" stroke="#0D0D0D" strokeWidth="2" />
            <line x1="272" y1="128" x2="412" y2="128" stroke="#0D0D0D" strokeWidth="2" />
            <circle cx="346" cy="212" r="36" fill="#0D0D0D" />
          </>
        )}

        {/* Variant 3: Bühne Nordkreuz Berlin — Kinetic Diagonal Tension */}
        {index === 3 && (
          <>
            <polygon points="32,284 176,36 320,284" fill="#FF3B1F" />
            <circle cx="176" cy="204" r="38" fill="#0D0D0D" />
            <rect x="336" y="36" width="22" height="248" fill="#EDE8DC" />
            <rect x="374" y="36" width="44" height="248" fill="#EDE8DC" />
            <rect x="434" y="36" width="18" height="118" fill="#EDE8DC" />
            <line x1="336" y1="176" x2="452" y2="176" stroke="#FF3B1F" strokeWidth="4" />
            <line x1="336" y1="210" x2="452" y2="210" stroke="#EDE8DC" strokeWidth="1.5" />
          </>
        )}

        {/* Variant 4: Werkschule Archiv Dessau — Monolith & Axis */}
        {index === 4 && (
          <>
            <rect x="40" y="32" width="112" height="256" fill="#EDE8DC" />
            <circle cx="96" cy="96" r="32" fill="#FF3B1F" />
            <rect x="64" y="156" width="64" height="96" fill="#0D0D0D" />
            <line x1="184" y1="32" x2="184" y2="288" stroke="#EDE8DC" strokeWidth="1" />
            <line x1="184" y1="160" x2="444" y2="160" stroke="#EDE8DC" strokeWidth="1.5" />
            <circle cx="314" cy="160" r="88" fill="none" stroke="#EDE8DC" strokeWidth="2" />
            <rect x="270" y="116" width="88" height="88" fill="none" stroke="#FF3B1F" strokeWidth="2" />
            <rect x="308" y="154" width="12" height="12" fill="#EDE8DC" />
          </>
        )}

        {/* Variant 5: Umbral Sonoro Barcelona — Acoustic Frequency Bars */}
        {index === 5 && (
          <>
            <rect x="32" y="116" width="28" height="168" fill="#EDE8DC" />
            <rect x="76" y="52" width="28" height="232" fill="#FF3B1F" />
            <rect x="120" y="148" width="28" height="136" fill="#EDE8DC" />
            <rect x="164" y="84" width="28" height="200" fill="#EDE8DC" />
            <rect x="208" y="36" width="28" height="248" fill="#FF3B1F" />
            <circle cx="352" cy="160" r="86" fill="#EDE8DC" />
            <circle cx="352" cy="160" r="46" fill="#0D0D0D" />
            <rect x="352" y="114" width="86" height="92" fill="#FF3B1F" />
          </>
        )}

        {/* Variant 6-9: Partner / Team Geometric Portraits */}
        {index === 6 && (
          <>
            <rect x="40" y="40" width="400" height="240" fill="none" stroke="#EDE8DC" strokeWidth="1" />
            <circle cx="160" cy="160" r="84" fill="#EDE8DC" />
            <rect x="160" y="76" width="84" height="168" fill="#FF3B1F" />
            <line x1="280" y1="76" x2="408" y2="76" stroke="#EDE8DC" strokeWidth="2" />
            <line x1="280" y1="160" x2="408" y2="160" stroke="#EDE8DC" strokeWidth="2" />
            <line x1="280" y1="244" x2="408" y2="244" stroke="#EDE8DC" strokeWidth="2" />
          </>
        )}

        {index === 7 && (
          <>
            <rect x="52" y="48" width="120" height="224" fill="#EDE8DC" />
            <rect x="188" y="48" width="120" height="104" fill="#FF3B1F" />
            <rect x="188" y="168" width="120" height="104" fill="none" stroke="#EDE8DC" strokeWidth="2" />
            <circle cx="378" cy="160" r="56" fill="#EDE8DC" />
            <rect x="372" y="154" width="12" height="12" fill="#FF3B1F" />
          </>
        )}

        {index === 8 && (
          <>
            <polygon points="48,268 180,52 312,268" fill="none" stroke="#EDE8DC" strokeWidth="2" />
            <polygon points="104,268 180,140 256,268" fill="#FF3B1F" />
            <rect x="336" y="52" width="96" height="216" fill="#EDE8DC" />
            <circle cx="384" cy="160" r="24" fill="#0D0D0D" />
          </>
        )}

        {index === 9 && (
          <>
            <circle cx="240" cy="160" r="108" fill="none" stroke="#EDE8DC" strokeWidth="1.5" />
            <line x1="40" y1="160" x2="440" y2="160" stroke="#EDE8DC" strokeWidth="1" />
            <line x1="240" y1="24" x2="240" y2="296" stroke="#EDE8DC" strokeWidth="1" />
            <rect x="132" y="52" width="108" height="108" fill="#EDE8DC" />
            <rect x="240" y="160" width="108" height="108" fill="#FF3B1F" />
          </>
        )}

        {/* Variant 10: Journal / Static Architecture */}
        {index === 10 && (
          <>
            <rect x="36" y="36" width="408" height="248" fill="none" stroke="#EDE8DC" strokeWidth="1" />
            <line x1="172" y1="36" x2="172" y2="284" stroke="#EDE8DC" strokeWidth="1" />
            <line x1="308" y1="36" x2="308" y2="284" stroke="#EDE8DC" strokeWidth="1" />
            <rect x="52" y="52" width="104" height="104" fill="#FF3B1F" />
            <circle cx="240" cy="160" r="52" fill="#EDE8DC" />
            <rect x="324" y="164" width="104" height="104" fill="#EDE8DC" />
          </>
        )}

        {/* Variant 11: 404 Broken Grid Diagram */}
        {index === 11 && (
          <>
            <rect x="36" y="36" width="408" height="248" fill="none" stroke="#EDE8DC" strokeWidth="1" strokeDasharray="6 6" />
            <line x1="36" y1="36" x2="220" y2="148" stroke="#FF3B1F" strokeWidth="3" />
            <line x1="260" y1="172" x2="444" y2="284" stroke="#FF3B1F" strokeWidth="3" />
            <circle cx="240" cy="160" r="44" fill="none" stroke="#EDE8DC" strokeWidth="2" />
            <rect x="234" y="154" width="12" height="12" fill="#FF3B1F" />
            <line x1="240" y1="20" x2="240" y2="96" stroke="#EDE8DC" strokeWidth="1.5" />
            <line x1="240" y1="224" x2="240" y2="300" stroke="#EDE8DC" strokeWidth="1.5" />
          </>
        )}
      </svg>

      {(label || year) && (
        <div className="flex items-center justify-between pt-gutter-sm border-t border-muted-inverted mt-gutter-sm gap-gutter-md">
          <span className="font-label text-[12px] tracking-[0.12em] uppercase text-on-surface-inverted truncate">
            {label}
          </span>
          {/* Espacio para que el texto visible (código + año) coincida con el nombre accesible del botón; en flex no se renderiza. */}
          {" "}
          {year && (
            <span className="font-label text-[12px] tracking-[0.12em] uppercase text-muted-inverted tabular-nums shrink-0">
              {year}
            </span>
          )}
        </div>
      )}
    </div>
  );
};
