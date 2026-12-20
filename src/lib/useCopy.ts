import { useCallback, useState } from 'react'

/** Panoya kopyalama ve kısa süreli "kopyalandı" durumu. */
export function useCopy() {
  const [copied, setCopied] = useState(false)

  const copy = useCallback(async (text: string) => {
    let ok = false
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text)
        ok = true
      }
    } catch {
      ok = false
    }
    if (!ok) {
      try {
        const area = document.createElement('textarea')
        area.value = text
        area.setAttribute('readonly', '')
        area.style.position = 'fixed'
        area.style.opacity = '0'
        document.body.appendChild(area)
        area.select()
        ok = document.execCommand('copy')
        document.body.removeChild(area)
      } catch {
        ok = false
      }
    }
    if (ok) {
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    }
    return ok
  }, [])

  const dismiss = useCallback(() => setCopied(false), [])

  return { copied, copy, dismiss }
}
