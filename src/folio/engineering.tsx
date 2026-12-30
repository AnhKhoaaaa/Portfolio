import type { Product } from "./catalog";
type Pair = readonly [en: string, vi: string];
type Cell = string | Pair;
type Row = [Cell, Cell, Cell];
type Study = {
  comparison?: [Row, ...Row[]];
  title: Pair;
  stages: [Pair, Pair][];
  evidence: [Pair, Pair][];
  links: [Pair, string][];
};
const studies: Record<string, Study> = {
  optipack: {
    title: [
      "From two photos to a packing order",
      "Từ hai ảnh chụp đến thứ tự xếp hàng",
    ],
    stages: [
      [
        ["Measure in millimetres", "Đo theo milimét"],
        [
          "An A4 board with ArUco markers gives each view a scale. OpenCV’s solvePnP estimates the camera pose. The pipeline fits a cuboid to the object outlines in both views. A small error in the lens model shifts both outlines.",
          "Bảng A4 có các mốc ArUco cho biết tỉ lệ của từng ảnh. Hàm solvePnP của OpenCV ước lượng vị trí và góc máy. Hệ thống khớp một khối hộp với đường bao vật thể ở cả hai góc nhìn. Sai số của mô hình ống kính có thể làm lệch cả hai đường bao.",
        ],
      ],
      [
        [
          "Turn handling rules into constraints",
          "Chuyển yêu cầu đóng\u00a0gói thành ràng\u00a0buộc",
        ],
        [
          "A glass bottle must stay upright. That rules out rotations before the search starts. The solver checks carton dimensions and payload, then considers candidate positions at the edges of items already packed.",
          "Chai thủy tinh phải đứng thẳng nên bộ giải loại các hướng xoay ngang ngay từ đầu. Sau khi kiểm tra kích thước và tải trọng thùng, thuật toán thử các vị trí sát cạnh những món đã xếp.",
        ],
      ],
      [
        ["Search for a lower shipping cost", "Tìm cách giảm phí vận chuyển"],
        [
          "OR-Tools CP-SAT uses integer millimetres for positions. Each item must stay inside the carton and separate from every other item along at least one axis. Both scale weight and dimensional weight affect the cost of a candidate box.",
          "OR-Tools CP-SAT biểu diễn tọa độ bằng số nguyên theo milimét. Mỗi món phải nằm trong thùng và tách khỏi từng món khác trên ít nhất một trục. Cước của mỗi thùng phụ thuộc cả cân nặng thực lẫn khối lượng quy đổi từ thể tích.",
        ],
      ],
      [
        [
          "Check the stack before rendering",
          "Kiểm tra điểm tựa trước khi dựng hình",
        ],
        [
          "A separate geometry check catches overlaps and measures support under each raised item. By default at least 60% of its base must rest on a surface. Three.js then shows the packing order.",
          "Bộ kiểm tra hình học độc lập phát hiện giao nhau và đo diện tích được đỡ dưới mỗi món kê cao. Ngưỡng mặc định là 60% diện tích đáy. Three.js sau đó minh họa thứ tự xếp.",
        ],
      ],
    ],
    comparison: [
      [["Measure", "Chỉ số"], "V2", ["Adjusted", "Hiệu chỉnh"]],
      [
        ["Length & width", "Dài và rộng"],
        ["7.909 mm", "7,909 mm"],
        ["7.723 mm", "7,723 mm"],
      ],
      [
        ["Height", "Chiều cao"],
        ["6.119 mm", "6,119 mm"],
        ["5.898 mm", "5,898 mm"],
      ],
      [["Pose ≤ 2.5 px", "Tư thế ≤ 2,5 px"], "7/8", "8/8"],
    ],
    evidence: [
      [
        ["Camera calibration · T01", "Hiệu chỉnh camera · T01"],
        [
          "Across 15 labelled cases, correcting radial and tangential lens distortion reduced mean absolute error. The last row counts images within the reprojection threshold.",
          "Trên 15 mẫu gán nhãn, hiệu chỉnh méo xuyên tâm và tiếp tuyến giúp giảm sai số tuyệt đối trung bình. Dòng cuối đếm số ảnh có sai số chiếu lại trong ngưỡng.",
        ],
      ],
      [
        ["T01 · Open limitations", "T01 · Giới hạn thử nghiệm"],
        [
          "T01 did not pass. This is a research prototype. The team selected regions manually and calibrated on the same images. CPU processing took seconds per pair, above the 800 ms target.",
          "T01 chưa đạt. Đây là bản nghiên cứu thử nghiệm. Nhóm khoanh vùng thủ công và hiệu chỉnh trên chính bộ ảnh này. CPU mất vài giây cho mỗi cặp ảnh, vượt mục tiêu 800 ms.",
        ],
      ],
      [
        ["Solver only · Phase 0", "Riêng bộ giải · Giai đoạn 0"],
        [
          "CP-SAT found optimal layouts for S1 (BOX-S), S2 (BOX-M) and S3 (BOX-L) in 15.26, 141.19 and 1,018.56 ms respectively. These are individual runs. S4 rejected two overweight options. S5 used a heuristic to split the order across four cartons.",
          "CP-SAT tìm được cách xếp tối ưu cho S1 (BOX-S), S2 (BOX-M) và S3 (BOX-L) lần lượt trong 15,26, 141,19 và 1.018,56 ms. Mỗi số là một lần chạy. S4 loại hai thùng quá tải. S5 dùng thuật toán heuristic để chia đơn thành bốn thùng.",
        ],
      ],
    ],
    links: [
      [["T01 report", "Báo cáo T01"], "experiments/real_t01/REPORT.md"],
      [
        ["Solver log", "Nhật ký bộ giải"],
        "experiments/logs/phase0_solver_results.json",
      ],
      [
        ["Geometry checks", "Kiểm tra hình học"],
        "backend/app/solver/geometry_validator.py",
      ],
    ],
  },
  fieldmate: {
    title: [
      "How a field gets three options",
      "Vì sao có ba phương án cho một thửa ruộng?",
    ],
    stages: [
      [
        ["Rebuild a growing season", "Dựng lại mùa vụ"],
        [
          "FieldMate replays 365 days in Trà Cú during the 2019–20 drought and salinity season. It compares daily NASA POWER weather with a 30-year norm. SMAP updates root-zone moisture every three hours on a 9 km grid, giving regional context.",
          "FieldMate tái hiện 365 ngày ở Trà Cú trong mùa hạn mặn 2019–2020. Hệ thống so sánh thời tiết hằng ngày từ NASA POWER với trung bình 30 năm. SMAP cập nhật độ ẩm vùng rễ mỗi ba giờ ở độ phân giải 9 km, cho biết tình hình chung của khu vực.",
        ],
      ],
      [
        ["Look through cloud cover", "Theo dõi ruộng cả khi có mây"],
        [
          "HLS optical imagery tracks vegetation through NDVI every 2–3 days. Clouds can obscure it. OPERA RTC-S1 radar adds a second view of flooded ground every 6–12 days. Both have 30 m resolution.",
          "Ảnh quang học HLS cho phép theo dõi thực vật qua chỉ số NDVI mỗi 2–3 ngày. Khi mây che khuất mặt ruộng, radar OPERA RTC-S1 bổ sung dấu hiệu ngập mỗi 6–12 ngày. Cả hai có độ phân giải 30 m.",
        ],
      ],
      [
        ["Keep a familiar baseline", "Giữ cách canh tác cũ để đối chiếu"],
        [
          "The Dart engine filters out unsuitable crops, then weights salt tolerance, water savings, soil health and profit. It keeps the farmer’s usual practice alongside the two highest-ranked alternatives.",
          "Bộ quy tắc viết bằng Dart lọc cây không phù hợp rồi chấm điểm theo trọng số chịu mặn, tiết kiệm nước, sức khỏe đất và lợi nhuận. Cách làm quen thuộc luôn được giữ lại bên cạnh hai phương án thay thế đứng đầu.",
        ],
      ],
      [
        ["Validate the explanation", "Kiểm tra lời giải thích"],
        [
          "Before displaying an AI plan, the app checks that A is the current practice, all three options exist and each has a calendar and two or three supporting observations.",
          "Trước khi hiển thị đề xuất của AI, ứng dụng kiểm tra đủ ba phương án, xác nhận A là cách đang làm và yêu cầu mỗi phương án có lịch mùa vụ cùng hai hoặc ba quan sát làm căn cứ.",
        ],
      ],
    ],
    comparison: [
      [
        ["Priority", "Ưu tiên"],
        ["Rest", "Đất nghỉ"],
        ["Beans", "Đậu xanh"],
      ],
      [["Balanced", "Cân bằng"], "81", "71"],
      [["Profit", "Lợi nhuận"], "70", "71"],
      [["Water saving", "Tiết kiệm nước"], "85", "64"],
      [["Soil health", "Đất khỏe"], "87", "72"],
    ],
    evidence: [
      [
        [
          "Priority test · Points out of 100",
          "Thử đổi ưu tiên · Thang 100\u00a0điểm",
        ],
        [
          "The top two options switch places when profit takes priority. Mung beans win by just one point.",
          "Hai phương án dẫn đầu đổi chỗ khi ưu tiên lợi nhuận. Đậu xanh chỉ nhỉnh hơn một điểm.",
        ],
      ],
      [
        ["Scope", "Phạm vi"],
        [
          "These scores come from the simulation above with rainfall held at 12 mm over ten days. They show sensitivity to preferences. Field yields and realised profits were outside this comparison.",
          "Đây là điểm mô phỏng ở trên với lượng mưa cố định 12 mm trong mười ngày. Phép so sánh cho thấy độ nhạy với lựa chọn của người dùng. Năng suất và lợi nhuận thực tế chưa được đo trong thử nghiệm này.",
        ],
      ],
    ],
    links: [
      [["Data sources", "Nguồn dữ liệu"], "README.md"],
      [["Scoring", "Chấm điểm"], "app/lib/domain/rotation_engine.dart"],
      [["Plan checks", "Kiểm tra phương án"], "app/lib/ai/plan_validator.dart"],
    ],
  },
  imove: {
    title: ["When rain changes the route", "Khi cơn mưa làm đổi lộ trình"],
    stages: [
      [
        ["Compare each leg", "So sánh từng chặng"],
        [
          "OneMap turns Singapore place names into coordinates. The FastAPI service compares bus, MRT and walking options for each leg. Default weights are 40% travel time, 30% fare, 20% walking and 10% transfers.",
          "OneMap đổi tên địa điểm tại Singapore thành tọa độ. Dịch vụ FastAPI so sánh xe buýt, MRT và đi bộ cho từng chặng. Trọng số mặc định gồm 40% thời gian, 30% chi phí, 20% đi bộ và 10% số lần chuyển tuyến.",
        ],
      ],
      [
        ["Check the hours of the visit", "Đối chiếu giờ tham quan"],
        [
          "The adaptation agent checks forecast slots overlapping an outdoor visit. It falls back to the daily maximum if time-specific data is missing. The documented alert threshold is above 70% probability of rain.",
          "Tác nhân điều chỉnh xét dự báo trùng giờ tham quan ngoài trời. Nếu thiếu dự báo theo giờ, hệ thống dùng xác suất mưa cao nhất trong ngày. Theo cấu hình mô tả trong dự án, cảnh báo bật khi xác suất mưa vượt 70%.",
        ],
      ],
      [
        ["Replace a stop, preserve the day", "Đổi điểm dừng, giữ phần còn lại"],
        [
          "PostGIS searches for an open indoor venue within 5 km, skipping places already on the itinerary. A local Haversine distance search backs it up. Only affected legs need new routes before the map updates in Leaflet.",
          "PostGIS tìm địa điểm trong nhà đang mở cửa trong bán kính 5 km, loại những nơi đã có trong lịch trình. Khi cần, hệ thống dự phòng bằng cách tính khoảng cách Haversine trên dữ liệu cục bộ. Chỉ các chặng bị ảnh hưởng cần tính lại trước khi cập nhật bản đồ Leaflet.",
        ],
      ],
    ],
    evidence: [
      [
        ["Forecast vs. live rainfall", "Dự báo và lượng mưa thực đo"],
        [
          "The forecast triggers a review. Live rain uses separate intensity thresholds at 2.5 and 7.5 mm/h. A train alert can also be checked when the traveller is within 1 km of the MRT boarding point.",
          "Dự báo kích hoạt việc rà soát lịch. Mưa thực đo có hai ngưỡng cường độ riêng là 2,5 và 7,5 mm/giờ. Khi người dùng ở cách điểm lên MRT trong vòng 1 km, hệ thống còn có thể kiểm tra cảnh báo tàu.",
        ],
      ],
      [
        ["41 adaptation tests", "41 hàm kiểm thử điều chỉnh"],
        [
          "The test file defines 41 functions covering cases such as low rain probability, outdoor plans at risk and an unavailable weather feed. This count describes test scope. Trip time savings have yet to be measured here.",
          "Tệp kiểm thử có 41 hàm, gồm các tình huống như xác suất mưa thấp, lịch ngoài trời có nguy cơ bị ảnh hưởng và mất nguồn dự báo. Con số này thể hiện phạm vi kiểm thử. Chưa có số đo thời gian đi lại tiết kiệm được trong các ca này.",
        ],
      ],
    ],
    links: [
      [
        ["Routing rules", "Quy tắc chọn đường"],
        "docs/report/knowledge_hub/03_thuat_toan_logic_nghiep_vu.md",
      ],
      [
        ["Adaptation agent", "Cách điều chỉnh"],
        "backend/app/agents/adaptation_agent.py",
      ],
      [
        ["Test cases", "Các ca kiểm thử"],
        "backend/tests/test_agents/test_adaptation_agent.py",
      ],
    ],
  },
  piggy: {
    title: [
      "Which numbers can the assistant use?",
      "Trợ lý được dùng những con số nào?",
    ],
    stages: [
      [
        ["Reconcile the ledger", "Đối chiếu sổ giao dịch"],
        [
          "In the demo, two transactions worth 4 million and 1.2 million ₫ await classification. FastAPI returns HTTP 409 while either is unresolved. This keeps the interface and planner in sync even if a user opens the plan directly.",
          "Trong bản demo, hai giao dịch 4 triệu và 1,2 triệu đồng đang chờ phân loại. FastAPI trả mã HTTP 409 nếu còn một khoản chưa xử lý. Nhờ vậy, dù người dùng mở thẳng màn hình kế hoạch, ứng dụng vẫn yêu cầu đối chiếu sổ.",
        ],
      ],
      [
        ["Budget for competing goals", "Chia ngân sách cho các mục tiêu"],
        [
          "The Python solver separates what each deadline requires from what this month can afford. A repair changes this period’s cash flow. Keeping Japan first leaves 3,450,000 ₫ for the home in month two.",
          "Bộ giải Python tách mức cần góp để kịp hạn khỏi mức có thể góp tháng này. Khoản sửa xe làm thay đổi dòng tiền của kỳ hiện tại. Khi ưu tiên chuyến đi Nhật, tháng thứ hai còn 3.450.000 ₫ để góp mua nhà.",
        ],
      ],
      [
        ["Verify the explanation", "Đối chiếu lời giải thích"],
        [
          "The validator checks each figure against its meaning in the solver output. Swapping a budget cap and a shortfall would reuse two valid numbers but change the advice. Unsupported claims trigger a fallback explanation.",
          "Bộ kiểm tra đối chiếu mỗi số với ý nghĩa của nó trong kết quả tính toán. Đổi chỗ hạn mức và khoản còn thiếu sẽ làm sai lời giải thích dù cả hai số đều có thật. Khi phát hiện nội dung thiếu căn cứ, hệ thống dùng lời giải thích dự phòng.",
        ],
      ],
    ],
    evidence: [
      [
        ["Two periods · Simulated data", "Hai kỳ · Dữ liệu mô phỏng"],
        [
          "With the default plan followed by a repair, the deposits total 3,900,000 ₫ for Japan and 8,750,000 ₫ for the home. The second period ends with 9,652,500 ₫ in the wallet.",
          "Theo phương án mặc định rồi phát sinh tiền sửa xe, tổng hai kỳ là 3.900.000 ₫ cho chuyến đi Nhật và 8.750.000 ₫ cho nhà. Số dư ví cuối kỳ hai là 9.652.500 ₫.",
        ],
      ],
      [
        ["Optimizer benchmark · Protocol", "Thiết kế benchmark tối ưu phân bổ"],
        [
          "The benchmark defines 18 scenarios across three profiles. It compares a static policy with the optimizer and measures the gap to a linear programming upper bound in basis points. It also records utilisation and runtime. The example above illustrates cash flow only.",
          "Bộ benchmark định nghĩa 18 kịch bản cho ba hồ sơ. Chương trình so sánh bộ tối ưu với chính sách phân bổ cố định, đo khoảng cách tới cận trên quy hoạch tuyến tính bằng điểm cơ bản, đồng thời ghi tỉ lệ sử dụng vốn và thời gian chạy. Ví dụ trên chỉ minh họa dòng tiền.",
        ],
      ],
    ],
    links: [
      [
        ["Number validation", "Đối chiếu số liệu"],
        "backend/app/services/grounding_validator.py",
      ],
    ],
  },
  griductive: {
    title: ["How to prove a move", "Chứng minh một nước đi"],
    stages: [
      [
        ["Encode visible clues", "Mã hóa manh mối đã mở"],
        [
          "Each cell becomes a Boolean variable. The Python agent translates revealed clues into clauses in conjunctive normal form (CNF). Hidden clues stay outside the knowledge base until their cells open.",
          "Mỗi ô tương ứng với một biến Boolean. Tác nhân Python chuyển manh mối đã mở thành các mệnh đề ở dạng chuẩn hội (CNF). Manh mối ẩn chỉ được đưa vào cơ sở tri thức khi ô tương ứng được mở.",
        ],
      ],
      [
        ["Try to disprove the answer", "Thử bác bỏ đáp án"],
        [
          "The DPLL solver finds one assignment consistent with the clues. For each unknown cell the agent now needs to test only the opposite value. If that also works, the cell is still ambiguous.",
          "Bộ giải DPLL tìm một phép gán thỏa mọi manh mối. Với mỗi ô chưa biết, tác nhân chỉ cần thử giá trị ngược lại. Nếu giá trị đó cũng thỏa, vẫn chưa thể kết luận.",
        ],
      ],
      [
        ["Reveal one forced cell", "Mở một ô có kết luận chắc chắn"],
        [
          "If the opposite value makes the clauses unsatisfiable, the first value is forced. The agent records the move, reveals the next clue and rebuilds the formula. It stops when solved, stuck or out of time.",
          "Nếu giá trị ngược lại khiến hệ mệnh đề vô nghiệm, giá trị ban đầu là bắt buộc. Tác nhân ghi nước đi, mở manh mối tiếp theo rồi dựng lại công thức. Vòng lặp dừng khi giải xong, hết nước chắc chắn hoặc hết giờ.",
        ],
      ],
    ],
    comparison: [
      [
        ["Board", "Bàn chơi"],
        ["Before", "Trước"],
        ["After", "Sau"],
      ],
      ["3 × 3", "104", "60"],
      ["4 × 4 · A", "300", "165"],
      ["4 × 4 · B", "300", "165"],
    ],
    evidence: [
      [
        [
          "SAT calls · Before and after reuse",
          "Số lượt gọi SAT trước và sau khi dùng lại phép\u00a0gán",
        ],
        [
          "Reusing the satisfying assignment saves 44 calls on the tutorial board (42.3%).",
          "Dùng lại phép gán thỏa mãn trên bàn hướng dẫn giúp tiết kiệm 44 lượt gọi (42,3%).",
        ],
      ],
      [
        ["4 × 4 · Chain A and B", "4 × 4 · Chuỗi A và B"],
        [
          "With one cell open at the start, each puzzle went from 300 to 165 calls, a 45% reduction. The project report counts solver calls. Elapsed time also depends on the difficulty of each query.",
          "Với một ô mở sẵn, mỗi bàn giảm từ 300 xuống 165 lần gọi, tức 45%. Báo cáo đếm số lần gọi bộ giải. Thời gian thực thi còn phụ thuộc độ khó của từng truy vấn.",
        ],
      ],
    ],
    links: [
      [["Agent report", "Báo cáo tác nhân"], "report/sections/agent.md"],
      [
        ["Deduction loop", "Vòng lặp suy luận"],
        "src/griductive/agent/deduction.py",
      ],
    ],
  },
};

export function Engineering({
  product,
  vi,
}: {
  product: Product;
  vi: boolean;
}) {
  const i = +vi;
  const cell = (x: Cell) => (typeof x === "string" ? x : x[i]);
  const { title, stages, evidence, links, comparison } = studies[product.id];
  const base =
    "https://github.com/" +
    (product.repo.includes("/tree/")
      ? product.repo.replace("/tree/", "/blob/")
      : product.repo + "/blob/main") +
    "/";
  return (
    <section
      className="engineering"
      id="engineering"
      aria-labelledby="engineering-heading"
    >
      <div className="techLabel">
        <span>{vi ? "Kỹ thuật" : "Engineering"}</span>
        <span>{product.name}</span>
      </div>
      <h2 id="engineering-heading">{title[i]}</h2>
      <div className="techLayout">
        <ol>
          {stages.map(([heading, copy], n) => (
            <li key={heading[0]}>
              <span aria-hidden="true">0{n + 1}</span>
              <div>
                <h3>{heading[i]}</h3>
                <p>{copy[i]}</p>
              </div>
            </li>
          ))}
        </ol>
        <aside>
          <h3>{vi ? "Đo lường và kiểm chứng" : "Measurements & checks"}</h3>
          {evidence.map(([heading, copy], n) => (
            <div key={heading[0]}>
              <h4>{heading[i]}</h4>
              {n === 0 && comparison && (
                <table aria-label={heading[i]}>
                  <thead>
                    <tr>
                      {comparison[0].map((label, j) => (
                        <th scope="col" key={j}>
                          {cell(label)}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {comparison.slice(1).map(([label, a, b]) => (
                      <tr key={cell(label)}>
                        <th scope="row">{cell(label)}</th>
                        <td>{cell(a)}</td>
                        <td>{cell(b)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
              <p>{copy[i]}</p>
            </div>
          ))}
          <div className="techLinks">
            {links.map(([label, path]) => (
              <a key={path} href={base + path}>
                {label[i]} ↗
              </a>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
}
