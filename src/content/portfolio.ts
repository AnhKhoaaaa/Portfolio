export type Lang = "en" | "vi";
export const profile = {
  name: "Anh Khoa",
  email: "anhkhoa2872006@gmail.com",
  github: "https://github.com/AnhKhoaaaa",
  linkedin: "https://www.linkedin.com/in/anhkhoaaaa/",
};
export const ids = ["nco", "xai", "nlp", "fieldmate", "sciread"] as const;
export type Chapter = (typeof ids)[number];
export const results = {
  // Colored MNIST report, ERM CNN, mean flip rate (%).
  flip: [
    [0.5, 0.66],
    [0.7, 2.36],
    [0.8, 4.8],
    [0.9, 8.27],
    [0.95, 14.03],
  ],
  nco: [2.68, 3.06],
  xai: [
    [97.97, 98.77],
    [97.97, 92.51],
    [97.85, 85.4],
  ],
};
export const gallery = {
  fieldmate: ["fieldmate.png", "pitch.jpg", "team.jpg"],
  sciread: ["pdf.png", "assistant.png", "shelf.png"],
};
export const fieldLinks = [
  "https://youtu.be/S7X6ycwX_S0",
  "https://www.spaceappschallenge.org/2026/find-a-team/valhalla-4-us/?tab=project",
  "https://github.com/AnhKhoaaaa/FieldMate",
];
type Story = {
  title: string;
  tag: string;
  question: string;
  body: string;
  finding?: string;
  caption: string;
  description: string;
};
type Content = {
  intro: string;
  role: string;
  topics: [string, string, string];
  research: string;
  explore: string;
  scroll: string;
  jump: string;
  contact: string;
  figure: string;
  curves: [string, string, string];
  prev: string;
  next: string;
  menu: string;
  language: string;
  heading: string;
  subheading: string;
  chapters: Record<Chapter, Story>;
  xaiLabels: string[];
  network: string[];
  distance: string;
  projectLinks: string[];
  photos: Record<keyof typeof gallery, [string, string, string]>;
  view: string;
  close: string;
  hidden: string;
  back: string;
  invite: [string, string];
  message: string;
};
export const content: Record<Lang, Content> = {
  en: {
    role: "Aspiring Researcher",
    intro:
      "I’m an IT student exploring how AI finds patterns and what happens when it learns the wrong ones.",
    topics: ["Optimization", "Explainable AI", "Language"],
    research: "Research",
    explore: "Explore my research",
    scroll: "Scroll to explore",
    jump: "Skip to research",
    contact: "Contact",
    figure: "Figure",
    curves: ["Trefoil knot", "Interference waves", "Lissajous curve"],
    prev: "Previous figure",
    next: "Next figure",
    menu: "Navigation",
    language: "Language",
    heading: "Research journey",
    subheading: "From a question to a testable experiment.",
    chapters: {
      nco: {
        title: "Learning to find a route",
        tag: "NCO / GNN-guided TSP Solver · Personal study",
        question:
          "Can a graph neural\u00a0network plan a shorter route than a simple rule that favors short edges?",
        body: "I compared two ways to rank edges across 100 traveling salesman problems with 20 stops each. I built tours from both rankings and used the same local search method, 2-opt, to refine them.",
        finding:
          "After 2-opt, the tours were on average **2.68%** longer than the LKH-3 reference with distance ranking and **3.06%** longer with a graph convolutional network (GCN). The simpler rule produced shorter routes in this test.",
        caption:
          "Illustrative 20-stop tour. Bars show the mean gap to LKH-3 after 2-opt. Source: GNN-TSP, report M5.",
        description: "Illustration of a closed path through 20 stops.",
      },
      xai: {
        title: "Color or shape?",
        tag: "XAI / Shortcut Learning · Personal study",
        question:
          "If I change only the color of a digit, will a classifier change its prediction?",
        body: "I ran 33 trials on Colored MNIST. As I increased the training color–label correlation from 0.50 to 0.95, accuracy on data matching the training distribution rose from 97.97% to 98.77%.",
        finding:
          "When I reversed the color pattern at test time, accuracy fell from **97.85% to 85.40%**. High accuracy under familiar conditions can hide a reliance on color.",
        caption:
          "ERM CNN accuracy by training correlation (p). The digits illustrate a color swap. Source: Colored MNIST experiment report.",
        description:
          "Accuracy under three test conditions as the training correlation changes.",
      },
      nlp: {
        title: "Searching medical texts",
        tag: "NLP / VTM-MEC · In progress",
        question:
          "How could multiple AI specialists work together to search Vietnamese traditional medicine texts?",
        body: "In this course project, our team is exploring how retrieval-augmented generation (RAG) can help specialists draw on relevant passages when answering a question.",
        finding:
          "I coordinate the team, review and clean source material, lead RAG development, integrate components and run experiments.",
        caption:
          "VTM-MEC · Conceptual illustration of retrieval and collaboration between specialists.",
        description:
          "Documents connect through retrieval to multiple AI specialists.",
      },
      fieldmate: {
        title: "FieldMate",
        tag: "NASA Space Apps Challenge 2026 · Local top 12, Ho Chi Minh City",
        question:
          "What does a farmer need to see before deciding what to plant next?",
        body: "I worked with my team to design a mobile workflow for crop rotation and weather-related decisions. I proposed NASA data sources and ways to combine satellite observations with local measurements.",
        finding:
          "I coordinated the team, produced the demo video and prepared our submission materials.",
        caption:
          "FieldMate · Crop planning, field tasks and plant health in one mobile workflow.",
        description:
          "Five FieldMate screens for managing field tasks, ranking crops and monitoring plant health.",
      },
      sciread: {
        title: "SciRead",
        tag: "Personal project · Windows",
        question:
          "When a paper gets difficult, I want to translate a paragraph or ask a question without losing my place.",
        body: "Inspired by another reading tool, I designed a bilingual reader that keeps a local library, an original PDF and AI-assisted explanations within reach.",
        finding:
          "I defined the requirements, reading flow and system architecture. AI assisted with most of the coding. I test the app during my own reading sessions and refine it as I go.",
        caption:
          "SciRead · AI questions alongside the bilingual reader. Document details are masked for privacy.",
        description:
          "SciRead with the translation, PDF and AI question panel side by side. Document details are masked.",
      },
    },
    xaiLabels: ["Matched", "Balanced", "Reversed"],
    network: ["Documents", "Retrieval", "Specialists"],
    distance: "Distance",
    projectLinks: ["Watch demo", "Submission", "GitHub"],
    photos: {
      fieldmate: [
        "Five screens from the FieldMate app",
        "Presenting FieldMate at the local event",
        "Our team at NASA Space Apps",
      ],
      sciread: [
        "Bilingual reader with the original PDF alongside the translation",
        "AI question panel next to the reader",
        "Local library with reading progress",
      ],
    },
    view: "View image",
    close: "Close",
    hidden: "Document details hidden for privacy.",
    back: "Back to top",
    invite: ["What should we ", "explore next?"],
    message:
      "I’m looking to join a lab as a research assistant. If our interests overlap, I’d love to hear about your work. I’m also open to software internships and collaborations.",
  },
  vi: {
    role: "Aspiring Researcher",
    intro:
      "Mình là sinh viên Công nghệ thông tin, đang tìm hiểu cách AI nhận ra quy luật và điều gì xảy ra khi nó học nhầm quy luật.",
    topics: ["Tối ưu tổ hợp", "Giải thích AI", "Ngôn ngữ"],
    research: "Nghiên cứu",
    explore: "Khám phá nghiên cứu",
    scroll: "Cuộn để khám phá",
    jump: "Đến phần nghiên cứu",
    contact: "Liên hệ",
    figure: "Hình",
    curves: ["Nút ba lá", "Sóng giao thoa", "Đường Lissajous"],
    prev: "Hình trước",
    next: "Hình tiếp theo",
    menu: "Điều hướng",
    language: "Ngôn ngữ",
    heading: "Hành trình nghiên cứu",
    subheading: "Từ một câu hỏi đến một thí nghiệm có thể kiểm chứng.",
    chapters: {
      nco: {
        title: "Học cách tìm đường",
        tag: "NCO / GNN-guided TSP Solver · Dự án cá nhân",
        question:
          "Liệu mạng nơ-ron đồ\u00a0thị có chọn đường tốt hơn quy\u00a0tắc ưu\u00a0tiên cạnh ngắn?",
        body: "Mình thử hai cách xếp hạng cạnh trên 100 bài toán, mỗi bài gồm 20 điểm. Sau khi tạo đường đi, mình dùng cùng một bước cải thiện lộ trình (2-opt) cho cả hai cách.",
        finding:
          "Sau 2-opt, đường đi dài hơn lời giải tham chiếu LKH-3 trung bình **2,68%** khi ưu tiên cạnh ngắn và **3,06%** khi dùng mạng tích chập đồ thị (GCN). Trong lần thử này, cách đơn giản vẫn cho đường đi ngắn hơn.",
        caption:
          "Minh họa đường đi qua 20 điểm. Các thanh thể hiện độ lệch trung bình so với LKH-3 sau 2-opt theo báo cáo M5 của GNN-TSP.",
        description: "Minh họa đường đi khép kín qua 20 điểm.",
      },
      xai: {
        title: "Màu sắc hay hình dạng?",
        tag: "XAI / Shortcut Learning · Dự án cá nhân",
        question:
          "Nếu giữ nguyên nét\u00a0chữ\u00a0số và chỉ đổi màu, mô\u00a0hình có đổi câu trả\u00a0lời?",
        body: "Mình chạy 33 lượt thử nghiệm trên Colored MNIST. Khi tăng độ tương quan màu và nhãn trong lúc huấn luyện từ 0,50 lên 0,95, độ chính xác trên dữ liệu cùng phân phối tăng từ 97,97% lên 98,77%.",
        finding:
          "Khi đảo quy luật màu ở tập kiểm tra, độ chính xác lại giảm từ **97,85% xuống 85,40%**. Điểm cao trên dữ liệu quen thuộc có thể che giấu việc mô hình dựa vào màu để đoán nhãn.",
        caption:
          "Độ chính xác của ERM CNN theo tương quan màu và nhãn khi huấn luyện (p). Chữ số minh họa việc đổi màu. Nguồn từ báo cáo Colored MNIST.",
        description:
          "Độ chính xác ở ba tập kiểm tra theo tương quan huấn luyện.",
      },
      nlp: {
        title: "Tra cứu tri thức y học cổ truyền",
        tag: "NLP / VTM-MEC · Đang phát triển",
        question:
          "Nhiều chuyên\u00a0gia AI có\u00a0thể phối\u00a0hợp thế nào để tra\u00a0cứu kiến\u00a0thức y\u00a0học cổ\u00a0truyền Việt\u00a0Nam?",
        body: "Trong đồ án môn học, nhóm mình đang tìm hiểu cách kết hợp truy xuất tài liệu với sinh câu trả lời (RAG) trong hệ thống nhiều chuyên gia.",
        finding:
          "Mình điều phối nhóm, sàng lọc và làm sạch tài liệu, phụ trách phát triển RAG, tích hợp các thành phần và chạy thực nghiệm.",
        caption:
          "VTM-MEC · Minh họa khái niệm truy xuất và phối hợp nhiều chuyên gia.",
        description:
          "Tài liệu được kết nối với nhiều chuyên gia AI qua bước truy xuất.",
      },
      fieldmate: {
        title: "FieldMate",
        tag: "NASA Space Apps Challenge 2026 · Top 12 vòng Local TP.HCM",
        question:
          "Từ dữ liệu vệ tinh đến quyết định canh tác, người nông dân cần thấy điều gì trước tiên?",
        body: "Mình cùng nhóm thiết kế luồng sử dụng ứng dụng để hỗ trợ luân canh và theo dõi thời tiết. Mình đề xuất nguồn dữ liệu NASA và cách kết hợp với quan trắc địa phương.",
        finding:
          "Mình điều phối nhóm, thực hiện video demo và chuẩn bị hồ sơ dự thi.",
        caption:
          "FieldMate · Lập kế hoạch canh tác, quản lý công việc và theo dõi cây trồng trên điện thoại.",
        description:
          "Năm màn hình FieldMate về công việc hằng ngày, lựa chọn cây trồng và theo dõi sức khỏe cây.",
      },
      sciread: {
        title: "SciRead",
        tag: "Dự án cá nhân · Windows",
        question:
          "Mỗi lần gặp một đoạn khó trong bài báo, mình muốn đọc bản dịch và đặt câu hỏi ngay bên cạnh bản gốc.",
        body: "Lấy cảm hứng từ một công cụ đọc khác, mình thiết kế ứng dụng đọc song ngữ kết hợp thư viện cục bộ, trình đọc PDF và trợ lý AI.",
        finding:
          "Mình xác định yêu cầu, thiết kế luồng đọc và kiến trúc hệ thống. AI hỗ trợ phần lớn việc viết mã. Mình dùng thử và điều chỉnh ứng dụng theo từng buổi đọc.",
        caption:
          "SciRead · Hỏi đáp AI ngay cạnh trình đọc song ngữ. Thông tin tài liệu đã được che.",
        description:
          "Bản dịch, PDF và bảng hỏi đáp AI trong SciRead. Thông tin tài liệu đã được che.",
      },
    },
    xaiLabels: ["Cùng phân phối", "Màu cân bằng", "Màu đảo ngược"],
    network: ["Tài liệu", "Truy xuất", "Chuyên gia"],
    distance: "Khoảng cách",
    projectLinks: ["Xem demo", "Hồ sơ dự thi", "GitHub"],
    photos: {
      fieldmate: [
        "Năm màn hình ứng dụng FieldMate",
        "Thuyết trình FieldMate tại vòng Local",
        "Đội dự thi tại NASA Space Apps",
      ],
      sciread: [
        "Trình đọc song ngữ với PDF gốc bên cạnh bản dịch",
        "Bảng hỏi đáp AI cạnh trình đọc",
        "Thư viện cục bộ và tiến độ đọc",
      ],
    },
    view: "Xem ảnh",
    close: "Đóng",
    hidden: "Thông tin tài liệu đã được che.",
    back: "Về đầu trang",
    invite: ["Cùng tìm hiểu một ", "câu hỏi mới?"],
    message:
      "Mình muốn tham gia nhóm nghiên cứu hoặc phòng lab ở vị trí trợ lý nghiên cứu. Mình cũng sẵn sàng trao đổi về cơ hội thực tập trong ngành IT và hợp tác.",
  },
};
