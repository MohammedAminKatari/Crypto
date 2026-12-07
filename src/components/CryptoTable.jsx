import { assets } from '../data/mockData.js'
import useTranslation from '../i18n/useTranslation.js'

export default function CryptoTable({
  items = assets,
  showMarketDetails = false,
  emptyMessage = 'No assets found.',
}) {
  const t = useTranslation()

  if (showMarketDetails) {
    return (
      <div className="market-table-scroll">
        <div className="asset-table asset-table--market" role="table" aria-label={t('Demonstration market data')}>
          <div className="table-head" role="row">
            <span role="columnheader">{t('Cryptocurrency')}</span>
            <span role="columnheader">{t('Price (USD)')}</span>
            <span role="columnheader">{t('24h change')}</span>
            <span role="columnheader">{t('Market cap')}</span>
            <span role="columnheader">{t('24h volume')}</span>
          </div>

          {items.length > 0 ? items.map((asset) => (
            <div className="asset-row" role="row" key={asset.symbol}>
              <div className="asset-name" role="cell">
                <span className="coin-icon" style={{ background: asset.color }}>{asset.icon}</span>
                <div>
                  <strong>{asset.name}</strong>
                  <small>{asset.symbol}</small>
                </div>
              </div>
              <strong role="cell">{asset.price}</strong>
              <span className={asset.change.startsWith('-') ? 'negative' : 'positive'} role="cell">
                {asset.change}
              </span>
              <span role="cell">{asset.marketCap}</span>
              <span role="cell">{asset.volume}</span>
            </div>
          )) : (
            <p className="market-empty-state">{t(emptyMessage)}</p>
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="asset-table">
      <div className="table-head">
        <span>{t('Asset')}</span>
        <span>{t('Price')}</span>
        <span>{t('24h change')}</span>
        <span>{t('Trend')}</span>
        <span />
      </div>

      {items.map((asset) => (
        <div className="asset-row" key={asset.symbol}>
          <div className="asset-name">
            <span className="coin-icon" style={{ background: asset.color }}>{asset.icon}</span>
            <div>
              <strong>{asset.name}</strong>
              <small>{asset.symbol}</small>
            </div>
          </div>
          <strong>{asset.price}</strong>
          <span className={asset.change.startsWith('-') ? 'negative' : 'positive'}>
            {asset.change}
          </span>
          <svg className="spark" viewBox="0 0 100 32" aria-label={`${asset.name} ${t('Cryptocurrency price trend').toLowerCase()}`}>
            <path d={asset.spark} />
          </svg>
          <button className="trade-button">{t('Trade')}</button>
        </div>
      ))}
    </div>
  )
}
