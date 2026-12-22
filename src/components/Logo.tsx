import { cn } from '@/lib/utils'

/** SirView işareti: kare kesimli, terminal çizgisinden türeyen "S". */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={cn('size-5 text-signal', className)}
    >
      <path
        d="M17.6 6.2H8.4V11.5H15.6V17.8H6.4"
        stroke="currentColor"
        strokeWidth="2.35"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </svg>
  )
}

export function Logo({
  className,
  markClassName,
  dotClassName,
}: {
  className?: string
  markClassName?: string
  dotClassName?: string
}) {
  return (
    <span dir="ltr" className={cn('inline-flex items-center gap-2', className)}>
      <LogoMark className={markClassName} />
      <span className="font-display text-[17px] leading-none font-bold tracking-[-0.04em] font-stretch-[85%]">
        sirview
        <span className={cn('text-signal', dotClassName)}>.</span>
      </span>
    </span>
  )
}
