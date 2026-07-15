import { useLayoutEffect } from 'react'

const SITE_NAME = 'PEP Formations et Conseils'

interface SeoProps {
  title: string
  description?: string
}

export function Seo({ title, description }: SeoProps) {
  useLayoutEffect(() => {
    const previousTitle = document.title
    const existingDescription = document.querySelector<HTMLMetaElement>(
      'meta[name="description"]',
    )
    const previousDescription = existingDescription?.getAttribute('content') ?? null
    let descriptionTag = existingDescription
    let createdDescriptionTag = false

    document.title = `${title} — ${SITE_NAME}`

    if (description) {
      if (!descriptionTag) {
        descriptionTag = document.createElement('meta')
        descriptionTag.setAttribute('name', 'description')
        document.head.appendChild(descriptionTag)
        createdDescriptionTag = true
      }
      descriptionTag.setAttribute('content', description)
    }

    return () => {
      document.title = previousTitle

      if (!descriptionTag) return

      if (createdDescriptionTag) {
        descriptionTag.remove()
      } else if (previousDescription === null) {
        descriptionTag.removeAttribute('content')
      } else {
        descriptionTag.setAttribute('content', previousDescription)
      }
    }
  }, [title, description])

  return null
}
