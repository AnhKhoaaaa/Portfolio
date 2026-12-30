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
    "Some ideas follow\u00a0me home.",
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
    "Đưa vào thực\u00a0tế thì sao?",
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
    "Có những ý\u00a0tưởng cứ theo mình về\u00a0nhà.",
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
type ReadingNote = {
  passage: string;
  translation: string;
  en: ReadingGuide;
  vi: ReadingGuide;
};
type ReadingGuide = {
  explanation: [string, string];
  question: string;
  answer: [string, string];
};
export const notes: ReadingNote[] = [
  {
    passage:
      "A 2-opt move removes two edges from a tour and reconnects the route.",
    translation:
      "Trong một bước 2-opt, ta bỏ hai cạnh của một chu trình rồi nối lại để tạo thành một chu trình mới.",
    en: {
      explanation: [
        "Imagine a delivery route A → B → C → D → A. Cut the links A–B and C–D. Now join A to C and B to D. You get A → C → B → D → A.",
        "The middle stretch runs in reverse. If the two new links are shorter in total than the two you cut, the whole trip gets shorter. That’s the test 2-opt repeats.",
      ],
      question: "Why reverse part of the route? Could I skip a stop?",
      answer: [
        "No stop disappears. Cutting two links leaves two pieces of the trip. Reversing one piece lets you join them back into a single loop.",
        "For example, B → C → D becomes D → C → B. You still visit all three stops once. On a map where distances are the same both ways, only the two links at the ends affect the saving.",
      ],
    },
    vi: {
      explanation: [
        "Giả sử bạn giao thư theo vòng A → B → C → D → A. Hãy bỏ hai đoạn A–B và C–D, rồi nối A với C và B với D. Lộ trình mới là A → C → B → D → A.",
        "Bạn vừa đảo chiều đoạn giữa. Nếu tổng độ dài hai đoạn mới nhỏ hơn tổng độ dài hai đoạn đã bỏ, cả chuyến đi sẽ ngắn hơn. Đó là phép so sánh mà 2-opt lặp lại.",
      ],
      question:
        "Vì sao phải đảo chiều một đoạn? Liệu có bỏ sót điểm nào không?",
      answer: [
        "Bạn vẫn đi qua đủ các điểm. Khi cắt hai cạnh, bạn có hai đoạn đường rời nhau. Đảo chiều một đoạn giúp nối chúng lại thành một vòng duy nhất theo cách mới.",
        "Ví dụ, B → C → D trở thành D → C → B. Bạn vẫn ghé mỗi điểm đúng một lần. Nếu quãng đường đi và về bằng nhau, phần tiết kiệm chỉ đến từ hai cạnh nối ở hai đầu.",
      ],
    },
  },
  {
    passage:
      "A locally optimal route can still be longer than the shortest possible route.",
    translation:
      "Một lộ trình tối ưu cục bộ vẫn có thể dài hơn lộ trình ngắn nhất.",
    en: {
      explanation: [
        "“Local” describes the changes you’ve tried. With 2-opt, you check every route you can reach by cutting and reconnecting just two links.",
        "Imagine you’re down to 12 km and no such swap saves any distance. An 11 km route could still exist if reaching it requires changing three links at once. That route lies outside the set you checked.",
      ],
      question: "Does 2-opt guarantee the shortest route?",
      answer: [
        "No. When 2-opt stops, it has ruled out every improvement you can make with one two-edge swap. Other ways to order the stops remain untested.",
        "Try drawing two different starting routes through the same points above. If they finish at different lengths, the longer one is a counterexample. Even a tie wouldn’t prove either route is the shortest.",
      ],
    },
    vi: {
      explanation: [
        "“Cục bộ” ở đây nói về phạm vi tìm kiếm. Với 2-opt, bạn chỉ xét những lộ trình có thể tạo ra bằng cách cắt và nối lại hai cạnh trong một bước.",
        "Giả sử đường hiện tại dài 12 km và bạn đã thử mọi cặp cạnh mà vẫn không rút ngắn được. Vẫn có thể có đường dài 11 km nếu phải đổi cùng lúc ba cạnh mới tới được phương án đó.",
      ],
      question: "2-opt có đảm bảo tìm được đường ngắn nhất không?",
      answer: [
        "Không. Khi 2-opt dừng, ta chỉ biết rằng đổi một cặp cạnh bất kỳ cũng không giúp đường ngắn hơn. Vẫn còn những thứ tự ghé thăm khác mà thuật toán chưa xét.",
        "Bạn thử vẽ hai đường ban đầu khác nhau qua cùng các điểm ở phần trên rồi chạy 2-opt. Nếu kết quả khác nhau, đường dài hơn chính là một phản ví dụ. Nếu bằng nhau, ta vẫn chưa thể kết luận đó là đường ngắn nhất.",
      ],
    },
  },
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
