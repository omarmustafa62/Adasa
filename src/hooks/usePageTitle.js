import { useEffect } from 'react'

const SITE_NAME = 'عدسة'

export function usePageTitle(title) {
  useEffect(() => {
    document.title = title
      ? `${title} — ${SITE_NAME}`
      : `${SITE_NAME} — عالم التصوير الفوتوغرافي`
  }, [title])
}
