// The profile supplies the project order, original postcard art and personal roles.
type Pair = readonly [en: string, vi: string];
export type Product = {
  id: string;
  name: string;
  repo: string;
  question: Pair;
  need: Pair;
  choice: Pair;
  engineering: Pair;
  role: Pair;
  video?: string;
  demo?: { url: string; label: Pair };
};
export const products: Product[] = [
  {
    id: "fieldmate",
    name: "FieldMate",
    repo: "AnhKhoaaaa/FieldMate",
    question: ["What should I plant next?", "Vụ tới trồng gì?"],
    need: [
      "After nine rice crops, a farmer has seed ready for a tenth. Rain is scarce. Resting the field saves water but costs a season’s income.",
      "Sau chín vụ lúa, người nông dân đã có giống cho vụ thứ mười. Trời ít mưa. Cho đất nghỉ thì tiết kiệm nước, nhưng cả vụ sẽ không có thu nhập từ thu hoạch.",
    ],
    choice: [
      "FieldMate keeps the familiar rice crop beside two alternatives. Farmers can change what matters most and see why a different plan moves up.",
      "FieldMate đặt vụ lúa quen thuộc cạnh hai phương án khác. Người trồng có thể đổi ưu tiên và xem vì sao một phương án được xếp cao hơn.",
    ],
    engineering: [
      "The Flutter app combines NASA observations with local reports. Its Dart engine filters out unsuitable crops, then scores the remaining plans for salinity tolerance, water use, soil health and profit.",
      "Ứng dụng Flutter kết hợp dữ liệu NASA với quan trắc địa phương. Bộ tính điểm viết bằng Dart loại các cây không phù hợp, rồi xếp hạng theo khả năng chịu mặn, lượng nước tưới, sức khỏe đất và lợi nhuận.",
    ],
    role: [
      "I mapped the farmer’s decisions with the team, proposed NASA data sources and coordinated our submission to NASA Space Apps.",
      "Mình cùng nhóm xây dựng luồng ra quyết định của nông dân, đề xuất nguồn dữ liệu NASA và điều phối bài dự thi NASA Space Apps.",
    ],
  },
  {
    id: "optipack",
    video: "https://youtu.be/xKQkGTfl2dw?si=HOKoiWibngC-RFmO",
    name: "OptiPack",
    repo: "AnhKhoaaaa/OptiPack",
    question: [
      "Will everything fit in one box?",
      "Liệu một thùng có đựng vừa cả đơn hàng?",
    ],
    need: [
      "A shop needs to ship several items together. The carton has enough space by volume, but the lid still has to close with a bottle standing upright.",
      "Một đơn hàng có nhiều món. Tính tổng thể tích thì vừa, nhưng người đóng gói còn phải đặt đứng một chiếc chai mà vẫn đóng được nắp thùng.",
    ],
    choice: [
      "OptiPack estimates dimensions from photos, picks a carton and shows the packer where to put each item. If a measurement looks off, the packer can correct it and try again.",
      "OptiPack ước tính kích thước từ ảnh, chọn thùng và chỉ cách xếp từng món. Nếu thấy số đo chưa đúng, người đóng gói có thể sửa rồi thử lại.",
    ],
    engineering: [
      "An ArUco reference board gives the photos a scale. OR-Tools CP-SAT searches for placements. A separate check catches overlaps and unsupported items before Three.js shows the packing sequence.",
      "Bảng chuẩn ArUco giúp quy đổi kích thước trên ảnh. OR-Tools CP-SAT tìm cách xếp. Trước khi Three.js hiển thị từng bước, hệ thống kiểm tra riêng xem các món có chồng lấn hay thiếu điểm tựa không.",
    ],
    role: [
      "I helped build the backend that measures items from photos and plans their placement in 3D.",
      "Mình tham gia xây dựng backend đo vật thể từ ảnh và tính cách xếp đồ trong không gian 3D.",
    ],
    demo: {
      url: "https://opti-pack-ten.vercel.app",
      label: ["Try packing an order", "Thử xếp một đơn hàng"],
    },
  },
  {
    id: "imove",
    video: "https://youtu.be/n8wXLyagYLY?si=2sG_6Gi-XA_V_EwP",
    name: "IMOVE",
    repo: "AnhKhoaaaa/IMOVEV2",
    question: ["Where can we go if it rains?", "Trời mưa thì mình đi đâu?"],
    need: [
      "A storm is forecast for the afternoon in Singapore. A visitor wants to swap a walk outdoors for a nearby indoor stop and still make dinner on time.",
      "Dự báo chiều nay Singapore có mưa lớn. Khách du lịch muốn đổi buổi đi dạo ngoài trời sang một điểm trong nhà gần đó để vẫn kịp bữa tối.",
    ],
    choice: [
      "IMOVE keeps the rest of the day intact. It suggests an indoor stop nearby and recalculates just the trips to and from it.",
      "IMOVE gợi ý địa điểm thay thế gần đó, giữ nguyên các điểm còn lại và tính lại chặng đến lẫn chặng rời điểm mới.",
    ],
    engineering: [
      "The FastAPI backend checks OpenWeather forecasts. PostGIS finds indoor places outside the current itinerary. OneMap supplies new bus and MRT connections.",
      "Backend FastAPI kiểm tra dự báo từ OpenWeather. PostGIS tìm điểm trong nhà chưa có trong lịch trình. OneMap cung cấp lộ trình xe buýt và MRT cho các chặng cần đổi.",
    ],
    role: [
      "I led a team of four and wrote the routing logic for the trip planner.",
      "Mình dẫn dắt nhóm bốn người và viết phần tính lộ trình cho ứng dụng.",
    ],
    demo: {
      url: "https://imove-beta.vercel.app",
      label: ["Plan a Singapore trip", "Lên lịch trình ở Singapore"],
    },
  },
  {
    id: "piggy",
    video:
      "https://drive.google.com/file/d/1_lhcfTxWaWsqe8NeT8uZS1eVbrZ_YkSd/view?usp=drive_link",
    name: "Piggy",
    repo: "AnhKhoaaaa/MOMO_Piggy/tree/develop",
    question: [
      "How much can I set aside each month?",
      "Mỗi tháng mình để dành được bao nhiêu?",
    ],
    need: [
      "Someone starting their first job has a savings goal and a deadline. They need a monthly target that leaves room for everyday expenses.",
      "Một người mới đi làm đã có mục tiêu tiết kiệm và thời hạn. Họ cần biết mỗi tháng có thể để dành bao nhiêu sau khi trang trải sinh hoạt.",
    ],
    choice: [
      "In this MoMo Tech Contest prototype, users describe a goal in Vietnamese. Piggy uses simulated cash flow to work out a monthly plan and checks the figures in the explanation.",
      "Ở bản thử nghiệm cho MoMo Tech Contest, người dùng mô tả mục tiêu bằng tiếng Việt. Piggy dựa vào dòng tiền mô phỏng để lập kế hoạch theo tháng và kiểm tra các con số trong lời giải thích.",
    ],
    engineering: [
      "A Python solver calculates the plan. A validator compares numbers in the AI response with the solver output. FastAPI exposes the plan and its current state.",
      "Bộ tính toán bằng Python lập kế hoạch. Một bước kiểm tra riêng đối chiếu các con số trong câu trả lời của AI với kết quả tính. Ứng dụng truy xuất kế hoạch và trạng thái qua FastAPI.",
    ],
    role: [
      "I worked on the data format shared by the planner services and the database changes for the simulator.",
      "Mình tham gia định nghĩa cấu trúc dữ liệu dùng chung cho các dịch vụ lập kế hoạch và cập nhật cơ sở dữ liệu mô phỏng.",
    ],
  },
  {
    id: "griductive",
    video:
      "https://drive.google.com/file/d/1TFlqlSv5aMs8C4LXVzloDQfOCpoa_HHK/view?usp=sharing",
    name: "Griductive Solver",
    repo: "HoangLongNha/griductive-solver",
    question: [
      "Which clues prove my next move?",
      "Manh mối nào giúp mình chắc chắn về nước đi tiếp theo?",
    ],
    need: [
      "A player is stuck on a logic puzzle. Revealing the answer would take away the chance to understand how the clues fit together.",
      "Người chơi đang bí ở một câu đố logic. Nếu mở luôn đáp án, họ sẽ mất cơ hội tự nối các manh mối.",
    ],
    choice: [
      "A hint identifies one move the clues force and shows the reasoning behind it. When several answers still fit, the solver leaves that square open.",
      "Gợi ý chỉ ra một nước đi bắt buộc và giải thích vì sao. Nếu vẫn còn nhiều khả năng, bộ giải để ngỏ ô đó.",
    ],
    engineering: [
      "Python turns the clues into logical clauses. A DPLL solver tests whether the opposite move is possible. The React interface lets players follow the proof.",
      "Python chuyển manh mối thành các mệnh đề logic. Bộ giải DPLL kiểm tra xem nước đi ngược lại có khả thi không. Người chơi theo dõi lập luận trên giao diện React.",
    ],
    role: [
      "As a contributor, I worked on the deduction loop that selects the next provable move.",
      "Mình đóng góp vào vòng lặp suy luận để chọn nước đi tiếp theo có thể chứng minh được.",
    ],
  },
];
