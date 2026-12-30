// A two-colour desk engraving. Hatching follows the page curve and lamp shade.
const rows = (count: number) => Array.from({ length: count }, (_, i) => i);
function Leaves() {
  return (
    <>
      <path
        d="M0 0Q85 -36 234 -18L266 72Q94 52 0 92Z"
        fill="#80350d"
        stroke="#562f00"
        strokeWidth="4"
      />
      <path
        d="M0 0Q70 -44 225 -32L256 61Q100 46 0 83Z"
        fill="#ffcc88"
        stroke="#562f00"
        strokeWidth="2"
      />
      {rows(6).map((i) => (
        <path
          key={i}
          d={`M1 ${60 + i * 4} Q95 ${21 + i * 4} ${245 + i * 2} ${36 + i * 5}`}
          stroke="#944316"
          fill="none"
        />
      ))}
      <path
        d="M0 -1Q63 -55 214 -54L247 38Q91 35 0 62Z"
        fill="#fffbea"
        stroke="#562f00"
        strokeWidth="2"
      />
      <path d="M0 -1Q63 -55 214 -54L247 38Q91 35 0 62Z" fill="url(#spine)" />
      {rows(14).map((i) => (
        <path
          key={i}
          d={`M${24 + i * 0.8} ${-5 + i * 4.3} Q94 ${-39 + i * 5} ${(i % 5 === 4 ? 127 : 191) + i * 1.6} ${-38 + i * 5.1}`}
          stroke={i === 0 ? "#aa4116" : "#794317"}
          strokeWidth={i === 0 ? 3 : 1}
          fill="none"
        />
      ))}
    </>
  );
}
export function DeskPrint() {
  return (
    <svg className="deskPrint" viewBox="0 0 720 587" aria-hidden="true">
      <defs>
        <pattern
          id="lines"
          patternUnits="userSpaceOnUse"
          width="4"
          height="4"
          patternTransform="rotate(26)"
        >
          <path d="M0 0V4" stroke="#572c06" strokeWidth="1.3" />
        </pattern>
        <pattern id="light" patternUnits="userSpaceOnUse" width="4" height="5">
          <path d="M0 0H4" stroke="#fff4d3" strokeWidth="2" />
        </pattern>
        <linearGradient id="spine">
          <stop stopColor="#663200" stopOpacity=".36" />
          <stop offset=".28" stopColor="#f6b369" stopOpacity=".03" />
          <stop offset="1" stopColor="#ffedaa" stopOpacity=".22" />
        </linearGradient>
        <linearGradient id="beam" x2="0" y2="1">
          <stop stopColor="#ffaf45" stopOpacity=".9" />
          <stop offset="1" stopColor="#ffcd70" stopOpacity=".05" />
        </linearGradient>
      </defs>
      <g className="deskSun">
        <circle cx="355" cy="273" r="224" fill="#ff9a46" />
        <circle cx="355" cy="273" r="224" fill="url(#light)" />
      </g>
      <g stroke="#84410e" fill="none">
        {rows(27).map((i) => (
          <path
            key={i}
            d={`M${34 + 30 * Math.sin(2 * i)} ${430 + i * 4}h${626 + 35 * Math.cos(i)}`}
            opacity={0.2 + 0.15 * Math.sin(i)}
          />
        ))}
        <ellipse
          cx="361"
          cy="494"
          rx="316"
          ry="26"
          fill="url(#lines)"
          stroke="none"
        />
      </g>
      <g stroke="#532f0a" strokeWidth="3" fill="#234d46" strokeLinejoin="round">
        <path
          d="M587 416V382L504 248L622 169L444 74L452 60L654 162L542 254L607 380V416Z"
          fill="#ffce91"
        />
        <path d="M580 410L501 242L608 164L423 76L431 53L658 160L532 251L610 410Z" />
        <path
          d="M594 410L517 247L633 163L435 66"
          stroke="#ffecb9"
          strokeWidth="1.3"
          fill="none"
        />
        <path
          d="M554 206L584 228M569 195L600 215M586 181L617 204"
          strokeWidth="5"
        />
        <path d="M503 451V437Q514 408 590 407T677 437V451Q597 474 503 451Z" />
        <ellipse cx="590" cy="436" rx="87" ry="19" fill="url(#lines)" />
        <path d="M565 428V386Q587 372 614 386V428Q584 440 565 428Z" />
        {[
          [633, 161],
          [517, 247],
          [589, 393],
          [430, 70],
        ].map(([x, y]) => (
          <g key={x}>
            <circle cx={x} cy={y} r="19" />
            <circle cx={x} cy={y} r="11" fill="#ffce91" />
            <path d={`M${x - 5} ${y + 4}l10 -8`} />
          </g>
        ))}
      </g>
      <path
        d="M276 132L442 208L454 452L40 452Z"
        fill="url(#beam)"
        className="lampLight"
      />
      <g
        transform="translate(376 145) rotate(24)"
        stroke="#492805"
        strokeWidth="3"
      >
        <rect x="-28" y="-97" width="56" height="49" rx="9" fill="#17443e" />
        <path d="M-113 31L-51 -55Q0 -73 51 -55L113 31Z" fill="#1b5148" />
        {rows(46).map((i) => (
          <path
            key={i}
            d={`M${-50 + i * 2.24} ${-54 - 9 * Math.sin((i / 45) * Math.PI)} Q${-63 + i * 3.3} -27 ${-110 + i * 4.9} 31`}
            stroke={i < 16 ? "#ffdc92" : "#0f2c29"}
            strokeWidth={i > 10 && i < 18 ? 1.6 : 0.9}
            fill="none"
          />
        ))}
        <ellipse cy="32" rx="114" ry="28" fill="#f19a45" />
        <ellipse cy="33" rx="100" ry="19" fill="#ffdb8b" />
        <path
          d="M-35 22Q-36 72 0 72Q36 72 35 22Q0 13 -35 22Z"
          fill="#fffbea"
          className="bulb"
          strokeWidth="1.5"
        />
        <path d="M-100 39Q-75 11 10 17" fill="none" strokeWidth="1.3" />
      </g>
      <g stroke="#542e09" strokeWidth="2.5">
        {[0, 1, 2].map((i) => (
          <g transform={`translate(${35 + i * 9} ${414 - i * 28})`} key={i}>
            <path d="M218 0H12Q-6 12 10 27H218Z" fill="#fff6dc" />
            <path
              d="M218 0H10Q-6 12 10 27H218"
              fill="none"
              stroke={i === 1 ? "#a63e13" : "#254a3f"}
              strokeWidth="6"
            />
            {rows(5).map((j) => (
              <path key={j} d={`M12 ${6 + j * 4}H211`} strokeWidth=".7" />
            ))}
          </g>
        ))}
        <path d="M92 282C32 264 44 335 96 330" fill="none" strokeWidth="14" />
        <path
          d="M92 282C32 264 44 335 96 330"
          fill="none"
          stroke="#ffdfac"
          strokeWidth="8"
        />
        <path d="M81 269L94 345Q140 368 189 345L200 269Z" fill="#b34413" />
        <path
          d="M82 270L95 344Q110 353 140 355L139 272Z"
          fill="url(#lines)"
          stroke="none"
        />
        <ellipse cx="140" cy="269" rx="60" ry="11" fill="#fff2c7" />
        <ellipse cx="140" cy="272" rx="49" ry="6" fill="#50270a" />
        <path
          d="M166 295L171 310L184 316L170 319L163 334L160 321L147 315L161 310Z"
          fill="#ffdd99"
          stroke="none"
        />
      </g>
      <g className="deskSteam" fill="none" stroke="#964617" strokeWidth="1.5">
        {rows(4).map((i) => (
          <path
            key={i}
            d={`M${129 + i * 6} 250c25 -40 -67 -38 2 -92q28 -18 8 -45`}
          />
        ))}
      </g>
      <g transform="translate(351 449) rotate(-4)">
        <g transform="scale(-1 1)">
          <Leaves />
        </g>
        <Leaves />
        <path
          d="M-62 44Q-110 68 -118 111L-98 101L-81 116Q-77 71 -38 40Z"
          fill="#a3340c"
          stroke="#6b3007"
          strokeWidth="1.5"
        />
        <path
          d="M181 -6Q228 13 240 65T320 85"
          stroke="#9c390d"
          fill="none"
          strokeWidth="2"
        />
      </g>
    </svg>
  );
}
