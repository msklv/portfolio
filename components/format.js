const MONTHS = [
  'января',
  'февраля',
  'марта',
  'апреля',
  'мая',
  'июня',
  'июля',
  'августа',
  'сентября',
  'октября',
  'ноября',
  'декабря'
]

const SHORT_MONTHS = [
  'янв',
  'фев',
  'мар',
  'апр',
  'май',
  'июн',
  'июл',
  'авг',
  'сен',
  'окт',
  'ноя',
  'дек'
]

function toDate(value) {
  const date = value instanceof Date ? value : new Date(value)
  return Number.isNaN(date.getTime()) ? null : date
}

/** «2 декабря 2024» — для шапки статьи. */
export function formatDate(value) {
  const date = toDate(value)
  if (!date) return null
  return `${date.getUTCDate()} ${MONTHS[date.getUTCMonth()]} ${date.getUTCFullYear()}`
}

/** «дек 2024» — для компактных списков. */
export function formatMonth(value) {
  const date = toDate(value)
  if (!date) return null
  return `${SHORT_MONTHS[date.getUTCMonth()]} ${date.getUTCFullYear()}`
}

/** «4 мин» — из nextra readingTime. */
export function formatReadingTime(readingTime) {
  const minutes = readingTime?.minutes
  if (!minutes) return null
  return `${Math.max(1, Math.round(minutes))} мин`
}

/** Читаемые подписи для тегов, которые уже стоят в frontmatter постов. */
const TAG_LABELS = {
  speech: 'выступление',
  article: 'статья',
  devops: 'DevOps',
  management: 'менеджмент',
  agile: 'Agile',
  science: 'наука',
  data: 'данные',
  hackathon: 'хакатон',
  ai: 'AI / LLM'
}

export function tagLabel(tag) {
  return TAG_LABELS[tag] ?? tag
}
