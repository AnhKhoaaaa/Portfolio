import { memo, useId } from "react";

const ink = "#361e0e",
  ivory = "#fff1cf";
const fore =
  "M5 -11 C47 -91 169 -178 248 -179 Q273 -179 262 -147 Q255 -132 258 -123 Q245 -110 247 -96 Q232 -85 235 -71 Q222 -63 223 -46 Q208 -39 209 -24 Q194 -17 194 -3 Q180 0 174 14 Q159 14 148 26 Q113 36 10 8Z";
const hind =
  "M7 -4 Q90 -33 179 5 Q189 28 176 41 Q183 61 163 71 Q168 88 148 96 Q152 113 126 120 C119 139 112 172 119 192 C103 184 97 143 95 131 Q75 148 64 130 Q46 141 35 118 Q17 121 15 93 Q5 60 7 -4Z";
const panes = [
  "M11 -12 Q90 -131 219 -165 Q194 -150 154 -120 Q112 -91 95 -83 Q52 -60 11 -12",
  "M13 -13 Q75 -83 143 -114 Q123 -78 113 -68 Q70 -50 13 -13",
  "M14 -10 Q99 -61 114 -62 L113 -43 Q88 -42 14 -10",
  "M120 -67 Q141 -109 202 -143 Q194 -123 177 -110 L128 -69Z",
  "M120 -62 L179 -105 Q197 -113 202 -105 Q204 -95 180 -81 L121 -51Z",
  "M119 -45 L185 -77 Q204 -81 198 -67 Q195 -58 120 -34Z",
  "M13 -6 Q79 -36 112 -37 L113 -23 Q94 -22 13 -6",
  "M120 -28 L184 -52 Q207 -58 187 -38 Q163 -29 120 -18Z",
  "M12 -3 Q92 -19 119 -14 Q141 -18 179 -28 Q180 -12 161 -10 L15 2Z",
  "M19 5 L159 -4 Q175 -1 152 9 C112 22 58 10 19 5",
];
const tails = [
  "M13 14 L157 22 Q180 46 151 42Z",
  "M15 15 L149 46 Q170 78 142 62Z",
  "M15 16 L135 65 Q159 102 128 83Z",
  "M14 17 L119 82 Q137 115 109 99Z",
  "M14 20 L100 97 Q115 125 89 111Z",
  "M14 24 L78 108 Q73 129 59 105Z",
  "M13 30 L48 101 Q36 120 27 95Z",
];
const dots = [
  [237, -153, 7],
  [231, -134, 4],
  [214, -123, 6],
  [208, -88, 7],
  [205, -63, 5],
  [196, -30, 3],
  [177, 1, 5],
  [155, 14, 3],
];
const series = (n: number) => Array.from({ length: n }, (_, i) => i);

// Each colourway uses exactly the same engraving. Only the pigment changes.
export const Specimen = memo(function Specimen({
  blue = false,
}: {
  blue?: boolean;
}) {
  const id = useId();
  const ref = (suffix: string) => "url(#" + id + suffix + ")";
  const [light, mid, shade] = blue
    ? ["#bce2d4", "#55968b", "#174444"]
    : ["#ffda8c", "#f88a39", "#af3711"];
  return (
    <svg
      className="specimen"
      viewBox="-287 -205 574 410"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={id + "wash"} x1="0%" y1="40%" x2="100%" y2="78%">
          <stop stopColor={shade} />
          <stop offset=".39" stopColor={mid} />
          <stop offset=".83" stopColor={light} />
          <stop offset="1" stopColor={mid} />
        </linearGradient>
        <pattern
          id={id + "grain"}
          width="2.9"
          height="2.9"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(27)"
        >
          <path stroke={ink} opacity=".5" strokeWidth=".65" d="M0 1H3" />
        </pattern>
        <g id={id + "wing"} fill={ink} strokeLinejoin="round">
          <path d={hind} stroke={ink} strokeWidth="2" />
          {tails.map((d, i) => (
            <path key={i} d={d} fill={ref("wash")} />
          ))}
          <path d={hind} fill={ref("grain")} />
          <g fill="none" stroke={ivory} strokeWidth=".75">
            {series(31).map((i) => (
              <path
                key={i}
                d={`M12 12 Q${50 + i * 1.5} ${20 + i * 2} ${154 - i * 4.3} ${26 + Math.sin(i * 0.068) * 83}`}
                opacity={0.38 + (i % 4) * 0.14}
              />
            ))}
            <path d="M178 22 Q171 38 164 40 Q174 55 155 69 Q157 85 140 91 Q142 106 119 115 Q108 142 113 177 M101 123 Q78 142 68 123 Q42 132 39 111 Q15 116 17 72" />
          </g>
          {[
            [160, 48],
            [145, 73],
            [125, 93],
            [99, 112],
            [74, 119],
            [47, 112],
            [27, 96],
          ].map(([x, y], i) => (
            <g
              key={i}
              transform={`translate(${x} ${y}) rotate(${i * 15 - 55})`}
            >
              <ellipse rx={9} ry={10} fill={ink} />
              <path d="M-7 0 Q0 12 7 0 Q3 16 -7 0" fill={ivory} />
              <circle r={i === 3 ? 5 : 3.5} fill={i % 2 ? mid : ivory} />
            </g>
          ))}
          <g transform="translate(50 85) rotate(-28)">
            <ellipse rx="16" ry="21" stroke={ivory} />
            <ellipse
              rx="12"
              ry="17"
              fill={shade}
              stroke={mid}
              strokeWidth="2"
            />
            <ellipse rx="9" ry="11" fill={ink} />
            <circle cx="3" cy="-4" r="3.7" fill={ivory} />
            <path
              d="M-8 4 Q0 11 8 0 Q4 19 -8 4"
              fill={blue ? "#ff9942" : "#77b5aa"}
            />
          </g>
          <path d={fore} stroke={ink} strokeWidth="2" />
          <g fill={ref("wash")}>
            {panes.map((d, i) => (
              <path key={i} d={d} />
            ))}
          </g>
          <g fill="none" strokeLinecap="round">
            {series(44).map((i) => (
              <path
                key={i}
                d={`M10 ${-7 + i * 0.27} Q${93 - i * 0.52} ${-90 + i * 2.6} ${217 - i * 1.68} ${-157 + i * 4}`}
                stroke={i % 3 === 0 ? ink : ivory}
                strokeWidth={i % 4 === 0 ? 1.05 : 0.55}
                opacity={0.42 + (i % 5) * 0.08}
              />
            ))}
            <path
              d="M9 -13 Q89 -140 225 -172 M14 -22 Q127 -161 250 -176 M14 3 Q115 32 150 18"
              stroke={ivory}
              strokeWidth="1"
            />
            <path
              d="M116 -65 Q110 -56 119 -14 M10 -10 Q62 -74 120 -98"
              stroke={ink}
              strokeWidth="2.4"
            />
          </g>
          <path d={fore} fill={ref("grain")} />
          {dots.map(([x, y, r], i) => (
            <ellipse
              key={i}
              cx={x}
              cy={y}
              rx={r * 0.75}
              ry={r * 1.35}
              transform={`rotate(44 ${x} ${y})`}
              fill={ivory}
            />
          ))}
          <path
            d="M220 -146 Q232 -156 230 -160 Q208 -155 198 -129Z M213 -116 Q202 -120 194 -112 Q207 -107 213 -116Z M212 -97 Q233 -118 232 -105 Q230 -99 212 -97"
            fill={light}
          />
          {series(8).map((i) => (
            <g
              key={i}
              transform={`translate(${254 - i * 11 - Math.max(0, i - 5) * 4} ${-158 + i * 23}) rotate(28)`}
            >
              <path d="M-4 -8 Q-8 0 -3 6 Q-12 0 -4 -8" fill={mid} />
              <ellipse rx="1.6" ry="3.9" fill={ivory} />
              <ellipse ry="1.4" rx="1" cy="8" fill={ivory} />
            </g>
          ))}
          <path d="M6 1 Q87 33 153 20 Q122 39 9 14Z" />
          {series(12).map((i) => (
            <path
              key={i}
              d={`M7 ${i - 10} Q35 ${i * 3 - 25} ${90 - i * 4} ${i * 7 - 44}`}
              fill="none"
              stroke={ink}
              strokeWidth={2.7 - i * 0.11}
            />
          ))}
        </g>
      </defs>
      <g className="wings">
        <use href={"#" + id + "wing"} />
        <use href={"#" + id + "wing"} transform="scale(-1 1)" />
      </g>
      <g fill={ink} stroke={ink}>
        {[-1, 1].map((sign) => (
          <g key={sign} transform={`scale(${sign} 1)`}>
            <path d="M3 -26 Q9 -67 47 -93" fill="none" strokeWidth="1.35" />
            <path d="M38 -86 Q54 -103 52 -96 Q50 -91 38 -86" />
            <path
              d="M3 -10 L21 -35 L37 -44 M6 0 L29 22 L38 40"
              fill="none"
              strokeWidth="1.5"
            />
          </g>
        ))}
        <path d="M0 -35 C12 -35 11 -20 7 -18 Q15 0 6 16 Q10 43 0 65 Q-10 43 -6 16 Q-15 0 -7 -18 C-11 -20 -12 -35 0 -35" />
        <path
          d="M-2 -18 Q-10 0 -3 13 M2 -18 Q10 0 3 13"
          stroke={light}
          fill="none"
          strokeWidth="1.5"
        />
        {series(7).map((i) => (
          <path
            key={i}
            d={`M-5 ${i * 5 + 18} q5 4 10 0`}
            stroke={mid}
            fill="none"
          />
        ))}
      </g>
    </svg>
  );
});
