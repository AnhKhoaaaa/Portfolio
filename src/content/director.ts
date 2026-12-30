import type { Lang, Chapter } from "./portfolio";
type Copy = {
  reader: string;
  explore: string;
  notes: Record<Chapter, [string, string]>;
  lab: string;
  swap: string;
  route: string;
  closeTour: string;
  optimize: string;
  undo: string;
  reset: string;
  length: string;
  after: string;
  colorHelp: string;
  flip: string;
  flipHelp: string;
  dye: string;
  training: string;
  discover: string;
  title: string;
  summary: string;
  save: string;
  restart: string;
  print: string;
  intro: string;
};
export const director: Record<Lang, Copy> = {
  en: {
    reader: "Reader",
    explore: "Explore",
    intro: "Reading mode",
    notes: {
      nco: [
        "How does 2-opt work?",
        "Cut two edges of a tour. Reverse the segment between them and reconnect the ends. Keep the change only if the route gets shorter. This can remove crossings without guaranteeing the shortest possible tour.",
      ],
      xai: [
        "What is a shortcut?",
        "A model can use the color of a stroke as a clue to its label. If that clue disappears outside the training set, the model may struggle even though the digit is just as legible.",
      ],
      nlp: [
        "Inside retrieval",
        "A question guides the search for relevant passages. These passages give the specialists context for their answers. Finding usable source material in Vietnamese is a challenge for our team.",
      ],
      fieldmate: [
        "A decision in the field",
        "The ranking screen lets a farmer weigh water needs against salt tolerance, soil benefit and profit. The next screen puts alternative plans side by side.",
      ],
      sciread: [
        "Inside the reader",
        "The library keeps papers on the device. The reader pairs the original PDF with a translation and a question panel, so I can check a difficult passage against the original.",
      ],
    },
    lab: "Trace a tour",
    swap: "Try a color swap",
    route:
      "Connect the ten stops in any order, or let the remaining stops connect automatically. This is a separate illustration of 2-opt.",
    closeTour: "Complete tour",
    optimize: "Run 2-opt",
    undo: "Undo",
    reset: "Reset",
    length: "Tour length",
    after: "After 2-opt",
    colorHelp:
      "Change the ink, keeping the shape fixed. Compare the five training conditions from my Colored MNIST study.",
    flip: "Predictions that changed",
    flipHelp:
      "The flip rate measures how often a color swap changed the prediction across the test set. The digit above is illustrative. No model runs here.",
    dye: "Swap ink",
    training: "Training correlation",
    discover: "Follow the last thread",
    title: "Your thread",
    summary:
      "Your first visits set the colors. The curve, notes, images and experiments shape the lines. A 2-opt pass weaves the points into a closed path. This journey stays in this tab.",
    save: "Save artwork · SVG",
    restart: "Start again",
    print: "A print from your journey through Anh Khoa’s portfolio",
  },
  vi: {
    reader: "Đọc",
    explore: "Khám phá",
    intro: "Chế độ đọc",
    notes: {
      nco: [
        "2-opt hoạt động thế nào?",
        "Cắt hai cạnh, đảo chiều đoạn đường ở giữa rồi nối lại. Chỉ giữ thay đổi nếu đường đi ngắn hơn. Cách này có thể gỡ các đoạn giao nhau nhưng không đảm bảo tìm được đường ngắn nhất.",
      ],
      xai: [
        "Học đường tắt là gì?",
        "Mô hình có thể dựa vào màu nét viết để đoán nhãn. Khi quy luật màu thay đổi, mô hình có thể đoán sai dù chữ số vẫn dễ đọc như cũ.",
      ],
      nlp: [
        "Bên trong bước truy xuất",
        "Hệ thống dùng câu hỏi để tìm các đoạn tài liệu liên quan, cung cấp ngữ cảnh cho các chuyên gia trả lời. Nhóm gặp khó khăn vì nguồn tài liệu y học cổ truyền tiếng Việt có thể sử dụng còn hạn chế.",
      ],
      fieldmate: [
        "Một quyết định trên đồng ruộng",
        "Trên màn hình xếp hạng, nông dân có thể cân nhắc nhu cầu nước, khả năng chịu mặn, lợi ích cho đất và lợi nhuận. Màn hình tiếp theo giúp họ so sánh các phương án.",
      ],
      sciread: [
        "Bên trong trình đọc",
        "Thư viện lưu bài báo trên máy. Trình đọc đặt bản gốc PDF cạnh bản dịch và khung hỏi đáp để mình đối chiếu ngay khi gặp đoạn khó.",
      ],
    },
    lab: "Thử vẽ lộ trình",
    swap: "Thử đổi màu",
    route:
      "Nối 10 điểm theo thứ tự bạn thích hoặc để máy nối các điểm còn lại. Đây là ví dụ riêng để minh họa 2-opt.",
    closeTour: "Nối các điểm còn lại",
    optimize: "Chạy 2-opt",
    undo: "Hoàn tác",
    reset: "Đặt lại",
    length: "Độ dài đường đi",
    after: "Sau 2-opt",
    colorHelp:
      "Đổi màu mực, giữ nguyên hình dạng. So sánh năm điều kiện huấn luyện trong thí nghiệm Colored MNIST của mình.",
    flip: "Tỷ lệ đổi dự đoán",
    flipHelp:
      "Tỷ lệ này cho biết bao nhiêu dự đoán trên tập kiểm tra thay đổi khi đổi màu. Chữ số trên chỉ để minh họa. Không có mô hình chạy trực tiếp ở đây.",
    dye: "Đổi màu mực",
    training: "Tương quan khi huấn luyện",
    discover: "Theo nét chỉ cuối cùng",
    title: "Nét chỉ của bạn",
    summary:
      "Thứ tự ghé thăm các chương quyết định màu sắc. Hình bạn chọn, ghi chú, ảnh và thí nghiệm định hình nét vẽ. 2-opt nối các điểm thành một vòng khép kín. Hành trình chỉ được lưu trong thẻ này.",
    save: "Tải tác phẩm · SVG",
    restart: "Bắt đầu lại",
    print: "Dấu ấn hành trình của bạn qua portfolio Anh Khoa",
  },
};
