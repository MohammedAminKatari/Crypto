import BalanceCard from '../components/BalanceCard.jsx'
import CryptoTable from '../components/CryptoTable.jsx'
import TransactionList from '../components/TransactionList.jsx'
import { assets } from '../data/mockData.js'
import { useNavigate } from 'react-router-dom'
import useDemoWallet from '../context/useDemoWallet.js'
import formatUsd from '../utils/formatUsd.js'
import useTranslation from '../i18n/useTranslation.js'

const allocationColors = ['#4c73ff', '#9b7cf6', '#28c6b7', '#ffbd59', '#f28181', '#4b556b', '#a7b3c9']

function getAllocationGradient(walletAssets) {
  let start = 0
  const segments = walletAssets.map((asset, index) => {
    const end = start + asset.allocationValue
    const segment = `${allocationColors[index]} ${start}% ${end}%`
    start = end
    return segment
  })

  return start > 0
    ? `conic-gradient(${segments.join(', ')})`
    : 'conic-gradient(#30394b 0 100%)'
}

// Main dashboard page with balances, chart, assets, and recent activity.
export default function OverviewPage({ user }) {
  const t = useTranslation()
  const navigate = useNavigate()
  const {
    availableBalance,
    investedBalance,
    totalBalance,
    walletAssets,
    transactions,
  } = useDemoWallet()
  const otherAllocation = walletAssets
    .slice(3)
    .reduce((total, asset) => total + asset.allocationValue, 0)
  const summaryStats = [
    { label: 'Account balance', value: formatUsd(totalBalance), detail: 'Across all your assets', icon: '$', tone: 'blue' },
    { label: 'Available balance', value: formatUsd(availableBalance), detail: 'Ready to invest', icon: '↓', tone: 'cyan' },
    { label: 'Portfolio value', value: formatUsd(investedBalance), detail: 'Your invested assets', icon: '◒', tone: 'purple' },
    { label: 'Total profit / loss', value: '+$1,284.72', detail: '+15.8% overall', icon: '↗', tone: 'green' },
    { label: "Today's profit / loss", value: '+$126.40', detail: '+1.36% today', icon: '◷', tone: 'orange' },
  ]

  return (
    <div className="dashboard-body">
      <div className="page-heading">
        <div>
          <span className="welcome-label">{t('YOUR PORTFOLIO')}</span>
          <h1>{t('Welcome back, {name}', { name: user })}</h1>
          <p>{t('Here’s your investment snapshot for today.')}</p>
        </div>
        <button
          type="button"
          className="deposit-button"
          onClick={() => navigate('/wallet', { state: { openDialog: 'deposit' } })}
        >
          <span>＋</span> {t('Deposit')}
        </button>
      </div>

      {/* Show the account balances and daily performance. */}
      <section className="summary-grid" aria-label={t('Account and portfolio summary')}>
        {summaryStats.map((stat) => (
          <article className={`summary-card summary-card--${stat.tone}`} key={stat.label}>
            <div className="summary-card-top">
              <span>{t(stat.label)}</span>
              <span className="summary-icon">{stat.icon}</span>
            </div>
            <strong>{stat.value}</strong>
            <small>{t(stat.detail)}</small>
          </article>
        ))}
      </section>

      {/* Show the portfolio chart beside its asset allocation. */}
      <section className="overview-grid">
        <BalanceCard balance={formatUsd(investedBalance)} change="+$126.40" changePercent="+1.36%" />

        <article className="allocation-card">
          <div className="card-label"><span>{t('Portfolio allocation')}</span><button aria-label={t('Options')}>•••</button></div>
          <div className="donut" style={{ background: getAllocationGradient(walletAssets) }}>
            <div><strong>{formatUsd(investedBalance)}</strong><span>{t('Invested')}</span></div>
          </div>
          <div className="allocation-list">
            {walletAssets.slice(0, 3).map((asset, index) => (
              <div key={asset.symbol}>
                <span><i className="dot" style={{ background: allocationColors[index] }} />{asset.name}</span>
                <strong>{asset.allocation}</strong>
              </div>
            ))}
            <div>
              <span><i className="dot other" />{t('Other assets')}</span>
              <strong>{otherAllocation.toFixed(1)}%</strong>
            </div>
          </div>
        </article>
      </section>

      {/* Reuse shared components for the asset and transaction lists. */}
      <section className="bottom-grid">
        <article className="market-section">
          <div className="section-heading">
            <div><h2>{t('Market watchlist')}</h2><p>{t('Top assets by market activity')}</p></div>
            <button onClick={() => navigate('/markets')}>{t('View all')} <span>→</span></button>
          </div>
          <CryptoTable items={assets.slice(0, 4)} />
        </article>

        <article className="transactions-section">
          <div className="section-heading">
            <div><h2>{t('Recent transactions')}</h2><p>{t('Your latest account activity')}</p></div>
            <button onClick={() => navigate('/transactions')}>{t('See all')} <span>→</span></button>
          </div>
          <TransactionList items={transactions.slice(0, 7)} />
        </article>
      </section>
    </div>
  )
}
