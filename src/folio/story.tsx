import { Engineering } from "./engineering";
import { CashFlow } from "./cashflow";
import { useRef, useState } from "react";
import type { Product } from "./catalog";

export function caseHref(id: string, vi: boolean) {
  return "/products/?case=" + id + (vi ? "&lang=vi" : "");
}
export function DemoPlayer({
  vi,
  productName,
  url,
}: {
  vi: boolean;
  productName: string;
  url: string;
}) {
  const player = useRef<HTMLDialogElement>(null);
  const [playing, play] = useState(false);
  const name = vi ? "Video giới thiệu " + productName : productName + " demo";
  const source = new URL(url);
  const drive = source.hostname === "drive.google.com";
  const provider = drive ? "Google Drive" : "YouTube";
  const embedUrl = drive
    ? source.origin + source.pathname.replace(/\/view$/, "/preview")
    : "https://www.youtube-nocookie.com/embed/" +
      source.pathname.slice(1) +
      "?autoplay=1&playsinline=1&rel=0";
  return (
    <>
      <button
        className="openDemo"
        type="button"
        aria-haspopup="dialog"
        onClick={() => {
          player.current?.showModal();
          play(true);
        }}
      >
        <span aria-hidden="true">▶</span> {vi ? "Xem video demo" : "Watch demo"}
      </button>
      <dialog
        ref={player}
        className="demoPlayer"
        aria-label={name}
        onClose={() => play(false)}
        onClick={(e) => {
          if (e.target === e.currentTarget) player.current?.close();
        }}
      >
        <div>
          <div className="filmHead">
            <strong>{name}</strong>
            <button type="button" onClick={() => player.current?.close()}>
              {vi ? "Đóng" : "Close"} ×
            </button>
          </div>
          {playing && (
            <iframe
              title={name}
              src={embedUrl}
              referrerPolicy="strict-origin-when-cross-origin"
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
            />
          )}
          <a target="_blank" rel="noreferrer" href={url}>
            {vi ? "Mở trên" : "Open on"} {provider} ↗
          </a>
        </div>
      </dialog>
    </>
  );
}

export function Placement({ vi }: { vi: boolean }) {
  const [open, set] = useState(false);
  return (
    <div className="eventLine">
      <button
        className="placement"
        type="button"
        aria-describedby="round"
        aria-expanded={open}
        onMouseEnter={() => {
          if (matchMedia("(hover: hover)").matches) set(true);
        }}
        onMouseLeave={() => set(false)}
        onFocus={(e) => {
          if (e.currentTarget.matches(":focus-visible")) set(true);
        }}
        onBlur={() => set(false)}
        onKeyDown={(e) => {
          if (e.key === "Escape") set(false);
        }}
        onClick={() => set(true)}
      >
        Top 12 <span>{vi ? "TP.HCM" : "HCMC"}</span>
      </button>
      <span id="round">
        NASA Space Apps Challenge · 2026
        <br />
        <span className="localRound" data-open={open}>
          {vi ? "Vòng địa phương tại TP.HCM" : "Ho Chi Minh City local round"}
        </span>
      </span>
    </div>
  );
}

type Pair = [string, string];
type Story = {
  reason: [Pair, Pair];
  challenge: Pair;
  approach: Pair;
  tradeoff: Pair;
  contribution: Pair;
  views?: [string, Pair, Pair][];
};
const stories: Record<string, Story> = {
  optipack: {
    reason: [
      ["One centimetre", "too short"],
      ["Chỉ thiếu", "một centimet"],
    ],
    challenge: [
      "A box can have room to spare and still be too short for a bottle. The person at the packing table needs to know which way each item can turn before sealing the order.",
      "Thùng vẫn còn nhiều chỗ trống mà chai lại cao quá mép. Trước khi dán thùng, người đóng gói cần biết món nào được xoay ngang và món nào phải đặt đứng.",
    ],
    approach: [
      "Seven items, from photo to box",
      "Từ hai tấm ảnh đến một thùng hàng",
    ],
    tradeoff: [
      "A photo can give a rough measurement. The person holding the item knows whether it is fragile. We let them correct the dimensions and mark an item as upright before looking for a layout.",
      "Ảnh giúp ước lượng kích thước. Người đang cầm món hàng biết nó có dễ vỡ hay không. Vì thế, họ có thể sửa số đo và đánh dấu món cần đặt đứng trước khi tìm cách xếp.",
    ],
    contribution: [
      "One detail was easy to miss in a 3D preview. Even when two objects fit side by side, a third needs enough surface beneath it. The geometry check tests that separately.",
      "Điều mình quan tâm là chỗ tựa cho lớp hàng thứ hai. Hai món có thể nằm vừa cạnh nhau, nhưng món bên trên vẫn cần đủ diện tích đỡ. Bộ kiểm tra tính riêng phần diện tích tiếp xúc đó.",
    ],
    views: [
      [
        "optipack-01.png",
        ["Capture", "Chụp ảnh"],
        [
          "Photograph all seven items from above (90°) and at an angle (45°). Keep the four markers in both shots to give OptiPack a scale.",
          "Chụp cả bảy món từ trên xuống (90°) và từ góc nghiêng (45°). Giữ đủ bốn mốc trong cả hai ảnh để OptiPack xác định tỉ lệ.",
        ],
      ],
      [
        "optipack-02.png",
        ["Verify items", "Kiểm tra"],
        [
          "Check the measurements, material and handling rules for each item. Here the book measures 251 × 158 × 23 mm and the 5 mm buffer is on.",
          "Kiểm tra kích thước, chất liệu và cách đặt từng món. Trong ảnh, cuốn sách có số đo 251 × 158 × 23 mm và tùy chọn chừa thêm 5 mm đang bật.",
        ],
      ],
      [
        "optipack-03.png",
        ["Choose a box", "Chọn thùng"],
        [
          "Compare six standard boxes against the largest item, the book. You can also enter the dimensions of a box you already have.",
          "Lấy cuốn sách lớn nhất làm mốc để so sánh sáu cỡ thùng tiêu chuẩn. Bạn cũng có thể nhập kích thước thùng mình đang có.",
        ],
      ],
      [
        "optipack-04.png",
        ["3D packing", "Xếp 3D"],
        [
          "BOX-M fits five of the seven items. The recommended BOX-L fits all seven at an estimated $15.32. The 3D view shows where each item goes.",
          "BOX-M chỉ chứa được 5 trong 7 món. OptiPack đề xuất BOX-L để xếp đủ cả 7 với chi phí ước tính 15,32 USD. Mô hình 3D cho thấy vị trí từng món.",
        ],
      ],
    ],
  },
  imove: {
    reason: [
      ["A rain forecast", "at midday"],
      ["Khi dự báo mưa", "đến giữa ngày"],
    ],
    challenge: [
      "A visitor has already picked the morning sights and booked dinner. Moving one outdoor stop indoors changes two journeys. Starting over would also discard the choices that still work.",
      "Khách đã chọn điểm tham quan buổi sáng và đặt bàn cho bữa tối. Đổi một điểm ngoài trời sang trong nhà kéo theo hai chặng di chuyển. Nếu lập lại từ đầu, họ phải chọn lại cả những điểm vẫn phù hợp.",
    ],
    approach: [
      "Keep the day, change one stop",
      "Đổi một điểm, giữ phần còn lại",
    ],
    tradeoff: [
      "The fastest trip can involve a long walk. IMOVE lets people set their travel preferences first. When rain affects a visit, the planner looks nearby and skips places already on the itinerary.",
      "Chặng nhanh nhất đôi khi lại cần đi bộ khá xa. IMOVE cho phép khách chọn ưu tiên trước. Khi mưa ảnh hưởng đến một điểm, ứng dụng tìm nơi thay thế gần đó và bỏ qua những nơi đã có trong lịch trình.",
    ],
    contribution: [
      "The routing work connects each replacement to the previous and next stops. That lets a traveller check both legs of the detour before changing the rest of the afternoon.",
      "Phần tính đường nối điểm thay thế với điểm ngay trước và sau nó. Nhờ vậy người dùng xem được cả chặng đến và chặng đi trước khi điều chỉnh phần còn lại của buổi chiều.",
    ],
    views: [
      [
        "imove-builder.jpg",
        ["Set the itinerary", "Đặt lịch trình"],
        [
          "The trip builder starts with the number of days, daily budget and departure time.",
          "Người dùng bắt đầu bằng số ngày, ngân sách di chuyển và giờ khởi hành.",
        ],
      ],
      [
        "imove-style.jpg",
        ["Choose a priority", "Chọn ưu tiên"],
        [
          "The travel profile changes how IMOVE weighs time, fares, walking and transfers.",
          "Mỗi lựa chọn thay đổi cách IMOVE cân nhắc thời gian, giá vé, quãng đi bộ và số lần đổi tuyến.",
        ],
      ],
    ],
  },
  piggy: {
    reason: [
      ["Two goals,", "one paycheck"],
      ["Hai mục tiêu,", "một khoản lương"],
    ],
    challenge: [
      "In the team’s test scenario, one person wants to travel to Japan next year and buy a home in five years. Both goals draw from the same monthly balance. An unexpected expense affects both.",
      "Trong kịch bản thử nghiệm của nhóm, một người muốn đi Nhật năm sau và mua nhà trong năm năm tới. Cả hai mục tiêu đều dùng chung phần dư mỗi tháng. Chỉ một khoản chi bất ngờ cũng có thể ảnh hưởng đến cả hai.",
    ],
    approach: [
      "Where does the monthly figure come from?",
      "Con số mỗi tháng đến từ đâu?",
    ],
    tradeoff: [
      "Piggy asks the user to classify pending transactions before it builds a plan. Otherwise, money that has already been spent might still appear available.",
      "Piggy yêu cầu người dùng phân loại các giao dịch còn treo trước khi lập kế hoạch. Nếu bỏ qua, một khoản đã tiêu có thể vẫn được tính vào phần dư.",
    ],
    contribution: [
      "I also worked on how the interface explains an unexpected expense. The preview shows how the plan changes before the user saves it.",
      "Mình còn chỉnh cách giao diện giải thích ảnh hưởng của một khoản chi bất ngờ. Người dùng xem trước kế hoạch thay đổi thế nào rồi mới quyết định lưu.",
    ],
  },
  griductive: {
    reason: [
      ["A hint that leaves", "the puzzle yours"],
      ["Gợi ý vừa đủ", "để bạn tự giải tiếp"],
    ],
    challenge: [
      "A player can suspect a square is safe and still have no way to prove it. A useful hint needs to point to the clue that rules out the other possibility.",
      "Người chơi có thể đoán một nhân vật vô tội nhưng chưa chứng minh được. Một gợi ý hữu ích cần chỉ ra manh mối nào loại trừ khả năng còn lại.",
    ],
    approach: ["Follow one deduction", "Thử một bước suy luận"],
    tradeoff: [
      "In the first row of the tutorial, A1 gives a fact about B1. Revealing B1 links two people. Follow those clues to see what you can prove about C1.",
      "Trong hàng đầu của bài hướng dẫn, A1 cho biết một sự thật về B1. Khi mở B1, bạn biết thêm mối liên hệ giữa hai người. Hãy lần theo manh mối để xem có thể kết luận gì về C1.",
    ],
    contribution: [
      "The loop asks for one provable move at a time and adds the new clue to the next round. If the clues allow more than one verdict for every remaining square, the loop stops.",
      "Mỗi lượt, vòng lặp tìm một kết luận chắc chắn rồi đưa manh mối vừa mở vào lượt tiếp theo. Khi mọi ô còn lại đều có nhiều khả năng, vòng lặp dừng.",
    ],
  },
};

function Walkthrough({
  id,
  vi,
  views,
}: {
  id: string;
  vi: boolean;
  views?: Story["views"];
}) {
  const [step, select] = useState(0);
  const i = +vi;
  const t = (a: string, b: string) => (vi ? b : a);
  if (views) {
    const [pic, , caption] = views[step];
    const src = "/images/products/" + pic;
    return (
      <figure className="demoShots">
        <div>
          {views.map(([key, label], n) => (
            <button
              type="button"
              key={key}
              aria-pressed={step === n}
              onClick={() => select(n)}
            >
              {id === "optipack" && <span aria-hidden="true">0{n + 1}</span>}
              {label[i]}
            </button>
          ))}
        </div>
        <a
          href={src}
          target="_blank"
          rel="noreferrer"
          aria-label={t("Open full screenshot", "Mở ảnh gốc")}
        >
          <img
            src={src}
            width="1366"
            height="820"
            loading="lazy"
            alt={caption[i]}
          />
        </a>
        <figcaption aria-live="polite">{caption[i]}</figcaption>
      </figure>
    );
  }
  if (id === "piggy") return <CashFlow vi={vi} />;
  const steps = [
    [
      "A1 · Alice",
      t("B1 is innocent", "B1 vô tội"),
      t(
        "Alice’s clue tells us Bao’s status directly.",
        "Manh mối của Alice cho biết trực tiếp Bao vô tội.",
      ),
    ],
    [
      "B1 · Bao",
      t("B1 and C1 match", "B1 và C1 cùng phe"),
      t(
        "Bao and Chi must have the same status. Could Chi be guilty?",
        "Bao và Chi có cùng trạng thái. Liệu Chi có thể có tội không?",
      ),
    ],
    [
      "C1 · Chi",
      t("C1 is innocent", "C1 vô tội"),
      t(
        "A guilty C1 would make B1 guilty too. That contradicts A1, so C1 must be innocent.",
        "Nếu C1 có tội, B1 cũng phải có tội. Điều này mâu thuẫn với A1, nên C1 vô tội.",
      ),
    ],
  ];
  return (
    <div className="proofSteps">
      <div>
        {steps.map(([label], n) => (
          <button key={n} aria-pressed={step === n} onClick={() => select(n)}>
            {label}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        <strong>{steps[step][1]}</strong>
        <p>{steps[step][2]}</p>
      </div>
      <a href="https://github.com/HoangLongNha/griductive-solver/blob/main/puzzles/3x3/tutorial_3x3.json">
        {t("Source · 3×3 tutorial", "Nguồn · Bài hướng dẫn 3×3")} ↗
      </a>
    </div>
  );
}
const moments = [
  { start: 0, en: "Read the clues", vi: "Đọc manh mối" },
  { start: 8, en: "Trace the logic", vi: "Lần theo suy luận" },
  { start: 21.2, en: "See the verdict", vi: "Xem kết luận" },
];
function GriductiveFilm({ vi }: { vi: boolean }) {
  const video = useRef<HTMLVideoElement>(null);
  const [current, setCurrent] = useState(0);
  function jump(start: number) {
    const el = video.current;
    if (!el) return;
    el.currentTime = start;
    void el.play().catch(() => el.focus());
  }
  return (
    <figure className="caseFilm" id="highlights">
      <figcaption>
        <span>
          {vi
            ? "Trích đoạn không lời · 28 giây"
            : "Silent highlights · 28 seconds"}
        </span>
        <h2>{vi ? "Từ lời khai đến kết luận" : "From testimony to verdict"}</h2>
        <p id="film-description">
          {vi
            ? "Trên bàn 5 × 5, những đường đỏ nối lời khai với các ô liên quan. Khi chỉ còn một khả năng, bộ giải mở ô tiếp theo."
            : "On a 5 × 5 board, red lines connect a statement to the cells it affects. When only one possibility remains, the solver reveals the next cell."}
        </p>
      </figcaption>
      <video
        ref={video}
        controls
        playsInline
        muted
        preload="none"
        width="1280"
        height="720"
        poster="/images/products/griductive-cover.jpg"
        src="/images/products/griductive-highlights.mp4"
        aria-label={
          vi ? "Trích đoạn Griductive Solver" : "Griductive Solver highlights"
        }
        aria-describedby="film-description"
        onTimeUpdate={(e) => {
          const time = e.currentTarget.currentTime;
          setCurrent(moments.filter((m) => m.start <= time).length - 1);
        }}
      />
      <div role="group" aria-label={vi ? "Chọn đoạn video" : "Jump to a scene"}>
        {moments.map(({ start, en, vi: vn }, n) => (
          <button
            type="button"
            key={start}
            onClick={() => jump(start)}
            aria-current={current === n ? "time" : undefined}
          >
            <span>0:{String(Math.floor(start)).padStart(2, "0")}</span>
            {vi ? vn : en}
          </button>
        ))}
      </div>
    </figure>
  );
}
export function CaseStory({ product, vi }: { product: Product; vi: boolean }) {
  const { name, id, demo } = product;
  const detail = stories[id],
    i = +vi;
  const t = (a: string, b: string) => (vi ? b : a);
  const repo = "https://github.com/" + product.repo;
  return (
    <div className={"caseStudy " + id}>
      <section className="coverStory">
        <div>
          <h1>{name}</h1>
          <p>{product.question[i]}</p>
          <div className="proofLinks">
            {demo && <a href={demo.url}>{demo.label[i]} ↗</a>}
            {id === "griductive" && (
              <a href="#highlights">
                {t("Watch 28s preview", "Xem nhanh 28 giây")} ↓
              </a>
            )}
            {product.video &&
              (id === "piggy" ? (
                <DemoPlayer vi={vi} productName={name} url={product.video} />
              ) : (
                <a href={product.video}>
                  {id === "griductive"
                    ? t("Full demo", "Video đầy đủ")
                    : t("Watch demo", "Xem video demo")}{" "}
                  ↗
                </a>
              ))}
            <a href={repo}>GitHub ↗</a>
            <a href="#solution">
              {t("See how it works", "Xem cách hoạt động")} ↓
            </a>
          </div>
        </div>
        <img
          src={"/images/products/" + id + ".svg"}
          alt=""
          width="500"
          height="588"
        />
      </section>
      <section className="decision" id="decision">
        <h2>
          <span>{detail.reason[i][0]}</span> <span>{detail.reason[i][1]}</span>
        </h2>
        <p>{detail.challenge[i]}</p>
      </section>
      {id === "griductive" && <GriductiveFilm vi={vi} />}
      <section className="walkthrough" id="solution">
        <h2>{detail.approach[i]}</h2>
        <p>{detail.tradeoff[i]}</p>
        <Walkthrough id={id} vi={vi} views={detail.views} />
      </section>
      <Engineering product={product} vi={vi} />
      <section id="team" className="decision">
        <h2>{t("My contribution", "Phần mình thực hiện")}</h2>
        <div>
          <p>{product.role[i]}</p>
          <p>{detail.contribution[i]}</p>
        </div>
      </section>
    </div>
  );
}
