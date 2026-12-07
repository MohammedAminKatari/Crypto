import { useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import useDemoWallet from '../context/useDemoWallet.js'
import formatUsd from '../utils/formatUsd.js'
import useTranslation from '../i18n/useTranslation.js'

const distributionColors = ['#4c73ff', '#9b7cf6', '#28c6b7', '#ffbd59', '#f28181', '#4b556b', '#a7b3c9']

// Shows demo wallet balances and front-end-only deposit and withdrawal views.
export default function WalletPage() {
  const t = useTranslation()
  const location = useLocation()
  const navigate = useNavigate()
  const {
    availableBalance,
    investedBalance,
    totalBalance,
    walletAssets,
    deposit,
    withdraw,
  } = useDemoWallet()
  const [dialog, setDialog] = useState(() => (
    location.state?.openDialog === 'deposit' ? 'deposit' : ''
  ))
  const [selectedCurrency, setSelectedCurrency] = useState('USD')
  const [notice, setNotice] = useState(null)
  const amountInputRef = useRef(null)
  const selectedAsset = walletAssets.find((asset) => asset.symbol === selectedCurrency)
  const amountStep = selectedCurrency === 'USD' ? '0.01' : '0.00000001'
  const cryptoValueCents = walletAssets.reduce((total, asset) => total + asset.valueCents, 0)
  const displayedInvestedCents = Math.round(investedBalance * 100)
  const displayedAvailableCents = Math.round(availableBalance * 100)
  const displayedTotalCents = Math.round(totalBalance * 100)
  const balancesMatch = cryptoValueCents === displayedInvestedCents
    && displayedAvailableCents + displayedInvestedCents === displayedTotalCents

  useEffect(() => {
    if (location.state?.openDialog === 'deposit') {
      navigate(location.pathname, { replace: true, state: null })
    }
  }, [location.pathname, location.state, navigate])

  function closeDialog() {
    setDialog('')
    setNotice(null)
  }

  function handleTransaction(event, action, type) {
    event.preventDefault()
    const form = event.currentTarget
    const formData = new FormData(form)
    const currency = String(formData.get('currency'))
    const result = action(currency, Number(formData.get('amount')))

    if (!result.success) {
      setNotice({
        type: 'error',
        message: t(result.translationKey || result.message, result.translationValues),
      })
      return
    }

    if (amountInputRef.current) amountInputRef.current.value = ''
    const amountDescription = currency === 'USD'
      ? t('{amount} USD cash', { amount: result.amountLabel })
      : t('{amount} {currency} (about {value})', {
        amount: result.amountLabel,
        currency,
        value: formatUsd(result.value),
      })
    setNotice({
      type: 'success',
      message: t(
        type === 'Deposit'
          ? 'Added {amount}. Total wallet balance: {total}. Available USD cash: {available}. No real funds were transferred.'
          : 'Withdrew {amount}. Total wallet balance: {total}. Available USD cash: {available}. No real funds were transferred.',
        {
          amount: amountDescription,
          total: formatUsd(result.totalBalance),
          available: formatUsd(result.availableBalance),
        },
      ),
    })
  }

  return (
    <div className="dashboard-body">
      <div className="page-heading">
        <div>
          <span className="welcome-label">{t('ACCOUNT WALLET')}</span>
          <h1>{t('Wallet')}</h1>
          <p>{t('View your balances and explore demo wallet actions.')}</p>
        </div>
        <span className="wallet-demo-tag">{t('DEMO WALLET')}</span>
      </div>

      {/* Total wallet balance and demo action buttons. */}
      <section className="wallet-hero">
        <div className="wallet-balance-copy">
          <span>{t('Total wallet balance')}</span>
          <strong>{formatUsd(totalBalance)}</strong>
          <small>{t('Available USD cash + crypto market value')}</small>
        </div>
        <div className="wallet-actions">
          <button type="button" onClick={() => { setDialog('deposit'); setNotice(null) }}>↓ {t('Deposit')}</button>
          <button type="button" onClick={() => { setDialog('withdraw'); setNotice(null) }}>↑ {t('Withdraw')}</button>
        </div>
        <div className="wallet-hero-glow" />
      </section>

      <section className="wallet-summary">
        <article>
          <span>{t('Available USD cash')}</span>
          <strong>{formatUsd(availableBalance)}</strong>
          <small>{t('Cash available for withdrawal')}</small>
        </article>
        <article>
          <span>{t('Invested in crypto')}</span>
          <strong>{formatUsd(investedBalance)}</strong>
          <small>{t('Sum of listed crypto market values')}</small>
        </article>
        <article>
          <span>{t('Wallet status')}</span>
          <strong className={`wallet-status${balancesMatch ? '' : ' wallet-status--error'}`}>
            <i /> {t(balancesMatch ? 'In sync' : 'Check balances')}
          </strong>
          <small>{t('USD cash + crypto value = total')}</small>
        </article>
      </section>

      <section className="wallet-content-grid">
        {/* Asset list shows the quantity, price, and value of each holding. */}
        <article className="page-panel wallet-assets-panel">
          <div className="section-heading">
            <div>
              <h2>{t('Crypto balances')}</h2>
              <p>{t('Quantity, mock price, and USD market value')}</p>
            </div>
            <span className="panel-tag" aria-label={t('{count} assets · {value}', {
              count: walletAssets.length,
              value: formatUsd(cryptoValueCents / 100),
            })}>
              {t('{count} assets · {value}', { count: walletAssets.length, value: formatUsd(cryptoValueCents / 100) })}
            </span>
          </div>

          <div className="wallet-assets-list">
            {walletAssets.map((asset) => (
              <div className="wallet-asset-row" key={asset.symbol}>
                <span className="coin-icon" style={{ background: asset.color }}>{asset.icon}</span>
                <div className="wallet-asset-name">
                  <strong>{asset.name}</strong>
                  <small>{asset.symbol}</small>
                </div>
                <div className="wallet-asset-quantity">
                  <strong>{asset.quantity}</strong>
                  <small>{t('{price} each', { price: asset.price })}</small>
                </div>
                <div className="wallet-asset-value">
                  <strong>{asset.value}</strong>
                  <small className={asset.change.startsWith('-') ? 'negative' : 'positive'}>
                    {t('24h {change}', { change: asset.change })}
                  </small>
                </div>
              </div>
            ))}
          </div>
        </article>

        {/* The stacked bar and list explain how the invested balance is split. */}
        <article className="page-panel distribution-panel">
          <div className="section-heading">
            <div>
              <h2>{t('Asset distribution')}</h2>
              <p>{t('Share of invested crypto')}</p>
            </div>
          </div>

          <div className="distribution-bar" aria-label={t('Portfolio asset distribution')}>
            {walletAssets.map((asset, index) => (
              <span
                key={asset.symbol}
                title={`${asset.name}: ${asset.allocation}`}
                style={{
                  width: asset.allocation,
                  background: distributionColors[index],
                }}
              />
            ))}
          </div>

          <div className="distribution-list">
            {walletAssets.map((asset, index) => (
              <div key={asset.symbol}>
                <span>
                  <i style={{ background: distributionColors[index] }} />
                  {asset.name}
                </span>
                <strong>{asset.allocation}</strong>
              </div>
            ))}
          </div>
          <p className="wallet-disclaimer">{t('Prices and balances are sample data for demonstration only.')}</p>
        </article>
      </section>

      {dialog && (
        <div className="wallet-modal-backdrop">
          <section
            className="wallet-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="wallet-dialog-title"
          >
            <button type="button" className="wallet-modal-close" onClick={closeDialog}             aria-label={t('Close dialog')}>
              ×
            </button>
            <span className="wallet-dialog-label">{t('DEMO ONLY · NO REAL TRANSFERS')}</span>
            <h2 id="wallet-dialog-title">{t(dialog === 'deposit' ? 'Deposit funds' : 'Withdraw funds')}</h2>
            <p>
              {dialog === 'deposit'
                ? t('Choose USD cash or any listed cryptocurrency. Balances use sample market prices.')
                : t('Withdraw USD cash or crypto from your demo balances. Withdrawals cannot exceed the selected balance.')}
            </p>

            <form
              className="demo-cash-form"
              onSubmit={(event) => handleTransaction(event, dialog === 'deposit' ? deposit : withdraw, dialog === 'deposit' ? 'Deposit' : 'Withdrawal')}
            >
              <label>
                <span>{t('Currency')}</span>
                <select
                  name="currency"
                  value={selectedCurrency}
                  onChange={(event) => setSelectedCurrency(event.target.value)}
                >
                  <option value="USD">{t('USD cash (USD)')}</option>
                  {walletAssets.map((asset) => (
                    <option key={asset.symbol} value={asset.symbol}>{asset.name} ({asset.symbol})</option>
                  ))}
                </select>
              </label>
              <label>
                <span>{t('Amount ({currency})', { currency: selectedCurrency })}</span>
                <input
                  ref={amountInputRef}
                  name="amount"
                  type="number"
                  min={amountStep}
                  step={amountStep}
                  inputMode="decimal"
                  placeholder="0.00"
                  required
                />
              </label>
              {dialog === 'withdraw' && (
                <div className="demo-available-balance">
                  <span>{t('Available {currency}', { currency: selectedCurrency })}</span>
                  <strong>{selectedCurrency === 'USD' ? formatUsd(availableBalance) : selectedAsset?.quantity}</strong>
                </div>
              )}
              <p className="wallet-disclaimer">
                {selectedCurrency === 'USD'
                  ? t('USD cash updates your available balance directly.')
                  : t('Demo price: {price} per {currency}. USD totals use this sample price.', {
                    price: selectedAsset?.price,
                    currency: selectedCurrency,
                  })}
                {' '}{t('No real transfers or payment details are used.')}
              </p>
              <button type="submit" className="wallet-primary-action">
                {t(dialog === 'deposit' ? 'Simulate deposit' : 'Simulate withdrawal')}
              </button>
            </form>

            {notice && (
              <p
                className={`wallet-demo-notice${notice.type === 'error' ? ' wallet-demo-notice--error' : ''}`}
                role="status"
              >
                {notice.message}
              </p>
            )}
            <button type="button" className="wallet-cancel-action" onClick={closeDialog}>{t('Close')}</button>
          </section>
        </div>
      )}
    </div>
  )
}
