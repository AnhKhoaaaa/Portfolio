export const words = {
  university: [
    "University of Science, Viet Nam National University Ho Chi Minh City",
    "Trường Đại học Khoa học tự nhiên, Đại học Quốc gia Thành phố Hồ Chí Minh",
  ],
  degree: [
    "Computer Science · Artificial Intelligence Track",
    "Khoa học máy tính · Định hướng Trí tuệ nhân tạo",
  ],
  contact: [
    "Where should we fly next?",
    "Điểm đến tiếp theo của chúng ta là gì?",
  ],
  invite: [
    "Maybe you're exploring a research question, building a product, or working through a problem you haven't quite solved yet. I'd love to hear about it.",
    "Có thể bạn đang theo đuổi một câu hỏi nghiên cứu, xây dựng một sản phẩm hoặc loay hoay với một bài toán chưa tìm được lời giải. Mình rất muốn được nghe câu chuyện ấy.",
  ],
  connect: ["Let's connect", "Kết nối với mình"],
  cycle: [
    "Implement → Test → Improve ↻",
    "Triển khai → Kiểm thử → Cải thiện ↻",
  ],
};
export const en = [
  ["Home"],
  [
    "Understand",
    "Better for whom?",
    "I start with the person who has to live with the problem.",
  ],
  [
    "Question",
    "Compared with what?",
    "I revisit earlier attempts and pick one thing I think I can improve.",
  ],
  [
    "Experiment",
    "What would change my mind?",
    "I put my hypothesis to the test. Sometimes the simpler approach wins.",
  ],
  [
    "Implement",
    "Does it work in practice?",
    "I build a working version and test it in the situation that started it all. When I find a snag, I fix it and test again.",
  ],
  [
    "Research",
    "Exploring the unknown.",
    "I study ideas, reproduce experiments, and test hypotheses to understand how things work.",
    "Try 2-opt",
  ],
  [
    "Competition Products",
    "It begins with someone’s everyday difficulty.",
    "Competitions give me a chance to step into someone else’s world, understand their challenges, and work with a team to build something useful.",
    "Explore FieldMate",
  ],
  [
    "Side Projects",
    "Some ideas follow me home.",
    "A small inconvenience, a passing thought, or a little curiosity. Sometimes, that’s enough to keep me building long after the day is over.",
    "Open SciRead",
  ],
  ["Contact"],
];
export const vn = [
  ["Mở đầu"],
  [
    "Thấu hiểu",
    "Tốt hơn cho ai?",
    "Mình bắt đầu từ người phải đối mặt với vấn đề ấy mỗi ngày.",
  ],
  [
    "Đặt câu hỏi",
    "So với cách nào?",
    "Mình xem lại những cách đã có và chọn một điểm mình nghĩ có thể cải thiện.",
  ],
  [
    "Thực nghiệm",
    "Điều gì sẽ khiến mình đổi ý?",
    "Mình đặt giả thuyết rồi kiểm chứng bằng thực nghiệm. Đôi khi, cách đơn giản hơn lại hiệu quả hơn.",
  ],
  [
    "Triển khai",
    "Đưa vào thực tế thì sao?",
    "Mình triển khai giải pháp rồi thử lại trong tình huống ban đầu. Chỗ nào còn vướng, mình sửa rồi thử tiếp.",
  ],
  [
    "Nghiên cứu",
    "Khám phá những điều chưa biết.",
    "Mình tìm hiểu các ý tưởng, tái hiện thí nghiệm và kiểm chứng giả thuyết để hiểu cách mọi thứ vận hành.",
    "Thử 2-opt",
  ],
  [
    "Sản phẩm cuộc thi",
    "Bắt đầu từ một khó khăn trong cuộc sống của ai đó.",
    "Những cuộc thi cho mình cơ hội bước vào thế giới của người khác, hiểu điều họ đang gặp phải và cùng đồng đội tạo ra một giải pháp hữu ích.",
    "Khám phá FieldMate",
  ],
  [
    "Dự án cá nhân",
    "Có những ý tưởng cứ theo mình về nhà.",
    "Một bất tiện nhỏ, một suy nghĩ thoáng qua hay đôi chút tò mò. Đôi khi, chừng ấy cũng đủ để mình ngồi lại và làm thêm một thứ gì đó.",
    "Mở SciRead",
  ],
  ["Liên hệ"],
];

export const captions = [
  [
    "A letter is waiting. Why does delivery take so long?",
    "Một lá thư đang chờ. Vì sao giao thư lại lâu đến vậy?",
  ],
  [
    "The old route follows the river. Could we cross at the bridge?",
    "Đường cũ men theo sông. Nếu đi qua cầu thì sao?",
  ],
  [
    "Two letters leave together. Which arrives first?",
    "Hai lá thư cùng xuất phát. Lá nào đến trước?",
  ],
  [
    "Deliver the letter, collect a reply, then repeat the round.",
    "Giao thư, nhận hồi âm và thử lại cả vòng.",
  ],
];
export const notes = [
  [
    "A 2-opt move removes two edges from a tour and reconnects the route.",
    "Một bước 2-opt bỏ hai cạnh khỏi hành trình rồi nối lại đường đi.",
    "Reversing the stops between the two cuts keeps every stop on the route.",
    "Đảo thứ tự các điểm ở giữa hai chỗ cắt. Mọi điểm đều còn trên đường đi.",
    "Does the route skip a stop?",
    "Đường đi có bỏ sót điểm nào không?",
    "No. The order changes, but each stop remains.",
    "Không. Chỉ thứ tự thay đổi.",
  ],
  [
    "A locally optimal route can still be longer than the shortest possible route.",
    "Một đường đi tối ưu cục bộ vẫn có thể dài hơn đường ngắn nhất có thể.",
    "One swap may not help, even if a larger rearrangement would.",
    "Một lần đổi cạnh có thể không hiệu quả dù thay đổi nhiều cạnh cùng lúc sẽ có ích.",
    "Does 2-opt guarantee the shortest route?",
    "2-opt có đảm bảo đường ngắn nhất không?",
    "No. It can stop when no single 2-opt move improves the tour.",
    "Không. Nó có thể dừng khi không còn bước 2-opt nào rút ngắn được đường.",
  ],
];
// Illustrative scenarios from AnhKhoaaaa/FieldMate, contracts/plan-options.example.json.
export const plans = [
  [
    "Rice as usual",
    "Lúa như cũ",
    "25/12",
    "30/03",
    25,
    "Familiar seed and land preparation. Early salinity remains a risk.",
    "Giữ giống và cách làm đất quen thuộc. Vẫn có rủi ro nếu mặn đến sớm.",
  ],
  [
    "Early rice",
    "Lúa gieo sớm",
    "20/12",
    "22/03",
    20,
    "Harvest 8 days earlier, with 5 fewer days of rest for the field.",
    "Thu hoạch sớm hơn 8 ngày, đổi lại ruộng nghỉ ít hơn 5 ngày.",
  ],
  [
    "Mung beans",
    "Đậu xanh",
    "15/12",
    "23/02",
    15,
    "The example estimates 50–65% less water than rice. Nearby flooding makes this a low-confidence option.",
    "Ví dụ ước tính ít nước hơn lúa 50–65%. Ruộng xung quanh còn ngập nên độ tin cậy thấp.",
  ],
] as const;
