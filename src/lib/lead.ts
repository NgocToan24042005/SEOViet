import { brand } from '@/data/content'

export type Lead = {
  name: string
  phone: string
  business: string
  plan: string
  website: string // ô bẫy chống spam
  page: string
}

/**
 * Gửi thông tin khách tới Google Apps Script (lưu vào Google Sheet).
 * Dùng Content-Type text/plain để trình duyệt không chặn (không cần CORS preflight).
 */
export async function sendLead(lead: Lead): Promise<boolean> {
  if (!brand.leadEndpoint) {
    console.warn('Chưa có link Google Apps Script: điền brand.leadEndpoint trong src/data/content.ts')
    return false
  }
  try {
    const res = await fetch(brand.leadEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(lead),
    })
    const data = (await res.json()) as { ok?: boolean }
    return data.ok === true
  } catch {
    return false
  }
}
