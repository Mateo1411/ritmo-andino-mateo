import { useEffect } from 'react'

export default function Seo({ title, description }: { title: string; description: string }) {
  useEffect(() => {
    document.title = `${title} | Ritmo Andino`
    for (const [selector, value] of [
      ['meta[name="description"]', description],
      ['meta[property="og:title"]', document.title],
      ['meta[property="og:description"]', description]
    ]) document.querySelector<HTMLMetaElement>(selector)?.setAttribute('content', value)
  }, [title, description])
  return null
}
