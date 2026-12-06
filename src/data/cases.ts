// ============================================================
//  KẾT QUẢ THỰC TẾ — dẫn chứng Top 3 Google Maps
//  Mỗi dẫn chứng = 1 ảnh tìm kiếm (khung đỏ Top 3) + 1–2 ảnh đánh giá 5★ của khách thật.
//
//  CÁCH THÊM:
//  1. Bỏ ảnh vào  public/ket-qua/  theo số thứ tự: 11-map.webp, 11-review-1.webp, 11-review-2.webp
//     (dùng .jpg cũng được — khi đó điền mapImage / reviews bằng đường dẫn .jpg)
//  2. Thêm 1 dòng vào danh sách bên dưới, đặt  ready: true .
//  3. highlight = vị trí khung đỏ (đơn vị %, tính trên ảnh map).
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
  /** Số ảnh đánh giá (mặc định 2) */
  reviewCount?: 1 | 2
  mapImage?: string
  reviews?: string[]
}

/** Vùng mặc định của 3 kết quả đầu */
export const defaultHighlight: Highlight = { top: 34, left: 2, width: 96, height: 58 }

export const cases: Case[] = [
  {
    id: '01', industry: 'Nha khoa', keyword: 'Nha khoa gần đây', area: 'An Khánh, Hà Nội',
    business: 'Nha Khoa Uy Tín An Khánh', ready: true,
    highlight: { top: 25.6, left: 7.4, width: 87, height: 44 },
  },
  {
    id: '02', industry: 'Spa', keyword: 'Spa Quận 12', area: 'Hà Nội',
    business: 'HANA SPA', ready: true,
    highlight: { top: 23.8, left: 3.1, width: 94, height: 62.5 },
  },
  {
    id: '03', industry: 'Nhà hàng', keyword: 'Nhà hàng tiệc cưới Tân Bình', area: 'Tân Bình, TP.HCM',
    business: 'Trung tâm Hội nghị Tiệc cưới Grand Palace', ready: true,
    highlight: { top: 42.2, left: 2, width: 77.7, height: 46.9 },
  },
  {
    id: '04', industry: 'Phòng khám', keyword: 'Phòng khám tai mũi họng Thủ Đức', area: 'Thủ Đức, TP.HCM',
    business: 'Phòng khám Tai Mũi Họng BS Lưu', ready: true,
    highlight: { top: 35, left: 5.4, width: 91.7, height: 60.3 },
  },
  {
    id: '05', industry: 'Gara ô tô', keyword: 'Sửa chữa ô tô Bình Thạnh', area: 'Hà Nội',
    business: 'Gara ôtô Thành An', ready: true,
    highlight: { top: 40.7, left: 2, width: 78.2, height: 50.6 },
  },
  {
    id: '06', industry: 'Homestay', keyword: 'Homestay Bình Thạnh', area: 'Bình Thạnh, TP.HCM',
    business: 'Bliss Homestay Bình Thạnh', ready: true,
    highlight: { top: 45.4, left: 1.9, width: 77, height: 43.9 },
  },
  {
    id: '07', industry: 'Vật liệu xây dựng', keyword: 'Cửa hàng vật liệu xây dựng Hóc Môn', area: 'Hóc Môn, TP.HCM',
    business: 'Cửa Hàng VLXD Anh Khoa', ready: true, reviewCount: 1,
    highlight: { top: 41.8, left: 1.9, width: 77, height: 47.4 },
  },
  {
    id: '08', industry: 'Giáo dục', keyword: 'IELTS Bình Thạnh', area: 'Bình Thạnh, TP.HCM',
    business: 'Trung Tâm IELTS The Tutors', ready: true,
    highlight: { top: 34.1, left: 4.9, width: 92.2, height: 46.7 },
  },
  {
    id: '09', industry: 'Gym', keyword: 'Phòng gym', area: 'Quốc Oai, Hà Nội',
    business: 'Winwin Gym Fitness Center', ready: true,
    highlight: { top: 33.8, left: 4.9, width: 92.2, height: 54.4 },
  },
  {
    id: '10', industry: 'Sửa laptop', keyword: 'Sửa laptop Gò Vấp', area: 'Gò Vấp, TP.HCM',
    business: 'Sửa Chữa Laptop 24h Gò Vấp', ready: true,
    highlight: { top: 39.6, left: 1, width: 78, height: 48.7 },
  },
]

export const caseImages = (c: Case) => ({
  map: c.mapImage ?? `/ket-qua/${c.id}-map.webp`,
  reviews:
    c.reviews ??
    Array.from({ length: c.reviewCount ?? 2 }, (_, i) => `/ket-qua/${c.id}-review-${i + 1}.webp`),
})
