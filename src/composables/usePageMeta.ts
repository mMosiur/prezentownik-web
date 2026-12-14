import { watchEffect, onUnmounted, type MaybeRefOrGetter, toValue } from 'vue'

const DEFAULT_TITLE = 'Prezentownik – Dyskretna lista prezentów'
const DEFAULT_DESCRIPTION =
  'Zapomnij o nietrafionych lub zdublowanych prezentach - twórz listy prezentów, dziel się nimi z bliskimi i rezerwuj upominki bez wglądu autora w jej zawartość.'

export function usePageMeta(
  title?: MaybeRefOrGetter<string | null | undefined>,
  description?: MaybeRefOrGetter<string | null | undefined>
) {
  function updateMetaTag(selector: string, content: string) {
    if (typeof document === 'undefined') return
    const el = document.querySelector<HTMLMetaElement>(selector)
    if (el) {
      el.setAttribute('content', content)
    }
  }

  watchEffect(() => {
    if (typeof document === 'undefined') return
    const rawTitle = toValue(title)
    const pageTitle = rawTitle
      ? rawTitle.includes('Prezentownik')
        ? rawTitle
        : `${rawTitle} – Prezentownik`
      : DEFAULT_TITLE

    document.title = pageTitle
    updateMetaTag('meta[name="title"]', pageTitle)
    updateMetaTag('meta[property="og:title"]', pageTitle)
    updateMetaTag('meta[name="twitter:title"]', pageTitle)

    const rawDesc = toValue(description)
    const pageDesc = rawDesc || DEFAULT_DESCRIPTION
    updateMetaTag('meta[name="description"]', pageDesc)
    updateMetaTag('meta[property="og:description"]', pageDesc)
    updateMetaTag('meta[name="twitter:description"]', pageDesc)
  })

  onUnmounted(() => {
    if (typeof document === 'undefined') return
    document.title = DEFAULT_TITLE
    updateMetaTag('meta[name="title"]', DEFAULT_TITLE)
    updateMetaTag('meta[property="og:title"]', DEFAULT_TITLE)
    updateMetaTag('meta[name="twitter:title"]', DEFAULT_TITLE)
    updateMetaTag('meta[name="description"]', DEFAULT_DESCRIPTION)
    updateMetaTag('meta[property="og:description"]', DEFAULT_DESCRIPTION)
    updateMetaTag('meta[name="twitter:description"]', DEFAULT_DESCRIPTION)
  })
}
