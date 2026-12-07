import { useState } from 'react'
import useTranslation from '../i18n/useTranslation.js'

export default function PortfolioChart() {
  const t = useTranslation()
  const [range, setRange] = useState('1M')

  return (
    <>
      <div className="chart-wrap">
        <div className="chart-grid"><i /><i /><i /><i /></div>
        <svg viewBox="0 0 650 210" preserveAspectRatio="none" aria-label={t('Portfolio performance chart')}>
          <defs>
            <linearGradient id="area" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#4f7cff" stopOpacity=".28" />
              <stop offset="100%" stopColor="#4f7cff" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path className="area" d="M0 178 C35 172 50 180 82 150 S135 140 170 155 S220 135 250 145 S292 95 330 112 S380 95 410 100 S455 52 490 72 S540 48 575 58 S620 25 650 35 L650 210 L0 210 Z" />
          <path className="line" d="M0 178 C35 172 50 180 82 150 S135 140 170 155 S220 135 250 145 S292 95 330 112 S380 95 410 100 S455 52 490 72 S540 48 575 58 S620 25 650 35" />
        </svg>
        <div className="chart-axis">
          <span>{t('Sep 1')}</span><span>{t('Sep 8')}</span><span>{t('Sep 15')}</span><span>{t('Sep 22')}</span><span>{t('Sep 30')}</span>
        </div>
      </div>
      <div className="range-row">
        {['1D', '1W', '1M', '1Y', 'ALL'].map((item) => (
          <button
            key={item}
            className={range === item ? 'active' : ''}
            onClick={() => setRange(item)}
          >
            {item}
          </button>
        ))}
      </div>
    </>
  )
}
