import { useEffect, useMemo, useRef, useState } from 'react'
import {
  AlertCircle,
  Ban,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  Gift,
  MapPin,
  MessageCircle,
  QrCode,
  Reply,
  Route,
} from 'lucide-react'
import { toast } from 'sonner'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { brand } from '@/data/content'
import {
  doNots,
  negativeReplies,
  positiveReplies,
  processSteps,
  requestTemplates,
  type Template,
} from '@/data/toolkit'
import { parseReviewInput } from '@/lib/reviewLink'
import { download, drawReviewCard, qrPng } from '@/lib/qrCard'

const gifts = [
  { icon: QrCode, title: 'Mã QR dẫn đến trang đánh giá', text: 'Nhập link Google Maps, tải ngay thẻ in đặt tại quầy.' },
  { icon: MessageCircle, title: 'Mẫu tin nhắn xin đánh giá', text: 'Zalo, SMS, lời mời tại quầy — tự điền tên cửa hàng.' },
  { icon: Reply, title: 'Mẫu phản hồi đánh giá', text: 'Trả lời khéo cả đánh giá khen lẫn chê.' },
  { icon: Route, title: 'Quy trình xin đánh giá tự nhiên', text: '5 bước đúng chính sách Google, không lo bị xóa.' },
]

export function ReviewToolkit() {
  const [input, setInput] = useState('')
  const [storeName, setStoreName] = useState('')
  const result = useMemo(() => parseReviewInput(input), [input])
  const qrUrl = result.kind === 'review' || result.kind === 'listing' ? result.url : ''
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (!qrUrl || !canvasRef.current) return
    const t = setTimeout(() => {
      if (canvasRef.current) void drawReviewCard(canvasRef.current, { url: qrUrl, name: storeName.trim() })
    }, 200)
    return () => clearTimeout(t)
  }, [qrUrl, storeName])

  const fill = (text: string) =>
    text
      .replaceAll('{ten_cua_hang}', storeName.trim() || '[Tên cửa hàng]')
      .replaceAll('{link}', qrUrl || '[Link đánh giá]')
      .replaceAll('{ten_khach}', '[Tên khách]')
      .replaceAll('{so_dien_thoai}', '[Số điện thoại]')

  const slug = (storeName.trim() || 'cua-hang')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/đ/gi, 'd')
    .replace(/[^a-z0-9]+/gi, '-')
    .replace(/^-|-$/g, '')
    .toLowerCase()

  return (
    <section id="qua-tang" className="border-y border-brand-100 bg-brand-50/60 py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="reveal mx-auto max-w-2xl text-center">
          <p className="inline-flex items-center gap-2 rounded-full bg-amber-100 px-3 py-1 text-sm font-semibold text-amber-800">
            <Gift className="size-4" /> Quà tặng miễn phí
          </p>
          <h2 className="mt-4 text-balance text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            Bộ công cụ thu thập đánh giá Google
          </h2>
          <p className="mt-4 text-lg text-ink/60">
            Dùng ngay, không cần đăng ký. Giúp cửa hàng có thêm đánh giá thật từ chính khách hàng của bạn.
          </p>
        </div>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {gifts.map((g) => (
            <li key={g.title} className="reveal rounded-2xl bg-white p-5 ring-1 ring-brand-100">
              <g.icon className="size-6 text-brand-600" />
              <p className="mt-3 font-bold">{g.title}</p>
              <p className="mt-1 text-sm text-ink/60">{g.text}</p>
            </li>
          ))}
        </ul>

        <div className="reveal mt-8 rounded-3xl bg-white p-5 shadow-xl shadow-brand-900/5 ring-1 ring-brand-100 md:p-8">
          <Tabs defaultValue="qr">
            <TabsList className="grid h-auto! w-full grid-cols-2 gap-1 rounded-2xl bg-brand-50 p-1.5 md:grid-cols-4">
              {[
                ['qr', 'Tạo mã QR'],
                ['xin', 'Xin đánh giá'],
                ['phan-hoi', 'Phản hồi'],
                ['quy-trinh', 'Quy trình'],
              ].map(([v, l]) => (
                <TabsTrigger
                  key={v}
                  value={v}
                  className="h-11 min-w-0 rounded-xl px-2 text-sm font-semibold text-ink/60 data-active:bg-white data-active:text-brand-700 data-active:shadow-sm"
                >
                  {l}
                </TabsTrigger>
              ))}
            </TabsList>

            {/* ---------- Mã QR ---------- */}
            <TabsContent value="qr" className="pt-6">
              <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
                <div className="grid content-start gap-4">
                  <label className="grid gap-1.5 text-sm font-semibold">
                    Link Google Maps của cửa hàng
                    <span className="relative">
                      <MapPin className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-brand-500" />
                      <input
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Dán link, ví dụ https://g.page/r/.../review"
                        className="h-12 w-full rounded-xl border border-brand-100 bg-brand-50/40 pr-4 pl-12 text-base font-normal outline-none placeholder:text-ink/35 focus:border-brand-500 focus:ring-4 focus:ring-brand-100"
                      />
                    </span>
                  </label>
                  <label className="grid gap-1.5 text-sm font-semibold">
                    Tên cửa hàng (in trên thẻ)
                    <input
                      value={storeName}
                      onChange={(e) => setStoreName(e.target.value)}
                      maxLength={40}
                      placeholder="Ví dụ: Nha khoa Nụ Cười"
                      className="h-12 rounded-xl border border-brand-100 bg-brand-50/40 px-4 text-base font-normal outline-none placeholder:text-ink/35 focus:border-brand-500 focus:ring-4 focus:ring-brand-100"
                    />
                  </label>

                  <Status result={result} />

                  <details className="group rounded-2xl bg-brand-50/60 p-4 text-sm">
                    <summary className="cursor-pointer font-semibold text-brand-700">Lấy link đánh giá ở đâu?</summary>
                    <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-ink/70">
                      <li>Mở Google, tìm tên cửa hàng của bạn (đăng nhập Gmail quản lý hồ sơ).</li>
                      <li>
                        Bấm <b>"Xin đánh giá"</b> (Ask for reviews) trên bảng quản lý doanh nghiệp.
                      </li>
                      <li>Copy link dạng g.page/r/…/review và dán vào ô phía trên.</li>
                    </ol>
                    <p className="mt-3 text-ink/60">
                      Chưa quản lý hồ sơ? Mở Google Maps, tìm cửa hàng → <b>Chia sẻ</b> → sao chép link. Mã QR vẫn dùng
                      được, khách bấm thêm "Viết bài đánh giá".
                    </p>
                  </details>
                </div>

                <div className="grid content-start justify-items-center gap-3">
                  <div className="flex aspect-[3/4] w-full max-w-[300px] items-center justify-center overflow-hidden rounded-2xl bg-brand-50 ring-1 ring-brand-100">
                    {qrUrl ? (
                      <canvas ref={canvasRef} className="size-full" aria-label="Xem trước thẻ mã QR đánh giá" />
                    ) : (
                      <div className="px-8 text-center text-sm text-ink/45">
                        <QrCode className="mx-auto size-12 text-brand-200" />
                        <p className="mt-3">Thẻ in có mã QR sẽ hiện ở đây sau khi bạn dán link.</p>
                      </div>
                    )}
                  </div>
                  <div className="grid w-full max-w-[300px] gap-2">
                    <button
                      type="button"
                      disabled={!qrUrl}
                      onClick={() => canvasRef.current && download(canvasRef.current.toDataURL('image/png'), `the-danh-gia-${slug}.png`)}
                      className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-brand-600 font-semibold text-white transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <Download className="size-4" /> Tải thẻ in (PNG)
                    </button>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        disabled={!qrUrl}
                        onClick={async () => download(await qrPng(qrUrl), `ma-qr-${slug}.png`)}
                        className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full border border-brand-200 text-sm font-semibold text-brand-700 transition hover:border-brand-400 disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        <QrCode className="size-4" /> Chỉ mã QR
                      </button>
                      <a
                        href={qrUrl || undefined}
                        target="_blank"
                        rel="noreferrer"
                        aria-disabled={!qrUrl}
                        className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full border border-brand-200 text-sm font-semibold text-brand-700 transition hover:border-brand-400 aria-disabled:pointer-events-none aria-disabled:opacity-40"
                      >
                        <ExternalLink className="size-4" /> Mở thử
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* ---------- Tin nhắn xin đánh giá ---------- */}
            <TabsContent value="xin" className="pt-6">
              <FillHint filled={!!storeName || !!qrUrl} />
              <div className="grid gap-4 md:grid-cols-2">
                {requestTemplates.map((t) => (
                  <TemplateCard key={t.title} t={t} fill={fill} />
                ))}
              </div>
            </TabsContent>

            {/* ---------- Phản hồi đánh giá ---------- */}
            <TabsContent value="phan-hoi" className="pt-6">
              <FillHint filled={!!storeName} />
              <h3 className="flex items-center gap-2 font-bold text-emerald-700">
                <CheckCircle2 className="size-5" /> Đánh giá tích cực
              </h3>
              <div className="mt-3 grid gap-4 md:grid-cols-3">
                {positiveReplies.map((t) => (
                  <TemplateCard key={t.title} t={t} fill={fill} />
                ))}
              </div>
              <h3 className="mt-8 flex items-center gap-2 font-bold text-rose-700">
                <AlertCircle className="size-5" /> Đánh giá tiêu cực
              </h3>
              <div className="mt-3 grid gap-4 md:grid-cols-3">
                {negativeReplies.map((t) => (
                  <TemplateCard key={t.title} t={t} fill={fill} />
                ))}
              </div>
            </TabsContent>

            {/* ---------- Quy trình ---------- */}
            <TabsContent value="quy-trinh" className="pt-6">
              <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
                <ol className="space-y-4">
                  {processSteps.map((s, i) => (
                    <li key={s.title} className="flex gap-4">
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brand-600 font-bold text-white">
                        {i + 1}
                      </span>
                      <div>
                        <p className="font-bold">{s.title}</p>
                        <p className="mt-1 text-ink/65">{s.text}</p>
                      </div>
                    </li>
                  ))}
                </ol>
                <div className="rounded-2xl bg-rose-50 p-6 ring-1 ring-rose-100">
                  <p className="flex items-center gap-2 font-bold text-rose-700">
                    <Ban className="size-5" /> Tuyệt đối tránh
                  </p>
                  <ul className="mt-4 space-y-3 text-ink/75">
                    {doNots.map((d) => (
                      <li key={d} className="flex gap-2">
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-rose-500" />
                        {d}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-5 text-sm text-ink/55">
                    Vi phạm chính sách đánh giá có thể khiến Google xóa đánh giá hoặc tạm ngưng hồ sơ cửa hàng.
                  </p>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>

        <p className="reveal mt-8 text-center text-ink/65">
          Muốn {brand.name} triển khai trọn bộ cho cửa hàng?{' '}
          <a href={`tel:${brand.phone}`} className="font-semibold text-brand-700 underline-offset-4 hover:underline">
            Gọi {brand.phoneDisplay}
          </a>
        </p>
      </div>
    </section>
  )
}

function Status({ result }: { result: ReturnType<typeof parseReviewInput> }) {
  const base = 'flex gap-2.5 rounded-2xl p-4 text-sm'
  switch (result.kind) {
    case 'empty':
      return null
    case 'review':
      return (
        <p className={`${base} bg-emerald-50 text-emerald-800`}>
          <CheckCircle2 className="size-5 shrink-0" /> Link đánh giá chuẩn — khách quét mã sẽ mở thẳng khung viết đánh giá.
        </p>
      )
    case 'listing':
      return (
        <p className={`${base} bg-amber-50 text-amber-800`}>
          <AlertCircle className="size-5 shrink-0" />
          Đây là link trang cửa hàng: khách quét mã sẽ cần bấm thêm "Viết bài đánh giá". Dùng link "Xin đánh giá" để mở
          thẳng khung đánh giá.
        </p>
      )
    case 'address':
      return (
        <div className={`${base} bg-brand-50 text-brand-800`}>
          <MapPin className="size-5 shrink-0" />
          <span>
            Đây có vẻ là địa chỉ, chưa phải link.{' '}
            <a href={result.searchUrl} target="_blank" rel="noreferrer" className="font-semibold underline">
              Tìm trên Google Maps
            </a>
            , bấm <b>Chia sẻ</b> và dán link vào đây.
          </span>
        </div>
      )
    case 'invalid':
      return (
        <p className={`${base} bg-rose-50 text-rose-800`}>
          <AlertCircle className="size-5 shrink-0" /> Link này không phải của Google Maps. Hãy dán link từ Google Maps hoặc
          link "Xin đánh giá".
        </p>
      )
  }
}

function FillHint({ filled }: { filled: boolean }) {
  if (filled) return null
  return (
    <p className="mb-5 rounded-2xl bg-brand-50 p-4 text-sm text-brand-800">
      Mẹo: nhập tên cửa hàng và link ở tab <b>Tạo mã QR</b>, các mẫu sẽ tự điền sẵn cho bạn.
    </p>
  )
}

function TemplateCard({ t, fill }: { t: Template; fill: (s: string) => string }) {
  const text = fill(t.text)
  return (
    <article className="flex flex-col rounded-2xl border border-brand-100 p-5">
      <p className="font-bold">{t.title}</p>
      <p className="mt-0.5 text-xs text-ink/50">{t.when}</p>
      <p className="mt-3 flex-1 whitespace-pre-line rounded-xl bg-brand-50/50 p-4 text-[15px] leading-relaxed text-ink/80">
        {text}
      </p>
      <button
        type="button"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(text)
            toast.success('Đã sao chép mẫu')
          } catch {
            toast.error('Không sao chép được, hãy bôi đen và copy thủ công')
          }
        }}
        className="mt-3 inline-flex h-10 items-center justify-center gap-2 self-start rounded-full border border-brand-200 px-4 text-sm font-semibold text-brand-700 transition hover:border-brand-400"
      >
        <Copy className="size-4" /> Sao chép
      </button>
    </article>
  )
}
