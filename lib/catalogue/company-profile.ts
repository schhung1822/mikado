import type { PhotoRef } from "./types";

/** Nội dung trang đôi "Giới thiệu công ty & Ban lãnh đạo". */
export const companyProfile = {
  eyebrow: "Giới thiệu công ty",
  title: "Khái quát MIKADO-MT",
  lead: "Mikado chính thức triển khai xây dựng nhà máy Mikado-MT đầu tiên tại khu công nghiệp Phú Bài, đánh dấu bước tiến chiến lược tại thị trường miền Trung. Từng bước xây dựng nền tảng sản xuất vật liệu hoàn thiện bằng nguồn lực trong nước.",
  /** Mốc năm đặt cạnh câu dẫn (lấy từ chính câu dẫn: nhà máy triển khai năm 2020). */
  founded: { value: "2020", label: "Năm khởi đầu" },
  image: {
    src: "/images/daychuyen.jpg",
    alt: "Dây chuyền sản xuất tại nhà máy MIKADO-MT",
    focal: "52% 50%",
    fit: "cover",
  } satisfies PhotoRef,
  /** Tiêu đề của nhóm số liệu đặt trên ảnh (mép dưới). */
  performanceTitle: "Dấu ấn vận hành năm 2024",
  director: {
    eyebrow: "Giám đốc MIKADO-MT",
    name: "Trần Mạnh Hùng",
    role: "Giám đốc kiêm Người đại diện theo pháp luật",
    photo: {
      src: "/images/tranmanhung.jpg",
      alt: "Chân dung Giám đốc Trần Mạnh Hùng",
      focal: "50% 50%",
      fit: "cover",
    } satisfies PhotoRef,
    introduction:
      "Ông Trần Mạnh Hùng đảm nhiệm vai trò Giám đốc từ khi doanh nghiệp đi vào hoạt động vào tháng 7/2020, trực tiếp điều hành Nhà máy gạch men Mikado Huế tại KCN Phú Bài, TP. Huế.",
    management:
      "Dưới sự điều hành của ông, doanh nghiệp tập trung tối ưu nguồn nguyên liệu và nhân lực địa phương, đồng thời đầu tư đồng bộ nhà xưởng, kho bãi và hệ thống kỹ thuật nhằm nâng cao năng lực cạnh tranh.",
  },
  /** Mỗi số liệu tách thành: từ ước lượng (`prefix`), con số (`value`, in lớn) và đơn vị (`unit`). */
  performance: [
    { prefix: "Hơn", value: "2,6", unit: "triệu m²", label: "Sản lượng gạch" },
    { prefix: "Trên", value: "286", unit: "tỷ đồng", label: "Doanh thu" },
    { prefix: "Gần", value: "9", unit: "triệu đồng", label: "Thu nhập bình quân/người/tháng" },
  ],
};

/** Nội dung trang 05 tạm thay cho trang Ban lãnh đạo. */
export const brandOverview = {
  eyebrow: "Các nhãn hiệu",
  title: "MIKADO-MT",
  introduction:
    "MIKADO-MT sở hữu tiềm lực phát triển mạnh mẽ với 12 nhãn hiệu hoạt động ổn định, thị trường trải dài trên toàn quốc, đồng thời duy trì nguồn cung ứng cho các công trình xây dựng một cách liên tục, đồng bộ và hiệu quả.",
  image: {
    src: "/images/brand-Photoroom.png",
    alt: "Hệ thống các nhãn hiệu thuộc MIKADO-MT",
    fit: "contain",
  } satisfies PhotoRef,
  closing:
    "Nhờ không ngừng nâng cao chất lượng, các nhãn hiệu của Mikado-MT ngày càng được thị trường trong và ngoài nước ưa chuộng và được kì vọng sẽ tiếp tục tăng trưởng mạnh mẽ, mở rộng thị trường trong các năm tiếp theo.",
};

export interface Leader {
  name: string;
  role: string;
  /** Ảnh chân dung (tỷ lệ 3 : 4, cắt theo `focal`). Chưa có thì hiện khung trống. */
  photo?: PhotoRef;
}

export const leadership = {
  eyebrow: "Ban lãnh đạo",
  title: "Ban lãnh đạo",
  lead: "MIKADO-MT sở hữu tiềm lực phát triển mạnh mẽ với 12 nhãn hiệu hoạt động ổn định, thị trường trải dài trên toàn quốc, đồng thời duy trì nguồn cung ứng cho các công trình xây dựng một cách liên tục, đồng bộ và hiệu quả.",
  /** Tên và chức danh là CHỖ GIỮ CHỖ (Nguyễn Văn A/B/C), không phải người thật. */
  leaders: [
    {
      name: "Nguyễn Văn A",
      role: "Chủ tịch HĐQT",
      photo: { src: "/images/nen.jpg", alt: "Chân dung Chủ tịch HĐQT", focal: "50% 22%", fit: "cover" },
    },
    {
      name: "Nguyễn Văn B",
      role: "Tổng giám đốc",
      photo: { src: "/images/nen.jpg", alt: "Chân dung Tổng giám đốc", focal: "50% 20%", fit: "cover" },
    },
    {
      name: "Nguyễn Văn C",
      role: "Thành viên HĐQT",
      photo: { src: "/images/nen.jpg", alt: "Chân dung Thành viên HĐQT", focal: "50% 20%", fit: "cover" },
    },
  ] satisfies Leader[],
  /** Thông điệp từ ban lãnh đạo (tạm). Để "" thì khối ẩn. */
  message: {
    quote: "Nhờ không ngừng nâng cao chất lượng, các nhãn hiệu của Mikado ngày càng được thị trường trong và ngoài nước ưa chuộng và được kì vọng sẽ tiếp tục tăng trưởng mạnh mẽ, mở rộng thị trường trong các năm tiếp theo.",
    by: "Ban lãnh đạo",
  },
  priorities: [
    {
      title: "Chất lượng",
      text: "Duy trì định hướng nâng cao chất lượng sản phẩm trong toàn hệ thống.",
    },
    {
      title: "Cung ứng đồng bộ",
      text: "Bảo đảm nguồn cung liên tục và hiệu quả cho các công trình xây dựng.",
    },
    {
      title: "Mở rộng thị trường",
      text: "Củng cố thị trường trong nước và phát triển hiện diện quốc tế.",
    },
  ],
};
