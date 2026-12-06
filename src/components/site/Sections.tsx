import { useRef, useState } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import {
  BadgeCheck,
  Camera,
  Check,
  Gift,
  MapPinPlus,
  MessageSquareReply,
  Phone,
  QrCode,
  ShieldCheck,
  TrendingUp,
  type LucideIcon,
} from 'lucide-react'
import { brand, faqs, industries, nav, plans, reasons, services, steps } from '@/data/content'
import { scrollToHash } from '@/lib/scroll'
import { sendLead } from '@/lib/lead'
import { toast } from 'sonner'
import { BorderBeam } from '@/components/ui/border-beam'
import { NumberTicker } from '@/components/ui/number-ticker'
import { Marquee } from '@/components/ui/marquee'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Logo } from './Logo'

const icons: Record<string, LucideIcon> = { MapPinPlus, TrendingUp, QrCode, MessageSquareReply, Camera, ShieldCheck }

function SectionHead({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <div className="reveal mx-auto max-w-2xl text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.14em] text-brand-600">{eyebrow}</p>
      <h2 className="mt-3 text-balance text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
        {title}
      </h2>
      {text && <p className="mt-4 text-lg text-ink/60">{text}</p>}
    </div>
  )
}

/* ---------- Vì sao cần Google Maps ---------- */
export function Reasons() {
  return (
    <section className="border-y border-brand-100 bg-brand-50/60 py-20">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHead eyebrow="Vì sao cần Google Maps" title="Khách hàng tìm bạn trên bản đồ trước tiên" />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {reasons.map((r, i) => (
            <article key={r.title} className="reveal rounded-3xl bg-white p-7 shadow-sm ring-1 ring-brand-100">
              <span className="text-sm font-bold text-brand-500">0{i + 1}</span>
              <h3 className="mt-3 text-xl font-bold">{r.title}</h3>
              <p className="mt-3 leading-relaxed text-ink/60">{r.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- Dịch vụ ---------- */
export function Services() {
  return (
    <section id="dich-vu" className="py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHead
          eyebrow="Dịch vụ"
          title="Mọi thứ hồ sơ Google Maps của bạn cần"
          text="Từ lúc chưa có địa điểm trên bản đồ đến khi trở thành lựa chọn số một quanh khu vực."
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => {
            const Icon = icons[s.icon]
            return (
              <article
                key={s.title}
                className="reveal group rounded-3xl border border-brand-100 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-brand-300 hover:shadow-xl hover:shadow-brand-900/5"
              >
                <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-600 transition group-hover:bg-brand-600 group-hover:text-white">
                  <Icon className="size-6" />
                </span>
                <h3 className="mt-5 text-lg font-bold">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-ink/60">{s.text}</p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ---------- Bảng giá ---------- */
export function Pricing({ onPick }: { onPick: (plan: string) => void }) {
  return (
    <section id="bang-gia" className="overflow-x-clip bg-ink py-24 text-white">
      <div className="mx-auto max-w-6xl px-5">
        <div className="reveal mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-brand-300">Bảng giá</p>
          <h2 className="mt-3 text-balance text-3xl font-extrabold tracking-tight sm:text-4xl">Gói dịch vụ rõ ràng, không phí ẩn</h2>
          <p className="mt-4 text-lg text-white/60">Giá chưa gồm VAT. Thanh toán trọn gói, không thu phí hằng tháng.</p>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {plans.map((p) => (
            <article
              key={p.name}
              className={`reveal relative flex flex-col rounded-3xl p-7 ${
                p.popular
                  ? 'bg-brand-600 shadow-2xl shadow-brand-600/30 ring-2 ring-brand-300 lg:-my-3 lg:py-10'
                  : 'bg-white/[0.04] ring-1 ring-white/10'
              }`}
            >
              {p.popular && (
                <>
                  <BorderBeam size={120} duration={7} colorFrom="#ffffff" colorTo="#fcd34d" borderWidth={2} />
                  <BorderBeam size={120} duration={7} delay={3.5} colorFrom="#fcd34d" colorTo="#ffffff" borderWidth={2} />
                  <span className="absolute -top-3 left-7 z-10 rounded-full bg-amber-300 px-3 py-1 text-xs font-bold text-ink">
                    Được chọn nhiều nhất
                  </span>
                </>
              )}
              <h3 className="text-lg font-bold">{p.name}</h3>
              <p className={`mt-1 text-sm ${p.popular ? 'text-white/80' : 'text-white/55'}`}>{p.desc}</p>
              <p className="mt-6">
                <span className="block text-[1.7rem] font-extrabold tracking-tight tabular-nums">
                  {p.amount ? (
                    <>
                      <NumberTicker value={p.amount} startValue={Math.round(p.amount * 0.6)} step={1000} className="tracking-tight text-current" />đ
                    </>
                  ) : (
                    p.price
                  )}
                </span>
                <span className={`block min-h-5 text-sm ${p.popular ? "text-white/75" : "text-white/50"}`}>{p.unit}</span>
              </p>
              {p.gift && (
                <div
                  className={`mt-5 flex items-center gap-3 rounded-2xl p-3 ring-1 ${
                    p.popular ? 'bg-amber-300 text-ink ring-amber-200' : 'bg-amber-300/10 text-amber-100 ring-amber-300/30'
                  }`}
                >
                  <span
                    className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${
                      p.popular ? 'bg-white/70 text-amber-600' : 'bg-amber-300 text-ink'
                    }`}
                  >
                    <Gift className="size-5" />
                  </span>
                  <span className="min-w-0 text-sm leading-tight">
                    <span className="block text-[11px] font-bold uppercase tracking-wider opacity-70">Quà tặng</span>
                    <span className="font-extrabold">{p.gift.count}</span> {p.gift.label}
                  </span>
                </div>
              )}
              <ul className="mt-6 flex-1 space-y-3 text-sm">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-2.5">
                    <Check className={`mt-0.5 size-4 shrink-0 ${p.popular ? 'text-white' : 'text-brand-300'}`} />
                    <span className={p.popular ? 'text-white/95' : 'text-white/75'}>{f}</span>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => onPick(p.name)}
                className={`mt-8 rounded-full py-3 text-sm font-semibold transition ${
                  p.popular ? 'bg-white text-brand-700 hover:bg-brand-50' : 'bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                {p.cta}
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- Quy trình ---------- */
export function Process() {
  const root = useRef<HTMLElement>(null)
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '.process-line',
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: { trigger: '.process-list', start: 'top 75%', end: 'bottom 60%', scrub: true },
          },
        )
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} id="quy-trinh" className="py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHead eyebrow="Quy trình" title="4 bước, minh bạch từ đầu đến cuối" />
        <div className="process-list relative mt-16">
          <div className="absolute left-0 right-0 top-6 hidden h-0.5 bg-brand-100 md:block">
            <div className="process-line h-full origin-left bg-brand-500" />
          </div>
          <ol className="grid gap-10 md:grid-cols-4 md:gap-6">
            {steps.map((s, i) => (
              <li key={s.title} className="reveal relative">
                <span className="relative z-10 flex size-12 items-center justify-center rounded-full bg-brand-600 text-lg font-bold text-white ring-8 ring-white">
                  {i + 1}
                </span>
                <h3 className="mt-5 text-lg font-bold">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-ink/60">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

/* ---------- Cam kết + ngành nghề ---------- */
const principles = [
  'Không lấy bất cứ chi phí nào khi khách hàng không hài lòng',
  'Không đánh giá 1 sao, bôi nhọ, chơi xấu đối thủ',
  'Luôn trung thực, cái gì không biết thì bảo không biết',
]

export function Commitment() {
  return (
    <section className="pb-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="reveal grid gap-10 overflow-hidden rounded-[32px] bg-gradient-to-br from-brand-600 to-brand-800 p-8 text-white md:p-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <div>
            <BadgeCheck className="size-10 text-brand-200" />
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">Nguyên tắc 3 không</h2>
            <p className="mt-4 leading-relaxed text-white/80">
              Cam kết {brand.name} giữ với mọi khách hàng, từ ngày đầu tư vấn đến khi kết thúc hợp đồng.
            </p>
          </div>
          <ol className="grid gap-4">
            {principles.map((p, i) => (
              <li
                key={p}
                className="flex items-center gap-4 rounded-2xl bg-white/[0.08] p-5 ring-1 ring-white/15 md:p-6"
              >
                <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-white text-xl font-extrabold text-brand-700">
                  {i + 1}
                </span>
                <p className="text-lg font-semibold leading-snug">{p}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

/* ---------- Dải ngành nghề chạy ngang ---------- */
export function IndustriesMarquee() {
  const half = Math.ceil(industries.length / 2)
  const Chip = ({ label }: { label: string }) => (
    <span className="rounded-full border border-brand-100 bg-white px-5 py-2.5 text-sm font-semibold text-ink/75 shadow-sm">
      {label}
    </span>
  )
  return (
    <section aria-label="Ngành nghề phù hợp" className="relative py-6">
      <p className="mb-4 text-center text-sm font-semibold uppercase tracking-[0.14em] text-brand-600">
        Phù hợp với mọi doanh nghiệp có địa điểm
      </p>
      <Marquee pauseOnHover className="[--duration:40s] [--gap:0.75rem]">
        {industries.slice(0, half).map((x) => (
          <Chip key={x} label={x} />
        ))}
      </Marquee>
      <Marquee reverse pauseOnHover className="[--duration:40s] [--gap:0.75rem]">
        {industries.slice(half).map((x) => (
          <Chip key={x} label={x} />
        ))}
      </Marquee>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-white" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-white" />
    </section>
  )
}

/* ---------- Hỏi đáp ---------- */
export function Faq() {
  return (
    <section id="hoi-dap" className="border-t border-brand-100 bg-brand-50/50 py-24">
      <div className="mx-auto max-w-3xl px-5">
        <SectionHead eyebrow="Hỏi đáp" title="Câu hỏi thường gặp" />
        <Accordion className="mt-12 space-y-3">
          {faqs.map((f) => (
            <AccordionItem
              key={f.q}
              value={f.q}
              className="reveal rounded-2xl border-0 bg-white px-5 ring-1 ring-brand-100 transition-shadow data-open:ring-brand-300 data-open:shadow-lg data-open:shadow-brand-900/5"
            >
              <AccordionTrigger className="py-5 text-base font-semibold hover:no-underline **:data-[slot=accordion-trigger-icon]:size-5 **:data-[slot=accordion-trigger-icon]:text-brand-600">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="pb-5 text-base leading-relaxed text-ink/65">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}

/* ---------- Form tư vấn ---------- */
export function Contact({ plan, setPlan }: { plan: string; setPlan: (p: string) => void }) {
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)

  return (
    <section id="lien-he" className="py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-2">
        <div className="reveal">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-brand-600">Liên hệ</p>
          <h2 className="mt-3 text-balance text-3xl font-extrabold tracking-tight sm:text-4xl">
            Nhận tư vấn & kiểm tra hồ sơ miễn phí
          </h2>
          <p className="mt-4 text-lg text-ink/60">
            Để lại thông tin, chúng tôi sẽ kiểm tra hồ sơ Google Maps hiện tại của bạn và gọi lại trong giờ làm việc.
          </p>
          <div className="mt-8 space-y-3">
            <a href={`tel:${brand.phone}`} className="flex items-center gap-3 text-lg font-bold text-ink hover:text-brand-600">
              <span className="flex size-11 items-center justify-center rounded-full bg-brand-50 text-brand-600">
                <Phone className="size-5" />
              </span>
              {brand.phoneDisplay}
            </a>
            <a href={brand.zalo} target="_blank" rel="noreferrer" className="flex items-center gap-3 text-lg font-bold text-ink hover:text-brand-600">
              <span className="flex size-11 items-center justify-center rounded-full bg-brand-50 text-sm font-extrabold text-brand-600">
                Zalo
              </span>
              Nhắn Zalo {brand.phoneDisplay}
            </a>
          </div>
        </div>

        <form
          className="reveal rounded-3xl bg-white p-7 shadow-xl shadow-brand-900/5 ring-1 ring-brand-100 md:p-9"
          onSubmit={async (e) => {
            e.preventDefault()
            if (sending) return
            const fd = new FormData(e.currentTarget)
            const phone = String(fd.get('phone') || '').replace(/[^\d+]/g, '')
            if (!/^(\+?84|0)\d{8,10}$/.test(phone)) {
              toast.error('Số điện thoại chưa đúng', { description: 'Ví dụ: 0912 345 678' })
              return
            }
            setSending(true)
            const ok = await sendLead({
              name: String(fd.get('name') || ''),
              phone,
              business: String(fd.get('business') || ''),
              plan,
              website: String(fd.get('website') || ''),
              page: window.location.href,
            })
            setSending(false)
            if (ok) {
              setSent(true)
              toast.success('Đã gửi yêu cầu tư vấn!', {
                description: `${brand.name} sẽ gọi lại cho bạn trong giờ làm việc.`,
              })
            } else {
              toast.error('Chưa gửi được', {
                description: `Vui lòng thử lại hoặc gọi ngay ${brand.phoneDisplay}.`,
                duration: 8000,
              })
            }
          }}
        >
          {sent ? (
            <div className="py-10 text-center">
              <BadgeCheck className="mx-auto size-12 text-emerald-500" />
              <p className="mt-4 text-xl font-bold">Cảm ơn bạn!</p>
              <p className="mt-2 text-ink/60">Chúng tôi sẽ liên hệ sớm. Cần gấp, hãy gọi {brand.phoneDisplay}.</p>
            </div>
          ) : (
            <div className="grid gap-4">
              <Field label="Họ và tên" name="name" placeholder="Nguyễn Văn A" />
              <Field label="Số điện thoại" name="phone" type="tel" placeholder="09xx xxx xxx" />
              <Field label="Tên cửa hàng / doanh nghiệp" name="business" placeholder="Ví dụ: Cà phê Gió" required={false} />
              <label className="grid gap-1.5 text-sm font-medium">
                Gói quan tâm
                <select
                  name="plan"
                  value={plan}
                  onChange={(e) => setPlan(e.target.value)}
                  className="h-12 rounded-xl border border-brand-100 bg-brand-50/40 px-4 text-base outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-100"
                >
                  <option value="">Chưa chắc, cần tư vấn</option>
                  {plans.map((p) => (
                    <option key={p.name} value={p.name}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </label>
              {/* Ô bẫy chống spam: ẩn với người thật, bot thường tự điền */}
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="absolute -left-[9999px] size-px opacity-0"
              />
              <button
                type="submit"
                disabled={sending}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-brand-600 py-3.5 font-semibold text-white shadow-lg shadow-brand-600/25 transition hover:bg-brand-700 disabled:cursor-wait disabled:opacity-70"
              >
                {sending && <span className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />}
                {sending ? 'Đang gửi…' : 'Gửi yêu cầu tư vấn'}
              </button>
              <p className="text-center text-xs text-ink/50">Thông tin của bạn chỉ dùng để liên hệ tư vấn.</p>
            </div>
          )}
        </form>
      </div>
    </section>
  )
}

function Field({
  label,
  name,
  type = 'text',
  placeholder,
  required = true,
}: {
  label: string
  name: string
  type?: string
  placeholder?: string
  required?: boolean
}) {
  return (
    <label className="grid gap-1.5 text-sm font-medium">
      {label}
      <input
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="h-12 rounded-xl border border-brand-100 bg-brand-50/40 px-4 text-base outline-none placeholder:text-ink/35 focus:border-brand-500 focus:ring-4 focus:ring-brand-100"
      />
    </label>
  )
}

/* ---------- Footer ---------- */
export function Footer() {
  return (
    <footer className="bg-ink pt-12 pb-24 text-white/75 md:pb-12">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 md:flex-row md:items-center md:justify-between">
        <div>
          <Logo light />
          <p className="mt-3 max-w-sm text-sm">Dịch vụ tạo, xác minh và tối ưu Google Maps cho doanh nghiệp địa phương.</p>
        </div>
        <nav className="-mx-3 flex flex-wrap gap-x-2 text-sm">
          {nav.map((n) => (
            <a
              key={n.href}
              href={n.href}
              onClick={(e) => {
                e.preventDefault()
                scrollToHash(n.href)
              }}
              className="inline-flex min-h-11 items-center px-3 hover:text-white"
            >
              {n.label}
            </a>
          ))}
        </nav>
      </div>
      <p className="mx-auto mt-10 max-w-6xl px-5 text-sm text-white/65">
        © {new Date().getFullYear()} {brand.name}. Google Maps là thương hiệu của Google LLC; {brand.name} là đơn vị độc lập.
      </p>
    </footer>
  )
}

/* ---------- Nút liên hệ nổi ---------- */
export function FloatingContact() {
  return (
    <div className="fixed bottom-4 right-3 z-40 flex flex-col gap-2.5 md:bottom-6 md:right-6 md:gap-3">
      <a
        href={brand.zalo}
        target="_blank"
        rel="noreferrer"
        aria-label="Nhắn Zalo"
        className="flex size-12 items-center justify-center rounded-full bg-white text-xs font-extrabold md:size-14 md:text-sm text-brand-600 shadow-xl ring-1 ring-brand-100 transition hover:scale-105"
      >
        Zalo
      </a>
      <a
        href={`tel:${brand.phone}`}
        aria-label={`Gọi ${brand.phoneDisplay}`}
        className="relative flex size-12 items-center justify-center rounded-full bg-brand-600 md:size-14 text-white shadow-xl shadow-brand-600/30 transition hover:scale-105"
      >
        <span className="absolute inset-0 animate-ping rounded-full bg-brand-500/40" />
        <Phone className="relative size-5 md:size-6" />
      </a>
    </div>
  )
}
