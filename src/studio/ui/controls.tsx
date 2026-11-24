import { useId, type ReactNode } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

export function cx(...parts: (string | false | null | undefined)[]) {
  return parts.filter(Boolean).join(' ')
}

export function Section({ title, aside, children }: { title: string; aside?: ReactNode; children: ReactNode }) {
  return <section className="border-b border-line px-4 py-4 last:border-b-0">
    <div className="mb-3 flex items-center justify-between gap-2">
      <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-mute">{title}</h3>
      {aside}
    </div>
    <div className="grid gap-3">{children}</div>
  </section>
}

export function Slider({ label, value, min, max, step, format, onChange, hint }: {
  label: string; value: number; min: number; max: number; step: number; format?: (value: number) => string; onChange: (value: number) => void; hint?: string
}) {
  const id = useId()
  const percent = ((value - min) / (max - min)) * 100
  return <div className="grid gap-1.5">
    <div className="flex items-baseline justify-between gap-2">
      <label htmlFor={id} className="text-[13px] text-soft">{label}</label>
      <output htmlFor={id} className="font-mono text-[12px] tabular-nums text-ink">{format ? format(value) : value}</output>
    </div>
    <input id={id} type="range" min={min} max={max} step={step} value={value}
      onChange={(event) => onChange(Number(event.target.value))}
      className="range" style={{ '--fill': `${Math.max(0, Math.min(100, percent))}%` } as React.CSSProperties} />
    {hint && <p className="text-[11px] leading-snug text-mute">{hint}</p>}
  </div>
}

export function Segmented<T extends string>({ value, options, onChange, size = 'md' }: { value: T; options: { value: T; label: ReactNode; title?: string }[]; onChange: (value: T) => void; size?: 'sm' | 'md' }) {
  return <div className="flex rounded-lg bg-well p-0.5" role="radiogroup">
    {options.map((option) => <button key={option.value} type="button" role="radio" aria-checked={value === option.value} title={option.title}
      onClick={() => onChange(option.value)}
      className={cx('flex flex-1 items-center justify-center gap-1.5 rounded-md font-medium transition-colors', size === 'sm' ? 'h-7 px-2 text-[12px]' : 'h-8 px-3 text-[13px]',
        value === option.value ? 'bg-raised text-ink shadow-sm' : 'text-mute hover:text-soft')}>
      {option.label}
    </button>)}
  </div>
}

/** Molette façon boîtier : flèches, molette de la souris et liste de valeurs discrètes. */
export function Dial<T extends number>({ label, values, value, format, onChange, warning }: { label: string; values: T[]; value: T; format: (value: T) => string; onChange: (value: T) => void; warning?: boolean }) {
  const index = Math.max(0, values.findIndex((item) => Math.abs(item - value) / Math.max(Math.abs(value), 1e-6) < 0.005))
  const move = (delta: number) => onChange(values[Math.max(0, Math.min(values.length - 1, index + delta))])
  return <div className="group grid min-w-0 gap-1" onWheel={(event) => { event.preventDefault(); move(event.deltaY > 0 ? -1 : 1) }}>
    <span className="truncate text-[10px] font-semibold uppercase tracking-[0.14em] text-mute">{label}</span>
    <div className={cx('flex h-9 items-center rounded-lg border bg-well', warning ? 'border-amber-500/60' : 'border-line')}>
      <button type="button" aria-label={`${label} : valeur précédente`} onClick={() => move(-1)} disabled={index === 0} className="grid h-full w-7 place-items-center text-mute hover:text-ink disabled:opacity-30"><ChevronLeft size={14} /></button>
      <span className={cx('flex-1 text-center font-mono text-[14px] tabular-nums', warning ? 'text-amber-300' : 'text-ink')}>{format(value)}</span>
      <button type="button" aria-label={`${label} : valeur suivante`} onClick={() => move(1)} disabled={index === values.length - 1} className="grid h-full w-7 place-items-center text-mute hover:text-ink disabled:opacity-30"><ChevronRight size={14} /></button>
    </div>
  </div>
}

export function Toggle({ checked, onChange, label }: { checked: boolean; onChange: (value: boolean) => void; label: string }) {
  return <button type="button" role="switch" aria-checked={checked} aria-label={label} onClick={() => onChange(!checked)}
    className={cx('relative h-5 w-9 shrink-0 rounded-full transition-colors', checked ? 'bg-accent' : 'bg-line')}>
    <span className={cx('absolute left-0 top-0.5 h-4 w-4 rounded-full bg-white shadow transition-transform', checked ? 'translate-x-[18px]' : 'translate-x-0.5')} />
  </button>
}

export function Swatches({ colors, value, onChange, label }: { colors: { color: string; label: string }[]; value: string; onChange: (color: string) => void; label: string }) {
  return <div className="grid gap-1.5">
    <span className="text-[13px] text-soft">{label}</span>
    <div className="flex flex-wrap gap-1.5">
      {colors.map((item) => <button key={item.color} type="button" title={item.label} aria-label={item.label} aria-pressed={value.toLowerCase() === item.color.toLowerCase()}
        onClick={() => onChange(item.color)}
        className={cx('h-7 w-7 rounded-full border-2 transition-transform hover:scale-110', value.toLowerCase() === item.color.toLowerCase() ? 'border-accent' : 'border-white/10')}
        style={{ background: item.color }} />)}
      <label className="relative h-7 w-7 cursor-pointer overflow-hidden rounded-full border-2 border-dashed border-white/20" title="Couleur personnalisée">
        <input type="color" value={value} onChange={(event) => onChange(event.target.value)} className="absolute inset-0 h-full w-full cursor-pointer opacity-0" aria-label={`${label} personnalisée`} />
        <span className="grid h-full w-full place-items-center text-[14px] text-mute">+</span>
      </label>
    </div>
  </div>
}

export function Readout({ label, value, tone = 'default' }: { label: string; value: ReactNode; tone?: 'default' | 'good' | 'warn' | 'bad' }) {
  return <div className="grid gap-0.5 rounded-lg bg-well px-3 py-2">
    <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-mute">{label}</span>
    <span className={cx('font-mono text-[14px] tabular-nums', tone === 'good' && 'text-emerald-300', tone === 'warn' && 'text-amber-300', tone === 'bad' && 'text-rose-300', tone === 'default' && 'text-ink')}>{value}</span>
  </div>
}

export function IconButton({ label, onClick, children, active, disabled }: { label: string; onClick: () => void; children: ReactNode; active?: boolean; disabled?: boolean }) {
  return <button type="button" title={label} aria-label={label} onClick={onClick} disabled={disabled}
    className={cx('grid h-8 w-8 place-items-center rounded-lg transition-colors disabled:opacity-30', active ? 'bg-accent text-black' : 'text-soft hover:bg-raised hover:text-ink')}>
    {children}
  </button>
}

export const num = (value: number, digits = 1) => value.toFixed(digits).replace('.', ',')
