import { useLayoutEffect } from 'react'

const SITE_NAME = 'PEP Formations et Conseils'

interface SeoProps {
  title: string
  description?: string
  noIndex?: boolean
}

export function Seo({ title, description, noIndex = false }: SeoProps) {
  useLayoutEffect(() => {
    const previousTitle = document.title
    const existingDescription = document.querySelector<HTMLMetaElement>(
      'meta[name="description"]',
    )
    const previousDescription = existingDescription?.getAttribute('content') ?? null
    let descriptionTag = existingDescription
    let createdDescriptionTag = false
    const existingRobots = document.querySelector<HTMLMetaElement>('meta[name="robots"]')
    const previousRobots = existingRobots?.getAttribute('content') ?? null
    let robotsTag = existingRobots
    let createdRobotsTag = false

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

    if (noIndex) {
      if (!robotsTag) {
        robotsTag = document.createElement('meta')
        robotsTag.setAttribute('name', 'robots')
        document.head.appendChild(robotsTag)
        createdRobotsTag = true
      }
      robotsTag.setAttribute('content', 'noindex,nofollow')
    }

    return () => {
      document.title = previousTitle

      if (descriptionTag) {
        if (createdDescriptionTag) {
          descriptionTag.remove()
        } else if (previousDescription === null) {
          descriptionTag.removeAttribute('content')
        } else {
          descriptionTag.setAttribute('content', previousDescription)
        }
      }

      if (robotsTag) {
        if (createdRobotsTag) {
          robotsTag.remove()
        } else if (previousRobots === null) {
          robotsTag.removeAttribute('content')
        } else {
          robotsTag.setAttribute('content', previousRobots)
        }
      }
    }
  }, [title, description, noIndex])

  return null
}
