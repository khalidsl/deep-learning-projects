type P = { className?: string }

export function Bottle({ className }: P) {
  return (
    <svg viewBox="0 0 60 120" className={className} aria-hidden="true">
      <rect x="22" y="2" width="16" height="10" rx="2" fill="#4CC9F0" />
      <path d="M24 12h12v14c0 6 12 10 12 24v62a6 6 0 0 1-6 6H18a6 6 0 0 1-6-6V50c0-14 12-18 12-24z" fill="#bfeaf7" fillOpacity=".85" stroke="#4CC9F0" strokeWidth="1.5" />
      <rect x="12" y="62" width="36" height="26" fill="#2D6A4F" />
      <path d="M18 40c0-6 4-8 4-12" stroke="#fff" strokeOpacity=".7" strokeWidth="2.5" strokeLinecap="round" fill="none" />
    </svg>
  )
}

export function Can({ className }: P) {
  return (
    <svg viewBox="0 0 70 100" className={className} aria-hidden="true">
      <ellipse cx="35" cy="14" rx="24" ry="6" fill="#d7dde0" />
      <path d="M11 14h48v72c0 4-11 8-24 8S11 90 11 86z" fill="#aab4b8" />
      <path d="M11 34h48v34H11z" fill="#F9C74F" />
      <path d="M17 18v70" stroke="#fff" strokeOpacity=".55" strokeWidth="4" strokeLinecap="round" />
      <ellipse cx="35" cy="14" rx="19" ry="4" fill="#eef1f2" />
    </svg>
  )
}

export function Box({ className }: P) {
  return (
    <svg viewBox="0 0 110 90" className={className} aria-hidden="true">
      <path d="M10 28 55 10l45 18v52L55 88 10 80z" fill="#c69a63" />
      <path d="M55 10 100 28 55 46 10 28z" fill="#dcb680" />
      <path d="M55 46v42L10 80V28z" fill="#b5864f" />
      <path d="M40 19 85 37" stroke="#8d6638" strokeWidth="5" />
      <path d="M20 58h22v8H20z" fill="#F1F7F3" fillOpacity=".8" />
    </svg>
  )
}

export function Jar({ className }: P) {
  return (
    <svg viewBox="0 0 80 100" className={className} aria-hidden="true">
      <rect x="16" y="4" width="48" height="14" rx="3" fill="#40916C" />
      <path d="M20 18h40c4 6 8 10 8 20v46c0 6-5 10-10 10H22c-5 0-10-4-10-10V38c0-10 4-14 8-20z" fill="#d9f1ea" fillOpacity=".75" stroke="#7fc8b0" strokeWidth="1.5" />
      <path d="M22 34v50" stroke="#fff" strokeWidth="4" strokeOpacity=".8" strokeLinecap="round" />
    </svg>
  )
}

export const materials = [
  { key: 'plastique', label: 'Plastique', Icon: Bottle, w: 'w-10' },
  { key: 'metal', label: 'Métal', Icon: Can, w: 'w-12' },
  { key: 'carton', label: 'Carton', Icon: Box, w: 'w-16' },
  { key: 'verre', label: 'Verre', Icon: Jar, w: 'w-12' },
] as const
