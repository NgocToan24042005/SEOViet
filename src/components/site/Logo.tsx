import { brand } from '@/data/content'

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-2">
      <svg viewBox="0 0 32 32" className="size-8" aria-hidden="true">
        <rect width="32" height="32" rx="9" className="fill-brand-600" />
        <path
          d="M16 7.5c-3.6 0-6.5 2.8-6.5 6.4 0 4.6 5.4 9.6 6 10.1.3.3.7.3 1 0 .6-.5 6-5.5 6-10.1 0-3.6-2.9-6.4-6.5-6.4Z"
          fill="#fff"
        />
        <circle cx="16" cy="13.9" r="2.4" className="fill-brand-600" />
      </svg>
      <span className={`text-lg font-extrabold tracking-tight ${light ? 'text-white' : 'text-ink'}`}>
        {brand.name.slice(0, 3)}
        <span className={light ? 'text-brand-300' : 'text-brand-600'}>{brand.name.slice(3)}</span>
      </span>
    </span>
  )
}
