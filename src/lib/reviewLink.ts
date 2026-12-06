export type ReviewLinkResult =
  | { kind: 'empty' }
  | { kind: 'review'; url: string } // mở thẳng khung viết đánh giá
  | { kind: 'listing'; url: string } // mở trang cửa hàng, khách bấm thêm "Viết bài đánh giá"
  | { kind: 'address'; searchUrl: string } // mới là địa chỉ / tên, chưa phải link
  | { kind: 'invalid' }

const PLACE_ID = /^ChIJ[\w-]{10,}$/

/** Phân tích nội dung khách nhập: link đánh giá, link Google Maps, Place ID hay địa chỉ. */
export function parseReviewInput(raw: string): ReviewLinkResult {
  const input = raw.trim()
  if (!input) return { kind: 'empty' }

  if (PLACE_ID.test(input)) {
    return { kind: 'review', url: `https://search.google.com/local/writereview?placeid=${input}` }
  }

  let url: URL
  try {
    url = new URL(/^https?:\/\//i.test(input) ? input : `https://${input}`)
  } catch {
    return { kind: 'address', searchUrl: mapsSearch(input) }
  }

  const host = url.hostname.replace(/^www\./, '')
  const looksLikeUrl = host.includes('.') && !/\s/.test(input)
  if (!looksLikeUrl) return { kind: 'address', searchUrl: mapsSearch(input) }

  const placeId = url.searchParams.get('placeid') || url.searchParams.get('place_id')
  if (placeId && PLACE_ID.test(placeId)) {
    return { kind: 'review', url: `https://search.google.com/local/writereview?placeid=${placeId}` }
  }

  // Link "Xin đánh giá" từ Google Business Profile: g.page/r/XXXX/review
  if (host === 'g.page' && /^\/r\/[\w-]+\/review\/?$/.test(url.pathname)) {
    return { kind: 'review', url: url.toString() }
  }
  if (host === 'search.google.com' && url.pathname.startsWith('/local/writereview')) {
    return { kind: 'review', url: url.toString() }
  }

  const isMaps =
    host === 'maps.app.goo.gl' ||
    host === 'goo.gl' ||
    host === 'g.page' ||
    host === 'g.co' ||
    /(^|\.)google\.[a-z.]+$/.test(host) && (url.pathname.startsWith('/maps') || host.startsWith('maps.'))
  if (isMaps) return { kind: 'listing', url: url.toString() }

  return { kind: 'invalid' }
}

function mapsSearch(q: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`
}
