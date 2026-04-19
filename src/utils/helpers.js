export function formatDate(dateString) {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function getRiskColor(score) {
  if (score >= 75) return 'text-error'
  if (score >= 50) return 'text-on-error-container'
  if (score >= 25) return 'text-on-tertiary-container'
  return 'text-on-tertiary-container'
}

export function getRiskBgColor(score) {
  if (score >= 75) return 'bg-error'
  if (score >= 50) return 'bg-on-error-container'
  if (score >= 25) return 'bg-secondary'
  return 'bg-on-tertiary-container'
}

export function getRiskLabel(score) {
  if (score >= 75) return 'Critical'
  if (score >= 50) return 'High'
  if (score >= 25) return 'Medium'
  return 'Low'
}

export function getRiskBadge(score) {
  if (score >= 75) return { text: 'CRITICAL', bg: 'bg-error-container', color: 'text-on-error-container' }
  if (score >= 50) return { text: 'HIGH', bg: 'bg-error-container', color: 'text-on-error-container' }
  if (score >= 25) return { text: 'MEDIUM', bg: 'bg-secondary-container', color: 'text-on-secondary-container' }
  return { text: 'LOW', bg: 'bg-surface-container-high', color: 'text-on-surface' }
}

export function truncateText(text, maxLen = 50) {
  if (!text || text.length <= maxLen) return text
  return text.substring(0, maxLen) + '...'
}

export function generateId() {
  return Math.random().toString(36).substring(2, 9) + '-' + Date.now().toString(36)
}

export function classNames(...classes) {
  return classes.filter(Boolean).join(' ')
}
