import QRCode from 'qrcode'

const BLUE = '#1a56e8'
const INK = '#0b1b3a'

/** Vẽ thẻ standee "Quét mã đánh giá" (1200×1600) lên canvas. */
export async function drawReviewCard(canvas: HTMLCanvasElement, opts: { url: string; name: string }) {
  await Promise.all([
    document.fonts.load('800 80px "Be Vietnam Pro"'),
    document.fonts.load('500 40px "Be Vietnam Pro"'),
  ])

  const W = 1200
  const H = 1600
  canvas.width = W
  canvas.height = H
  const ctx = canvas.getContext('2d')!
  const font = (w: number, s: number) => `${w} ${s}px "Be Vietnam Pro", system-ui, sans-serif`

  // Nền
  ctx.fillStyle = '#ffffff'
  ctx.fillRect(0, 0, W, H)
  ctx.fillStyle = BLUE
  roundRect(ctx, 0, 0, W, 520, 0)
  ctx.fill()

  // Sao
  ctx.fillStyle = '#fcd34d'
  for (let i = 0; i < 5; i++) star(ctx, W / 2 - 220 + i * 110, 130, 42)

  // Tiêu đề
  ctx.textAlign = 'center'
  ctx.fillStyle = '#ffffff'
  ctx.font = font(800, 76)
  ctx.fillText('Chia sẻ cảm nhận', W / 2, 290)
  ctx.fillText('của bạn trên Google', W / 2, 380)
  ctx.font = font(500, 38)
  ctx.globalAlpha = 0.85
  ctx.fillText('Mỗi góp ý giúp chúng tôi phục vụ tốt hơn', W / 2, 455)
  ctx.globalAlpha = 1

  // QR
  const size = 640
  const qr = document.createElement('canvas')
  await QRCode.toCanvas(qr, opts.url, { width: size, margin: 1, errorCorrectionLevel: 'M', color: { dark: INK } })
  const qx = (W - size - 80) / 2
  const qy = 600
  ctx.fillStyle = '#ffffff'
  ctx.strokeStyle = '#d9e8ff'
  ctx.lineWidth = 6
  roundRect(ctx, qx, qy, size + 80, size + 80, 48)
  ctx.fill()
  ctx.stroke()
  ctx.drawImage(qr, qx + 40, qy + 40, size, size)

  // Tên cửa hàng
  ctx.fillStyle = INK
  ctx.font = font(800, 60)
  ctx.fillText(fit(ctx, opts.name || 'Cửa hàng của bạn', W - 160), W / 2, 1420)
  ctx.font = font(500, 38)
  ctx.fillStyle = '#475569'
  ctx.fillText('Mở camera điện thoại và quét mã', W / 2, 1490)

  return canvas
}

export async function qrPng(url: string) {
  return QRCode.toDataURL(url, { width: 1024, margin: 2, errorCorrectionLevel: 'M', color: { dark: INK } })
}

export function download(dataUrl: string, filename: string) {
  const a = document.createElement('a')
  a.href = dataUrl
  a.download = filename
  a.click()
}

function fit(ctx: CanvasRenderingContext2D, text: string, max: number) {
  if (ctx.measureText(text).width <= max) return text
  let t = text
  while (t.length > 1 && ctx.measureText(t + '…').width > max) t = t.slice(0, -1)
  return t + '…'
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath()
  ctx.roundRect(x, y, w, h, r)
}

function star(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number) {
  ctx.beginPath()
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * 0.45
    const a = (Math.PI / 5) * i - Math.PI / 2
    ctx.lineTo(cx + rad * Math.cos(a), cy + rad * Math.sin(a))
  }
  ctx.closePath()
  ctx.fill()
}
