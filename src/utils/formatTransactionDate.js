import { getLocaleCode } from '../i18n/messages.js'

const localeByCode = {
  en: 'en-US',
  es: 'es-ES',
  fr: 'fr-FR',
}

export default function formatTransactionDate(value, language = 'English') {
  const parsedDate = new Date(value.replace(' · ', ' '))
  if (Number.isNaN(parsedDate.getTime())) return value

  const locale = localeByCode[getLocaleCode(language)]
  const date = new Intl.DateTimeFormat(locale, {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(parsedDate)
  const time = new Intl.DateTimeFormat(locale, {
    hour: 'numeric',
    minute: '2-digit',
  }).format(parsedDate)

  return `${date} · ${time}`
}
