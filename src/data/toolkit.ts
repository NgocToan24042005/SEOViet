// ============================================================
//  BỘ CÔNG CỤ THU THẬP ĐÁNH GIÁ GOOGLE (quà tặng)
//  {ten_khach}, {ten_cua_hang}, {link} sẽ được tự điền từ ô nhập phía trên
// ============================================================

export type Template = { title: string; when: string; text: string }

export const requestTemplates: Template[] = [
  {
    title: 'Tin nhắn Zalo / SMS sau khi phục vụ',
    when: 'Gửi trong vòng 24 giờ sau khi khách dùng dịch vụ',
    text:
      'Chào anh/chị {ten_khach}, cảm ơn anh/chị đã ghé {ten_cua_hang} hôm nay ạ. ' +
      'Nếu có chút thời gian, anh/chị chia sẻ cảm nhận thật của mình trên Google giúp em nhé — ' +
      'mọi góp ý đều giúp tiệm phục vụ tốt hơn: {link}\nEm cảm ơn anh/chị!',
  },
  {
    title: 'Lời mời trực tiếp tại quầy',
    when: 'Nhân viên nói khi khách thanh toán, kèm chỉ vào mã QR',
    text:
      'Dạ em cảm ơn anh/chị đã ủng hộ {ten_cua_hang}. Nếu tiện, anh/chị quét mã này ' +
      'để lại vài dòng nhận xét trên Google giúp tiệm nha — khen hay góp ý tụi em đều trân trọng ạ.',
  },
  {
    title: 'Nhắc nhẹ sau 3 ngày',
    when: 'Chỉ gửi 1 lần nếu khách chưa phản hồi tin đầu',
    text:
      'Dạ em chào anh/chị {ten_khach}, em bên {ten_cua_hang}. Không biết anh/chị dùng dịch vụ ' +
      'hôm trước thấy thế nào ạ? Nếu anh/chị có 1 phút, nhận xét của anh/chị trên Google ' +
      'sẽ giúp khách khác dễ chọn hơn: {link}\nChúc anh/chị một ngày vui!',
  },
  {
    title: 'Cho khách đặt hàng / đặt lịch online',
    when: 'Gửi kèm tin xác nhận đơn đã giao hoặc lịch hẹn đã xong',
    text:
      'Cảm ơn anh/chị {ten_khach} đã tin chọn {ten_cua_hang}! Anh/chị đánh giá trải nghiệm lần này ' +
      'trên Google giúp em ở đây nhé: {link}\nNếu có điều gì chưa hài lòng, anh/chị nhắn trực tiếp ' +
      'để em hỗ trợ ngay ạ.',
  },
]

export const positiveReplies: Template[] = [
  {
    title: 'Cảm ơn chung',
    when: 'Đánh giá 5 sao, nội dung ngắn',
    text:
      'Cảm ơn anh/chị {ten_khach} đã dành thời gian đánh giá {ten_cua_hang}! ' +
      'Rất vui vì anh/chị hài lòng. Hẹn gặp lại anh/chị trong lần ghé tiếp theo ạ.',
  },
  {
    title: 'Nhắc lại điểm khách khen',
    when: 'Khách khen cụ thể món ăn, dịch vụ, nhân viên',
    text:
      'Dạ cảm ơn anh/chị {ten_khach} nhiều ạ! Tụi em sẽ chuyển lời khen tới cả đội — ' +
      'được anh/chị ghi nhận [điều khách khen] là động lực rất lớn. ' +
      '{ten_cua_hang} luôn sẵn sàng đón anh/chị quay lại!',
  },
  {
    title: 'Khách quen',
    when: 'Khách đã ghé nhiều lần',
    text:
      'Cảm ơn anh/chị {ten_khach} đã luôn đồng hành cùng {ten_cua_hang}! ' +
      'Có những khách hàng thân thiết như anh/chị là niềm vui của cả tiệm. Hẹn gặp anh/chị sớm ạ.',
  },
]

export const negativeReplies: Template[] = [
  {
    title: 'Phục vụ chậm / chờ lâu',
    when: 'Trả lời trong 24 giờ, lịch sự, không đổ lỗi',
    text:
      'Dạ {ten_cua_hang} thành thật xin lỗi anh/chị {ten_khach} vì phải chờ lâu hôm đó. ' +
      'Tụi em đã rà soát lại cách sắp xếp ca giờ cao điểm. Mong anh/chị cho tiệm cơ hội ' +
      'phục vụ tốt hơn — anh/chị nhắn số {so_dien_thoai} để em hỗ trợ trực tiếp ạ.',
  },
  {
    title: 'Chất lượng chưa như mong đợi',
    when: 'Ghi nhận cụ thể, mời liên hệ riêng để giải quyết',
    text:
      'Cảm ơn anh/chị {ten_khach} đã thẳng thắn góp ý. {ten_cua_hang} rất tiếc vì [vấn đề] ' +
      'chưa làm anh/chị hài lòng. Tụi em muốn tìm hiểu kỹ hơn để khắc phục — anh/chị vui lòng ' +
      'liên hệ {so_dien_thoai}, quản lý sẽ trực tiếp xử lý cho anh/chị ạ.',
  },
  {
    title: 'Đánh giá không phải khách thật',
    when: 'Trả lời ngắn, bình tĩnh; đồng thời báo cáo vi phạm lên Google',
    text:
      'Chào anh/chị, {ten_cua_hang} chưa tìm thấy thông tin giao dịch tương ứng với đánh giá này. ' +
      'Nếu anh/chị đã sử dụng dịch vụ, vui lòng liên hệ {so_dien_thoai} để tụi em kiểm tra ' +
      'và hỗ trợ ngay ạ.',
  },
]

export const processSteps = [
  {
    title: 'Lấy link đánh giá chính chủ',
    text: 'Vào Google Business Profile → "Xin đánh giá" (Ask for reviews) → copy link. Link này mở thẳng khung viết đánh giá.',
  },
  {
    title: 'Đặt mã QR ở điểm chạm',
    text: 'Quầy thanh toán, bàn ăn, gương, hóa đơn, túi hàng — nơi khách đang rảnh tay và vừa trải nghiệm xong.',
  },
  {
    title: 'Hỏi đúng thời điểm',
    text: 'Ngay khi khách vừa dùng xong dịch vụ. Hỏi mọi khách như nhau, không chỉ chọn khách vui vẻ.',
  },
  {
    title: 'Nhắn tin trong 24 giờ',
    text: 'Gửi mẫu tin nhắn kèm link. Chỉ nhắc lại tối đa 1 lần, không làm phiền khách.',
  },
  {
    title: 'Trả lời mọi đánh giá',
    text: 'Phản hồi cả khen lẫn chê trong 24–48 giờ. Khách mới đọc cách bạn trả lời để quyết định có ghé hay không.',
  },
]

export const doNots = [
  'Không tặng quà, giảm giá để đổi lấy đánh giá',
  'Không tự viết, mua, hay nhờ người quen viết đánh giá',
  'Không để nhân viên đánh giá cho chính cửa hàng',
  'Không chỉ xin đánh giá từ khách bạn đoán sẽ khen',
]
