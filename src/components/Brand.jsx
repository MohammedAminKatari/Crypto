export default function Brand({ compact = false }) {
  return (
    <div className={`brand ${compact ? 'brand--compact' : ''}`}>
      <span className="brand-mark"><span>NA</span></span>
      {!compact && <span><strong>Northfield</strong><small>Academy</small></span>}
    </div>
  )
}
