// Public copy only. Add each new milestone at the end of notes in both languages.
// The page marks the last entry as current, keeping the earlier ones in order.
type Text = [en: string, vi: string];
export type Topic = "nco" | "xai" | "mec";
export type Direction = {
  id: Topic;
  title: Text;
  question: Text;
  inspiration: Text;
  notes: [Text, ...Text[]];
};
export const directions: Direction[] = [
  {
    id: "nco",
    title: [
      "Neural Combinatorial Optimization",
      "Tối ưu hóa tổ hợp bằng mạng nơ-ron",
    ],
    question: [
      "Which stop would you choose next?",
      "Bạn sẽ ghé đâu tiếp theo?",
    ],
    inspiration: [
      "I’d probably pick the nearest flower. But even a string of short hops can leave a long flight home. That tension between the next move and the whole journey drew me to routing problems.",
      "Nếu là một cánh bướm, mình sẽ ghé bông hoa gần nhất. Nhưng sau vài chặng ngắn, đường về có thể rất xa. Mình bắt đầu tò mò về cách một lựa chọn trước mắt có thể thay đổi cả hành trình.",
    ],
    notes: [
      [
        "I started with the travelling salesman problem. I built routes one stop at a time, then used 2-opt to see which connections were worth changing.",
        "Mình bắt đầu với bài toán người du lịch. Mình nối từng điểm một rồi dùng 2-opt để tìm những cặp cạnh có thể đổi cho đường đi ngắn hơn.",
      ],
      [
        "I’m exploring what graph neural networks and attention can learn about a route as it takes shape. How much of the remaining journey can a model anticipate when it chooses one edge?",
        "Mình đang tìm hiểu mạng nơ-ron đồ thị và cơ chế chú ý trong bài toán tìm đường. Khi chọn một cạnh, mô hình có thể tính trước được bao nhiêu chặng tiếp theo?",
      ],
    ],
  },
  {
    id: "xai",
    title: [
      "Explainable Artificial Intelligence",
      "Trí tuệ nhân tạo có thể giải thích",
    ],
    question: [
      "What caught the model’s eye?",
      "Mô hình chú\u00a0ý đến điều gì?",
    ],
    inspiration: [
      "A handwritten digit stays the same when I change the ink. If a classifier suddenly reads it differently, what was it using to tell the digits apart? I like how a tiny change can expose a shortcut.",
      "Đổi màu mực thì chữ số mình viết vẫn thế. Nếu mô hình lại đọc ra số khác, nó đã dựa vào đâu để phân biệt các chữ số? Mình thích cách một thay đổi nhỏ có thể làm lộ lối tắt mà mô hình đã học.",
    ],
    notes: [
      [
        "I started by keeping the shape of a digit fixed and changing its colour. That gave me a way to ask whether the explanation matched the model’s behaviour.",
        "Mình thử giữ nguyên nét chữ và chỉ đổi màu mực. Từ đó, mình có thể kiểm tra xem lời giải thích có khớp với cách mô hình dự đoán hay không.",
      ],
      [
        "I’m connecting feature attribution with counterfactual explanations. When an explanation ranks one feature highest, would changing that feature be enough to change the prediction?",
        "Mình đang tìm hiểu cách đánh giá đóng góp của từng đặc trưng. Rồi mình đặt câu hỏi phản thực. Nếu chỉ thay đổi đặc trưng được coi là quan trọng nhất, mô hình có đổi dự đoán không?",
      ],
    ],
  },
  {
    id: "mec",
    title: [
      "LLMs & Multi-Expert Collaboration",
      "Mô hình ngôn ngữ và phối hợp đa chuyên gia",
    ],
    question: [
      "What if two sources disagree?",
      "Khi hai nguồn không khớp thì sao?",
    ],
    inspiration: [
      "A passage can describe a plant in detail. A knowledge graph can connect its different names. Working on questions about Vietnamese traditional medicine made me wonder how an AI system should weigh these different kinds of evidence.",
      "Một đoạn sách có thể mô tả rất kỹ một loài cây. Đồ thị tri thức lại cho thấy mối liên hệ giữa những tên gọi của nó. Khi làm bài toán hỏi đáp về y học cổ truyền Việt Nam, mình bắt đầu tự hỏi hệ thống AI nên cân nhắc hai nguồn ấy thế nào.",
    ],
    notes: [
      [
        "I began with retrieval. Before a language model can use a passage, it needs to find the right one and keep track of where it came from.",
        "Mình bắt đầu từ khâu truy xuất. Muốn dùng một đoạn văn làm căn cứ, hệ thống cần tìm đúng đoạn liên quan và ghi lại đoạn đó đến từ tài liệu nào.",
      ],
      [
        "I’m exploring how a system can route a question to different AI specialists, compare what they find and recognise when the evidence is too thin to answer.",
        "Mình đang tìm hiểu cách chuyển câu hỏi đến từng chuyên gia AI, đối chiếu căn cứ họ tìm được và nhận ra khi nào thông tin vẫn chưa đủ để trả lời.",
      ],
    ],
  },
];
