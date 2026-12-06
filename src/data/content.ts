// ============================================================
//  NỘI DUNG TRANG — sửa chữ, giá, số điện thoại ở file này
// ============================================================

export const brand = {
  name: 'SEOViet',
  phone: '0394789888',
  phoneDisplay: '0394 789 888',
  zalo: 'https://zalo.me/0394789888',
  // Link ứng dụng web Google Apps Script (kết thúc bằng /exec) để lưu khách vào Google Sheet
  leadEndpoint: '',
}

export const nav = [
  { label: 'Dịch vụ', href: '#dich-vu' },
  { label: 'Bảng giá', href: '#bang-gia' },
  { label: 'Quy trình', href: '#quy-trinh' },
  { label: 'Quà tặng', href: '#qua-tang' },
  { label: 'Hỏi đáp', href: '#hoi-dap' },
]

export const heroPoints = [
  { value: '7–14 ngày', label: 'Tạo và xác minh hồ sơ' },
  { value: 'Hằng tháng', label: 'Báo cáo lượt xem, cuộc gọi' },
  { value: '100%', label: 'Đánh giá từ khách thật' },
]

export const reasons = [
  {
    title: 'Khách tìm "gần đây" mỗi ngày',
    text: 'Người dùng gõ "quán cà phê gần đây", "spa gần tôi". Hồ sơ đầy đủ, đúng danh mục sẽ được Google ưu tiên hiển thị.',
  },
  {
    title: 'Gọi điện, chỉ đường chỉ một chạm',
    text: 'Khách thấy giờ mở cửa, số điện thoại, đường đi ngay trên bản đồ — không cần vào website.',
  },
  {
    title: 'Niềm tin đến từ đánh giá thật',
    text: 'Đánh giá thật, được chủ quán trả lời chu đáo, là lý do khách chọn bạn thay vì cửa hàng bên cạnh.',
  },
]

export const services = [
  {
    icon: 'MapPinPlus',
    title: 'Tạo & xác minh Google Maps',
    text: 'Đăng ký hồ sơ doanh nghiệp, chọn đúng danh mục, hỗ trợ xác minh bằng video theo yêu cầu của Google.',
  },
  {
    icon: 'TrendingUp',
    title: 'Tối ưu SEO Maps',
    text: 'Chuẩn hóa tên, mô tả, dịch vụ, sản phẩm, giờ mở cửa và từ khóa để lên top khu vực.',
  },
  {
    icon: 'QrCode',
    title: 'Bộ QR & thẻ NFC xin đánh giá',
    text: 'Standee QR đặt tại quầy, thẻ chạm NFC — khách hài lòng để lại đánh giá chỉ trong 10 giây.',
  },
  {
    icon: 'MessageSquareReply',
    title: 'Trả lời đánh giá thay chủ',
    text: 'Phản hồi mọi đánh giá khéo léo, đúng giọng thương hiệu, xử lý khéo các đánh giá tiêu cực.',
  },
  {
    icon: 'Camera',
    title: 'Ảnh & bài đăng định kỳ',
    text: 'Chụp ảnh không gian, sản phẩm; đăng bài khuyến mãi, sự kiện để hồ sơ luôn "sống".',
  },
  {
    icon: 'ShieldCheck',
    title: 'Xử lý sự cố hồ sơ',
    text: 'Hồ sơ bị tạm ngưng, trùng địa điểm, bị sửa sai thông tin, đánh giá vi phạm — khiếu nại đúng quy trình Google.',
  },
]

export type Plan = {
  name: string
  price: string
  /** số tiền để chạy hiệu ứng đếm; bỏ trống nếu là "Liên hệ" */
  amount?: number
  unit: string
  desc: string
  features: string[]
  /** Quà tặng hiển thị nổi bật trên thẻ gói */
  gift?: { count: string; label: string }
  popular?: boolean
  cta: string
}

// Giá tham khảo — chỉnh lại theo giá thực tế của bạn
export const plans: Plan[] = [
  {
    name: 'Khởi đầu',
    price: '999.000đ',
    amount: 999000,
    unit: '/ trọn gói',
    desc: 'Cửa hàng mới, chưa có Google Maps.',
    gift: { count: '50', label: 'lời mời đánh giá gửi tới khách thật' },
    features: [
      'Tạo & xác minh 1 hồ sơ',
      'Điền đầy đủ thông tin, danh mục',
      'Đăng 10 ảnh đầu tiên',
      'Hướng dẫn tự quản lý trên điện thoại',
    ],
    cta: 'Chọn gói Khởi đầu',
  },
  {
    name: 'Tăng trưởng',
    price: '1.699.000đ',
    amount: 1699000,
    unit: '/ trọn gói',
    desc: 'Muốn lên top khu vực và có thêm khách.',
    gift: { count: '100', label: 'lời mời đánh giá gửi tới khách thật' },
    features: [
      'Tối ưu SEO Maps theo từ khóa',
      '4 bài đăng / tháng',
      'Trả lời toàn bộ đánh giá',
      '1 standee QR xin đánh giá',
      'Báo cáo hằng tháng',
    ],
    popular: true,
    cta: 'Chọn gói Tăng trưởng',
  },
  {
    name: 'Chuyên nghiệp',
    price: '7.699.000đ',
    amount: 7699000,
    unit: '/ trọn gói',
    desc: 'Cạnh tranh mạnh, cần hình ảnh chỉn chu.',
    gift: { count: '500', label: 'lời mời đánh giá gửi tới khách thật' },
    features: [
      'Tất cả quyền lợi gói Tăng trưởng',
      '8 bài đăng / tháng',
      '5 thẻ NFC + 2 standee QR',
      'Chụp ảnh chuyên nghiệp mỗi quý',
      'Theo dõi thứ hạng 10 từ khóa',
    ],
    cta: 'Chọn gói Chuyên nghiệp',
  },
  {
    name: 'Chuỗi cửa hàng',
    price: 'Liên hệ',
    unit: '',
    desc: 'Nhiều chi nhánh, nhiều tỉnh thành.',
    gift: { count: '1.000', label: 'lời mời đánh giá gửi tới khách thật' },
    features: [
      'Quản lý tập trung nhiều hồ sơ',
      'Đồng bộ thông tin toàn chuỗi',
      'Báo cáo theo từng chi nhánh',
      'Người phụ trách riêng',
    ],
    cta: 'Nhận báo giá',
  },
]

export const steps = [
  { title: 'Tư vấn & khảo sát', text: 'Kiểm tra hồ sơ hiện tại, đối thủ quanh khu vực và từ khóa khách hay tìm.' },
  { title: 'Lên kế hoạch', text: 'Đề xuất gói phù hợp, danh sách việc cần làm và mốc thời gian rõ ràng.' },
  { title: 'Triển khai', text: 'Tạo/tối ưu hồ sơ, đăng ảnh, bài viết, đặt bộ QR xin đánh giá tại cửa hàng.' },
  { title: 'Báo cáo & tối ưu', text: 'Gửi báo cáo lượt xem, cuộc gọi, chỉ đường mỗi tháng và điều chỉnh tiếp.' },
]

export const industries = [
  'Nhà hàng', 'Quán cà phê', 'Spa & thẩm mỹ', 'Khách sạn, homestay',
  'Phòng khám, nha khoa', 'Showroom', 'Garage ô tô', 'Trung tâm đào tạo',
  'Cửa hàng bán lẻ', 'Văn phòng bất động sản',
]

export const faqs = [
  {
    q: 'Bao lâu thì hồ sơ Google Maps được xác minh?',
    a: 'Thường từ 7 đến 14 ngày, tùy hình thức xác minh Google yêu cầu (video, gọi điện hoặc thư). Chúng tôi hướng dẫn và làm cùng bạn từng bước.',
  },
  {
    q: 'Có cam kết lên top 1 không?',
    a: 'Không ai có thể cam kết vị trí cố định vì Google tự xếp hạng theo khoảng cách, mức độ liên quan và độ uy tín. Chúng tôi cam kết làm đúng và đủ các yếu tố giúp bạn lên cao nhất có thể, có báo cáo minh bạch.',
  },
  {
    q: 'SEOViet có bán đánh giá 5 sao không?',
    a: 'Không. Đánh giá ảo vi phạm chính sách Google và có thể khiến hồ sơ bị xóa đánh giá hoặc tạm ngưng. Chúng tôi giúp bạn có đánh giá thật từ chính khách hàng bằng QR, thẻ NFC và quy trình chăm sóc sau bán.',
  },
  {
    q: 'Bị đánh giá xấu, không đúng sự thật thì xử lý sao?',
    a: 'Chúng tôi trả lời đánh giá một cách chuyên nghiệp và gửi báo cáo vi phạm lên Google nếu đánh giá đó vi phạm chính sách (spam, xúc phạm, không phải khách thật).',
  },
  {
    q: 'Tôi có cần đưa mật khẩu Gmail không?',
    a: 'Không. Bạn chỉ cần thêm SEOViet làm người quản lý hồ sơ. Bạn luôn là chủ sở hữu và có thể gỡ quyền bất cứ lúc nào.',
  },
  {
    q: 'Thanh toán như thế nào?',
    a: 'Gói trọn gói thanh toán 50% khi bắt đầu, 50% khi hoàn thành. Tất cả các gói đều tính trọn gói, không thu phí hằng tháng.',
  },
]
