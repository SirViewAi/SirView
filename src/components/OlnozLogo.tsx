import { cn } from '@/lib/utils'

/**
 * Olnoz amblemi: pas turuncusu "l" gövdesi ve krem "n" kemeri.
 * Gerçek CLI logosunun SVG karşılığı.
 */
export function OlnozMark({
  className,
  mono = false,
}: {
  className?: string
  mono?: boolean
}) {
  return (
    <svg
      viewBox="0 0 97 88"
      fill="none"
      aria-hidden="true"
      className={cn('w-auto shrink-0', className)}
    >
      <path
        d="M5.6 18.5H22.3V57.5C22.3 64.6 27.6 69.4 34.8 69.4H50.8"
        stroke={mono ? 'currentColor' : '#e2703f'}
        strokeWidth="8.6"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />
      <path
        d="M55.6 74V46.8A16.6 16.6 0 0 1 88.8 46.8V74"
        stroke={mono ? 'currentColor' : '#f0ece2'}
        strokeWidth="8.6"
        strokeLinecap="butt"
      />
    </svg>
  )
}
