import PortfolioChart from './PortfolioChart.jsx'
import useTranslation from '../i18n/useTranslation.js'

export default function BalanceCard({ balance, change, changePercent }) {
  const t = useTranslation()
  return (
    <article className="balance-card">
      <div className="card-label">
        <span>{t('Portfolio performance')}</span>
        <span className="performance-badge">● {t('Live demo')}</span>
      </div>
      <h2>{balance}</h2>
      <div className="balance-change"><b>{change}</b><span>{changePercent} {t('today')}</span></div>
      <PortfolioChart />
    </article>
  )
}
