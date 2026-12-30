import { profile } from "../content/portfolio";
import { words } from "./copy";
import { directions } from "./researchNotes";

type Pair = readonly [string, string];
type Row = { title: Pair; body: Pair; link?: string };
type Section = { name: Pair; top: number; rows: Row[] };

export const sections: Section[] = [
  {
    name: ["Education", "Học vấn"],
    top: 71,
    rows: [
      {
        title: [words.degree[0], words.degree[1]],
        body: [
          "VNUHCM University of Science, 2024–2028 (expected). My GPA is 9.0/10 (3.84/4.0). I received an academic scholarship for the first semester of 2024–25.",
          "Trường Đại học Khoa học tự nhiên, ĐHQG-HCM, khóa 2024–2028 (dự kiến). Điểm trung bình của mình là 9,0/10 (3,84/4,0). Mình nhận học bổng học tập học kỳ I năm học 2024–2025.",
        ],
      },
      {
        title: ["Competitions & English", "Thành tích và ngoại ngữ"],
        body: [
          "Second prize in Mastering IT at HCMUTE and in the Toetheline English Competition at HCMUS. English proficiency at VSTEP B2 (7.5/10).",
          "Giải Nhì Mastering IT tại HCMUTE và giải Nhì cuộc thi tiếng Anh Toetheline tại HCMUS. Tiếng Anh VSTEP B2 (7,5/10).",
        ],
      },
    ],
  },
  {
    name: ["Technical skills", "Kỹ năng kỹ thuật"],
    top: 184,
    rows: [
      {
        title: ["Programming", "Lập trình"],
        body: [
          "Python, C++, SQL, TypeScript, JavaScript, Dart.",
          "Python, C++, SQL, TypeScript, JavaScript, Dart.",
        ],
      },
      {
        title: ["Machine learning & optimization", "Học máy và tối ưu hóa"],
        body: [
          "PyTorch, scikit-learn, OpenCV, OR-Tools, LangGraph.",
          "PyTorch, scikit-learn, OpenCV, OR-Tools, LangGraph.",
        ],
      },
      {
        title: ["APIs & databases", "API và cơ sở dữ liệu"],
        body: [
          "FastAPI, PostgreSQL, Supabase, SQLite.",
          "FastAPI, PostgreSQL, Supabase, SQLite.",
        ],
      },
    ],
  },
  {
    name: ["AI research", "Nghiên cứu AI"],
    top: 259,
    rows: directions.map(({ id, title, question }) => ({
      title,
      body: question,
      link: "/research/#" + id,
    })),
  },
  {
    name: ["Projects", "Sản phẩm"],
    top: 347,
    rows: [
      {
        title: ["FieldMate", "FieldMate"],
        link: "/products/?case=fieldmate",
        body: [
          "Our team combined NASA observations and local data to compare three crop rotation plans. We placed in the top 12 of the Ho Chi Minh City round of NASA Space Apps 2026.",
          "Nhóm mình kết hợp dữ liệu NASA với quan trắc địa phương để so sánh ba phương án luân canh. Nhóm vào Top 12 vòng TP.HCM của NASA Space Apps 2026.",
        ],
      },
      {
        title: ["OptiPack", "OptiPack"],
        link: "/products/?case=optipack",
        body: [
          "I worked on measuring items from photos, finding a 3D packing arrangement and checking that every item fits and has support.",
          "Mình tham gia phát triển hệ thống đo vật từ ảnh, tìm cách xếp đồ trong thùng 3D và kiểm tra từng món có vừa và được đỡ chắc chắn hay không.",
        ],
      },
      {
        title: ["IMOVE", "IMOVE"],
        link: "/products/?case=imove",
        body: [
          "I led a team of four building a public transit planner. I designed how four agents share the work of planning, adapting routes, remembering preferences and answering questions.",
          "Mình dẫn dắt nhóm bốn người xây dựng công cụ tìm đường bằng phương tiện công cộng. Mình thiết kế cách bốn tác tử lập kế hoạch, điều chỉnh lộ trình, ghi nhớ sở thích và trả lời câu hỏi.",
        ],
      },
    ],
  },
  {
    name: ["Leadership & activities", "Hoạt động"],
    top: 597,
    rows: [
      {
        title: [
          "Class representative · 2024–present",
          "Phụ trách học tập của lớp · 2024 đến nay",
        ],
        body: [
          "I coordinate coursework and keep classmates and lecturers in touch at HCMUS.",
          "Mình điều phối việc học của lớp và kết nối các bạn với giảng viên tại HCMUS.",
        ],
      },
      {
        title: ["Thách Thức · 2025–2026", "Thách Thức · 2025–2026"],
        body: [
          "I helped organize an inter-university IT competition in Ho Chi Minh City with over 800 participants each year.",
          "Mình tham gia ban tổ chức cuộc thi học thuật công nghệ thông tin liên trường tại TP.HCM với hơn 800 thí sinh mỗi năm.",
        ],
      },
      {
        title: [
          "Summer camps & volunteering · 2024–2026",
          "Trại hè và tình nguyện · 2024–2026",
        ],
        body: [
          "I helped run community activities and science camps with the HCMUS Social Work Team and Quốc Học – Huế High School for the Gifted.",
          "Mình tham gia và hỗ trợ tổ chức các chiến dịch tình nguyện và trại hè khoa học cùng Đội Công tác xã hội HCMUS và Trường THPT chuyên Quốc Học – Huế.",
        ],
      },
    ],
  },
];

// The eight original link rectangles, in points from the top of the public PDF.
export const hotspots: [string, string, number, number, number][] = [
  ["Email", "mailto:" + profile.email, 239.5, 50, 107],
  ["GitHub", profile.github, 352.6, 50, 96],
  ["FieldMate · GitHub", profile.github + "/FieldMate", 327.5, 365.6, 40],
  [
    "FieldMate · Live",
    "https://field-mate-71055.web.app/?lang=en",
    376.3,
    365.6,
    23,
  ],
  ["OptiPack · GitHub", profile.github + "/OptiPack", 362.8, 441.6, 40],
  ["OptiPack · Live", "https://opti-pack-ten.vercel.app", 411.5, 441.6, 23],
  ["IMOVE · GitHub", profile.github + "/IMOVEV2", 308.6, 517.7, 40],
  ["IMOVE · Live", "https://imove-beta.vercel.app", 357.4, 517.7, 23],
];
