// ============================================================
//  KẾT QUẢ THỰC TẾ — 20 dẫn chứng
//  Mỗi dẫn chứng = 1 ảnh chụp Google Maps (khung đỏ Top 3) + 2 ảnh đánh giá 5★ của khách thật.
//
//  CÁCH THÊM:
//  1. Bỏ ảnh vào thư mục  public/ket-qua/  , đặt tên theo số thứ tự:
//        01-map.jpg        ← ảnh chụp kết quả tìm kiếm "... gần đây" trên Google Maps
//        01-review-1.jpg   ← ảnh chụp đánh giá 5★ thứ nhất
//        01-review-2.jpg   ← ảnh chụp đánh giá 5★ thứ hai
//  2. Điền business (tên cửa hàng) và đổi  ready: true .
//  3. (Tuỳ chọn) chỉnh  highlight  để khung đỏ ôm đúng 3 cửa hàng đầu (đơn vị %, tính trên ảnh map).
//
//  Chỉ những mục ready: true mới hiện trên web. Hãy dùng ảnh chụp THẬT của khách hàng
//  (đã xin phép), che tên / ảnh đại diện người đánh giá nếu cần.
// ============================================================

export type Highlight = { top: number; left: number; width: number; height: number }

export type Case = {
  id: string
  industry: string
  keyword: string
  area: string
  business: string
  ready: boolean
  highlight?: Highlight
  /** Tự lấy theo id nếu để trống */
  mapImage?: string
  reviews?: [string, string]
}

/** Vùng mặc định của 3 kết quả đầu trên ảnh chụp Google Maps điện thoại */
export const defaultHighlight: Highlight = { top: 34, left: 2, width: 96, height: 58 }

export const cases: Case[] = [
  { id: '01', industry: 'Quán ăn', keyword: 'quán ăn gần đây', area: 'Quận 1, TP.HCM', business: '', ready: false },
  { id: '02', industry: 'Spa', keyword: 'spa gần đây', area: 'Quận 3, TP.HCM', business: '', ready: false },
  { id: '03', industry: 'Nail', keyword: 'tiệm nail gần đây', area: 'Bình Thạnh, TP.HCM', business: '', ready: false },
  { id: '04', industry: 'Nha khoa', keyword: 'nha khoa gần đây', area: 'Cầu Giấy, Hà Nội', business: '', ready: false },
  { id: '05', industry: 'Quán cà phê', keyword: 'cà phê gần đây', area: 'Hải Châu, Đà Nẵng', business: '', ready: false },
  { id: '06', industry: 'Quán ăn', keyword: 'quán lẩu gần đây', area: 'Đống Đa, Hà Nội', business: '', ready: false },
  { id: '07', industry: 'Spa', keyword: 'spa gội đầu gần đây', area: 'Phú Nhuận, TP.HCM', business: '', ready: false },
  { id: '08', industry: 'Nail', keyword: 'làm nail gần đây', area: 'Thủ Đức, TP.HCM', business: '', ready: false },
  { id: '09', industry: 'Nha khoa', keyword: 'niềng răng gần đây', area: 'Quận 10, TP.HCM', business: '', ready: false },
  { id: '10', industry: 'Salon tóc', keyword: 'cắt tóc gần đây', area: 'Tân Bình, TP.HCM', business: '', ready: false },
  { id: '11', industry: 'Quán ăn', keyword: 'quán nướng gần đây', area: 'Ninh Kiều, Cần Thơ', business: '', ready: false },
  { id: '12', industry: 'Spa', keyword: 'massage gần đây', area: 'Nha Trang, Khánh Hòa', business: '', ready: false },
  { id: '13', industry: 'Nail', keyword: 'nail mi gần đây', area: 'Hoàn Kiếm, Hà Nội', business: '', ready: false },
  { id: '14', industry: 'Nha khoa', keyword: 'trồng răng implant', area: 'Biên Hòa, Đồng Nai', business: '', ready: false },
  { id: '15', industry: 'Gym', keyword: 'phòng gym gần đây', area: 'Quận 7, TP.HCM', business: '', ready: false },
  { id: '16', industry: 'Quán cà phê', keyword: 'cafe làm việc gần đây', area: 'Thanh Xuân, Hà Nội', business: '', ready: false },
  { id: '17', industry: 'Quán ăn', keyword: 'cơm tấm gần đây', area: 'Gò Vấp, TP.HCM', business: '', ready: false },
  { id: '18', industry: 'Spa', keyword: 'spa trị mụn gần đây', area: 'Thủ Dầu Một, Bình Dương', business: '', ready: false },
  { id: '19', industry: 'Nha khoa', keyword: 'nha khoa trẻ em', area: 'Vũng Tàu, BR-VT', business: '', ready: false },
  { id: '20', industry: 'Khách sạn', keyword: 'khách sạn gần đây', area: 'Đà Lạt, Lâm Đồng', business: '', ready: false },
]

export const caseImages = (c: Case) => ({
  map: c.mapImage ?? `/ket-qua/${c.id}-map.jpg`,
  reviews: c.reviews ?? ([`/ket-qua/${c.id}-review-1.jpg`, `/ket-qua/${c.id}-review-2.jpg`] as [string, string]),
})
