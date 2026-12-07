import { useNavigate } from 'react-router-dom'
import useDemoWallet from '../context/useDemoWallet.js'
import formatUsd from '../utils/formatUsd.js'
import useTranslation from '../i18n/useTranslation.js'

// Shows the user's portfolio totals and individual holdings.
export default function PortfolioPage() {
  const t = useTranslation()
  const navigate = useNavigate()
  const { availableBalance, investedBalance, totalBalance, walletAssets } = useDemoWallet()
  const cryptoValueCents = walletAssets.reduce((total, asset) => total + asset.valueCents, 0)
  const availableBalanceCents = Math.round(availableBalance * 100)
  const balancesMatch = cryptoValueCents === Math.round(investedBalance * 100)
    && cryptoValueCents + availableBalanceCents === Math.round(totalBalance * 100)

  return (
    <div className="dashboard-body">
      <div className="page-heading">
        <div><span className="welcome-label">{t('YOUR ASSETS')}</span><h1>{t('My portfolio')}</h1><p>{t('Crypto holdings and available cash, valued using mock prices.')}</p></div>
        <button
          type="button"
          className="deposit-button"
          onClick={() => navigate('/wallet', { state: { openDialog: 'deposit' } })}
        >
          <span>＋</span> {t('Add funds')}
        </button>
      </div>

      {/* Quick totals for the portfolio. */}
      <section className="portfolio-highlight">
        <div>
          <span>{t('Crypto portfolio value')}</span>
          <strong>{formatUsd(cryptoValueCents / 100)}</strong>
          <small>{t('Sum of listed holdings at mock prices')}</small>
        </div>
        <div>
          <span>{t('Available USD cash')}</span>
          <strong>{formatUsd(availableBalance)}</strong>
          <small>{t('Cash balance from your wallet')}</small>
        </div>
        <div>
          <span>{t('Total wallet value')}</span>
          <strong>{formatUsd(totalBalance)}</strong>
          <small className={balancesMatch ? undefined : 'negative'}>
            {t(balancesMatch ? 'Crypto value + available USD cash' : 'Displayed balances need review')}
          </small>
        </div>
      </section>

      {/* List each crypto asset, amount owned, and current value. */}
      <section className="page-panel">
        <div className="section-heading">
          <div><h2>{t('Your assets')}</h2><p>{t('Quantities, mock prices, and current USD market values')}</p></div>
          <span
            className="panel-tag"
            aria-label={t('{count} assets valued at {value}', {
              count: walletAssets.length,
              value: formatUsd(cryptoValueCents / 100),
            })}
          >
            {t('{count} assets · {value}', {
              count: walletAssets.length,
              value: formatUsd(cryptoValueCents / 100),
            })}
          </span>
        </div>
        <div className="holdings-table">
          <div className="holdings-row holdings-head">
            <span>{t('Asset')}</span>
            <span>{t('Current price')}</span>
            <span>{t('Quantity owned')}</span>
            <span>{t('Market value')}</span>
            <span>{t('24h change')}</span>
          </div>
          {walletAssets.map((holding) => (
            <div className="holdings-row" key={holding.symbol}>
              <div className="holding-asset">
                <span className="coin-icon" style={{ background: holding.color }}>{holding.icon}</span>
                <span><strong>{holding.name}</strong><small>{holding.symbol}</small></span>
              </div>
              <span>{holding.price}</span>
              <span>{holding.quantity}</span>
              <strong>{holding.value}</strong>
              <span className={holding.change.startsWith('-') ? 'negative' : 'positive'}>
                {holding.change}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
