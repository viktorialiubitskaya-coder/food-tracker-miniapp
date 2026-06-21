interface Props {
  label: string
  value: number
  target: number
  color: string
  unit?: string
}

export default function MacroRing({ label, value, target, color, unit = 'г' }: Props) {
  const pct = Math.min(value / target, 1)
  const r = 28
  const circ = 2 * Math.PI * r
  const dash = circ * pct

  return (
    <div className="flex flex-col items-center gap-1">
      <svg width="72" height="72" viewBox="0 0 72 72">
        <circle cx="36" cy="36" r={r} fill="none" stroke="#e5e7eb" strokeWidth="6" />
        <circle
          cx="36" cy="36" r={r} fill="none"
          stroke={color} strokeWidth="6"
          strokeDasharray={`${dash} ${circ}`}
          strokeLinecap="round"
          transform="rotate(-90 36 36)"
        />
        <text x="36" y="36" textAnchor="middle" dominantBaseline="middle"
          fontSize="11" fontWeight="600" fill="currentColor">
          {Math.round(value)}
        </text>
      </svg>
      <span className="text-xs text-gray-500">{label}</span>
      <span className="text-xs text-gray-400">{Math.round(target)}{unit}</span>
    </div>
  )
}
