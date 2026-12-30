import { memo, useLayoutEffect, useRef, useState } from "react";
import { Specimen } from "./specimen";

const series = (length: number) => Array.from({ length }, (_, n) => n);
const ticks = series(120);
export const Frontispiece = memo(function Frontispiece() {
  return (
    <div className="frontispiece" aria-hidden="true">
      <svg className="compass" viewBox="0 0 600 500" fill="none">
        <defs>
          <pattern
            id="sunLines"
            width="4"
            height="4"
            patternUnits="userSpaceOnUse"
          >
            <rect width="4" height="3" fill="#ffad5b" />
          </pattern>
        </defs>
        <circle cx="367" cy="211" r="148" fill="url(#sunLines)" />
        <g
          stroke="currentColor"
          strokeWidth=".75"
          transform="translate(300 250)"
        >
          <circle r="207" strokeOpacity=".5" />
          <circle r="230" strokeDasharray="1 6" strokeWidth="1.25" />
          {ticks.map((i) => (
            <path
              key={i}
              d={`M0 -211v-${i % 10 === 0 ? 16 : i % 5 === 0 ? 9 : 4}`}
              transform={"rotate(" + i * 3 + ")"}
            />
          ))}
        </g>
        <g stroke="currentColor" strokeWidth=".75">
          {series(15).map((i) => (
            <path
              key={i}
              d={`M-120 453 C-8 ${340 + i * 12} 124 ${508 - i * 8} 270 289 S564 ${86 + i * 15} 842 ${6 - i * 8}`}
              opacity={i % 3 === 0 ? 0.6 : 0.32}
            />
          ))}
        </g>
      </svg>
      <div className="liftWing">
        <Specimen />
      </div>
    </div>
  );
});

function Controls({
  options,
  index,
  select,
  label,
}: {
  options: string[];
  index: number;
  select: (n: number) => void;
  label: string;
}) {
  return (
    <div className="plateControls" role="group" aria-label={label}>
      {options.map((s, n) => (
        <button
          type="button"
          key={n}
          aria-pressed={n === index}
          onClick={() => select(n)}
        >
          {s}
        </button>
      ))}
    </div>
  );
}

const points = [
  [77, 208],
  [165, 84],
  [312, 137],
  [481, 76],
  [536, 236],
  [380, 317],
  [206, 273],
  [343, 219],
];
// The nearest-neighbour tour and a single 2-opt reversal of stops 1,3,4,5.
const routes = [
  [0, 6, 7, 2, 1, 3, 4, 5],
  [0, 6, 7, 2, 5, 4, 3, 1],
];
const path = (order: number[]) =>
  order.map((i, n) => (n ? "L" : "M") + points[i].join(" ")).join("");
// The same flower can be at a different percentage of the shorter tour.
const tours = routes.map((order) => {
  let length = 0;
  const legs = order.map((from, i) => {
    const to = order[(i + 1) % order.length];
    const start = length;
    length += Math.hypot(
      points[from][0] - points[to][0],
      points[from][1] - points[to][1],
    );
    return { from, to, start, end: length };
  });
  return { legs, length };
});

const shorter = 1 - tours[1].length / tours[0].length;
function useFlight(mode: number) {
  const runner = useRef<SVGGElement>(null);
  const previous = useRef(mode);
  useLayoutEffect(() => {
    const el = runner.current;
    const old = previous.current;
    previous.current = mode;
    if (!el || old === mode) return;
    el.getAnimations()
      .filter((a) => a.id === "reroute")
      .forEach((a) => a.cancel());
    const flight = el
      .getAnimations()
      .find((a) => a instanceof CSSAnimation && a.animationName === "tour");
    const timing = flight?.effect?.getComputedTiming();
    if (!flight || !timing || timing.progress == null) return;
    const distance = timing.progress * tours[old].length;
    const leg = tours[old].legs.find((l) => distance <= l.end);
    if (!leg) return;
    const next = tours[mode].legs.find(
      (l) =>
        (l.from === leg.from && l.to === leg.to) ||
        (l.from === leg.to && l.to === leg.from),
    );
    if (next) {
      const offset = distance - leg.start;
      const start =
        next.from === leg.from ? next.start + offset : next.end - offset;
      flight.currentTime =
        (Number(timing.duration) * start) / tours[mode].length;
    } else if (flight.playState === "running") {
      // The current edge disappeared. Carry the butterfly onto the new path.
      el.animate(
        [old, mode].map((index) => ({
          offsetPath: 'path("' + path(routes[index]) + 'Z")',
        })),
        { id: "reroute", duration: 440, easing: "ease-out" },
      );
    }
  }, [mode]);
  return runner;
}
const Daisy = memo(function Daisy() {
  return (
    <g stroke="#643614">
      {series(13).map((i) => (
        <g
          key={i}
          transform={`rotate(${(i * 360) / 13}) scale(1 ${0.95 + 0.08 * Math.cos(i * 13)})`}
        >
          <path
            d="M0 0 Q-10 -20 -3 -30 Q-2 -33 0 -30 Q4 -35 5 -25 Q6 -13 0 0"
            fill="#fffae8"
            strokeWidth=".9"
          />
          <path
            d="M0 -6 Q-2 -19 -2 -24 M1 -11 L2 -25"
            fill="none"
            strokeWidth=".55"
          />
        </g>
      ))}
      <circle r="10" fill="#e68230" strokeWidth="1.4" />
      {series(23).map((i) => (
        <circle
          key={i}
          cx={Math.sqrt(i) * 1.7 * Math.cos(i * 2.4)}
          cy={Math.sqrt(i) * 1.7 * Math.sin(i * 2.4)}
          r=".7"
          fill="#652802"
          strokeWidth=".3"
        />
      ))}
    </g>
  );
});
export function RoutePlate({ vi }: { vi: boolean }) {
  const [mode, set] = useState(0);
  const [comparing, compare] = useState(false);
  const runner = useFlight(mode);
  const d = path(routes[mode]) + "Z";
  const saving = new Intl.NumberFormat(vi ? "vi-VN" : "en", {
    style: "percent",
    maximumFractionDigits: 1,
  }).format(shorter);
  return (
    <figure className="plate routePlate">
      <div className="flightMap">
        <svg aria-hidden="true" viewBox="0 0 610 390">
          <defs>
            <radialGradient id="fade">
              <stop offset=".45" stopColor="white" />
              <stop offset="1" stopColor="black" />
            </radialGradient>
            <mask id="chartEdge">
              <ellipse cx="305" cy="195" rx="305" ry="195" fill="url(#fade)" />
            </mask>
          </defs>
          <g mask="url(#chartEdge)" fill="none" stroke="#98521e" opacity=".4">
            {series(50).map((i) => (
              <path
                key={i}
                d={`M-15 ${i * 9 - 50} Q115 ${i * 9 + 70} 209 ${i * 7 - 56} S348 ${i * 9 + 68} 443 ${i * 10 - 32} S628 ${i * 8 - 17} 650 ${i * 12 - 38}`}
                strokeWidth={i % 5 === 0 ? 1.45 : 0.7}
              />
            ))}
          </g>
          <g fill="none" strokeLinejoin="round" strokeLinecap="round">
            {mode === 1 && (
              <path
                d={path([0, 5]) + " " + path([1, 2])}
                stroke="#723c20"
                strokeWidth="1.8"
                strokeDasharray="4 6"
              />
            )}
            <path d={d} stroke="#fffbdf" strokeWidth="6" />
            {comparing && (
              <path
                d={
                  path([6, 7, 2]) +
                  " " +
                  path([0, 6]) +
                  " " +
                  path([1, 3, 4, 5])
                }
                stroke="#874f2e"
                strokeWidth="2.5"
              />
            )}
            <path
              className={comparing ? "edgeSwap" : "routeDraw"}
              key={mode}
              d={
                comparing
                  ? mode
                    ? path([0, 1]) + " " + path([2, 5])
                    : path([0, 5]) + " " + path([2, 1])
                  : d
              }
              stroke="#9c390d"
              strokeWidth={comparing ? 4.5 : 3.1}
              pathLength="1"
            />
          </g>
          {points.map(([x, y], i) => (
            <g
              key={i}
              transform={`translate(${x} ${y}) rotate(${21 * i}) scale(${i === 0 ? 1.19 : 0.76 + 0.18 * Math.sin(i * 3.8)})`}
            >
              <g className="blossom" style={{ transformOrigin: "0 0" }}>
                <Daisy />
              </g>
            </g>
          ))}
          <g
            className="routeRunner"
            ref={runner}
            style={{ offsetPath: 'path("' + d + '")', offsetAnchor: "0px 0px" }}
          >
            <g
              className="tinyWings"
              stroke="#3c2109"
              strokeWidth="1.6"
              fill="#ef7830"
            >
              {[-1, 1].map((sign) => (
                <g key={sign} transform={"scale(1 " + sign + ")"}>
                  <path d="M0 0 Q7 0 17 23 Q4 25 -2 12 Q-7 19 -14 15 Q-18 7 0 0Z" />
                  <path
                    d="M0 0 L10 20 L13 21ZM0 0 Q0 9 -11 12 M1 1 L4 22M7 0L15 4"
                    fill="none"
                    strokeWidth="1.2"
                  />
                  <circle cx="-10" cy="11" r="2" fill="#fff2cc" />
                  <circle cx="12" cy="19" r="2" fill="#fff2cc" />
                </g>
              ))}
              <ellipse rx="10" ry="1.6" fill="#3c2109" />
            </g>
          </g>
          <circle
            cx="77"
            cy="208"
            r="46"
            fill="none"
            stroke="#a44117"
            strokeDasharray="3 3"
          />
        </svg>
        <span className="flightStart">{vi ? "Đầu / cuối" : "Start / end"}</span>
      </div>
      <Controls
        options={
          vi
            ? ["Chọn điểm gần nhất", "Đổi hai cạnh"]
            : ["Nearest first", "Swap two edges"]
        }
        index={mode}
        select={(next) => {
          if (next !== mode) {
            compare(true);
            set(next);
          }
        }}
        label={vi ? "So sánh đường đi" : "Compare routes"}
      />
      <figcaption aria-live="polite">
        {vi
          ? [
              "Luôn ghé hoa gần nhất chưa thăm. Để ý chặng dài cuối cùng về điểm xuất phát.",
              `Trong hình này, đổi hai cạnh bằng 2-opt giúp đường bay ngắn hơn ${saving}. Nét đứt là hai cạnh cũ.`,
            ][mode]
          : [
              "Visit the closest unvisited flower each time. Notice the long flight back to the start.",
              `In this illustration, one 2-opt swap shortens the route by ${saving}. Dashes mark the old edges.`,
            ][mode]}
      </figcaption>
    </figure>
  );
}

export function InkPlate({ vi }: { vi: boolean }) {
  const [split, setSplit] = useState(52);
  const digit =
    "M13 16 Q22 4 35 9 C48 15 37 30 25 33 C47 27 49 48 34 58 Q20 66 9 53";
  return (
    <figure className="plate inkPlate">
      <div className="inkTest">
        <Specimen blue />
        <div
          className="colourSlice"
          style={{ clipPath: "inset(0 " + (100 - split) + "% 0 0)" }}
        >
          <Specimen />
        </div>
        <div
          className="glassEdge"
          style={{ left: split + "%" }}
          aria-hidden="true"
        >
          <span>↔</span>
        </div>
        <input
          type="range"
          min={0}
          max={100}
          value={split}
          onChange={(e) => setSplit(e.target.valueAsNumber)}
          aria-label={
            vi
              ? "Đổi màu cánh bướm và chữ số"
              : "Change the colour of the wings and digit"
          }
          aria-describedby="inkHint"
          aria-valuetext={
            vi
              ? split + "% cam, " + (100 - split) + "% xanh"
              : split + "% orange, " + (100 - split) + "% teal"
          }
        />
      </div>
      <figcaption className="inkExample">
        <svg
          viewBox="0 0 54 70"
          aria-hidden="true"
          fill="none"
          strokeWidth="7"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <defs>
            <clipPath id="digitInk">
              <rect x="0" y="0" width={split * 0.54} height="70" />
            </clipPath>
          </defs>
          <path d={digit} stroke="#176564" />
          <path d={digit} stroke="#ad450d" clipPath="url(#digitInk)" />
        </svg>
        <div id="inkHint">
          <strong>
            {vi
              ? "Đổi màu mực, giữ nguyên nét."
              : "Change the ink, keep the shape."}
          </strong>
          {vi
            ? "Kéo vạch chia. Bạn vẫn đọc được số 3. Liệu mô hình có nhận ra nó khi màu mực đổi?"
            : "Slide the divider. You still see a 3. Would a model recognise it in a different colour?"}
        </div>
      </figcaption>
    </figure>
  );
}

const Herb = memo(function Herb() {
  return (
    <g strokeLinecap="round">
      <path
        d="M306 351 Q266 250 323 160 Q351 122 324 61 M294 243 Q297 193 241 141 M291 282 Q321 223 385 209 M324 159 Q312 125 284 90"
        stroke="#38220c"
        fill="none"
        strokeWidth="3"
      />
      {[
        [292, 285, -59, 1.07],
        [292, 261, 67, 1.3],
        [298, 221, 49, 1.14],
        [284, 191, -65, 0.95],
        [313, 174, -18, 0.97],
        [332, 141, 45, 1.02],
        [332, 110, -37, 0.74],
        [304, 119, -61, 0.6],
        [359, 222, 33, 0.73],
        [264, 167, 8, 0.65],
        [287, 306, -83, 0.8],
      ].map(([x, y, deg, s], i) => (
        <g
          key={i}
          transform={`translate(${x} ${y}) rotate(${deg}) scale(${s})`}
        >
          <path
            d="M0 0 C-33 -25 -10 -59 -16 -82 Q31 -48 0 0"
            fill={i % 2 ? "#35554a" : "#607762"}
            stroke="#3a280d"
          />
          <path d="M0 0 Q2 -41 -15 -80" stroke="#ffe6af" fill="none" />
          {series(13).map((n) => (
            <path
              key={n}
              stroke="#fff3bb"
              fill="none"
              strokeWidth=".52"
              transform={`translate(${-0.075 * n * n} ${-6 - n * 5})`}
              d={`M0 0 l${-8 - 5 * Math.sin(n * 0.3)} -11 M0 0 l${6 + 5 * Math.sin(n * 0.28)} -11`}
            />
          ))}
        </g>
      ))}
      {[
        [324, 65, 0.84],
        [239, 139, 0.82],
        [388, 207, 0.62],
        [283, 90, 0.49],
      ].map(([x, y, s], i) => (
        <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
          <Daisy />
        </g>
      ))}
    </g>
  );
});
export function SourcePlate({ vi }: { vi: boolean }) {
  const [layer, set] = useState(2);
  return (
    <figure className="plate sourcePlate">
      <svg viewBox="0 0 600 392" aria-hidden="true">
        <g
          className="voice textEvidence"
          opacity={layer === 1 ? 0.24 : 1}
          transform="rotate(-6 174 190)"
        >
          <rect
            x="68"
            y="81"
            width="204"
            height="246"
            fill="#ce8841"
            stroke="#ffc588"
          />
          <rect
            x="60"
            y="74"
            width="204"
            height="246"
            fill="#ffedca"
            stroke="#49240a"
          />
          <path d="M83 103h64 M83 109h89" stroke="#4b2603" strokeWidth="3" />
          {series(18).map((n) => (
            <path
              key={n}
              d={`M83 ${130 + n * 9} h${(n % 6 === 5 ? 66 : 133) + Math.sin(n) * 13}`}
              stroke="#764717"
              strokeWidth="1.3"
            />
          ))}
          <rect
            className="underlined"
            x="80"
            y="168"
            width="136"
            height="21"
            fill="#ed7727"
            opacity=".52"
          />
        </g>
        <g
          className="voice graphEvidence"
          opacity={layer === 0 ? 0.24 : 1}
          stroke="#ffc17d"
          strokeWidth="1.55"
        >
          <path
            d="M355 122L429 60L519 126L534 233L472 306L388 255L355 122L534 233L429 60L388 255L519 126L472 306"
            fill="none"
          />
          {[
            [355, 122],
            [429, 60],
            [519, 126],
            [534, 233],
            [472, 306],
            [388, 255],
          ].map(([x, y], i) => (
            <g key={i}>
              <circle fill="#4b2806" cx={x} cy={y} r={i % 2 ? 13 : 9} />
              <circle cx={x} cy={y} r={i % 2 ? 6 : 4} fill="#ff9d43" />
            </g>
          ))}
        </g>
        <g transform="rotate(6 302 188)">
          <rect
            x="186"
            y="40"
            width="224"
            height="313"
            fill="#3f240e"
            stroke="#edac66"
          />
          <rect
            x="193"
            y="33"
            width="224"
            height="313"
            fill="#ffda9f"
            stroke="#402408"
          />
          <rect
            x="201"
            y="41"
            width="208"
            height="297"
            stroke="#925328"
            fill="none"
            strokeWidth=".9"
          />
          <Herb />
          <path d="M266 317h70v16h-70Z" fill="#fff4cc" opacity=".76" />
        </g>
        <g stroke="#9c390d" fill="none" strokeWidth="2" strokeDasharray="3 4">
          {layer !== 1 && <path d="M120 183 Q226 197 261 128" />}
          {layer !== 0 && <path d="M341 258 Q376 295 416 244" />}
        </g>
        {layer !== 1 && (
          <circle
            className="signal"
            cx="260"
            cy="128"
            r="8"
            fill="#a3360a"
            stroke="#fff4cc"
            strokeWidth="2"
          />
        )}
        {layer !== 0 && (
          <circle
            className="signal"
            cx="341"
            cy="258"
            r="8"
            fill="#a3360a"
            stroke="#fff4cc"
            strokeWidth="2"
          />
        )}
        <g fontFamily="Flight" fontSize="32" textAnchor="middle">
          {layer !== 1 && (
            <g transform="translate(113 180)">
              <circle r="24" fill="#9c390d" stroke="#ffedca" strokeWidth="2" />
              <text y="10" fill="#fffdf1">
                A
              </text>
            </g>
          )}
          {layer !== 0 && (
            <g transform="translate(531 230)">
              <circle r="24" fill="#ffce99" stroke="#432509" strokeWidth="2" />
              <text y="10" fill="#432509">
                B
              </text>
            </g>
          )}
          {layer === 2 && (
            <g transform="translate(302 324) rotate(6)">
              <path
                d="M-61 0H61"
                stroke="#852d09"
                strokeWidth="2"
                strokeDasharray="5 5"
              />
              <circle r="22" fill="#fff2cc" stroke="#852d09" strokeWidth="2" />
              <text y="11" fill="#852d09">
                ?
              </text>
            </g>
          )}
        </g>
      </svg>
      <Controls
        index={layer}
        select={set}
        label={vi ? "Góc nhìn" : "Evidence view"}
        options={
          vi
            ? ["Đoạn văn", "Đồ thị", "Đối chiếu"]
            : ["Passage", "Graph", "Compare"]
        }
      />
      <figcaption aria-live="polite">
        {vi
          ? [
              "Trong ví dụ này, một chuyên gia tìm thấy đoạn văn mô tả cây có tên A.",
              "Chuyên gia khác tìm thấy tên B trong đồ thị tri thức. B có thể là tên gọi khác của A.",
              "A và B có cùng chỉ một loài? Chưa đủ căn cứ để gộp hai nguồn. Cần kiểm tra thêm đặc điểm của cây.",
            ][layer]
          : [
              "In this example, one specialist finds a passage describing a plant called A.",
              "Another finds a possible alternative name, B, in the knowledge graph.",
              "Do A and B refer to the same species? We need to check the plant’s features before combining the sources.",
            ][layer]}
      </figcaption>
    </figure>
  );
}
