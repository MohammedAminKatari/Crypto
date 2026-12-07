import { useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import CryptoTable from '../components/CryptoTable.jsx'
import SearchInput from '../components/SearchInput.jsx'
import { assets } from '../data/mockData.js'
import useTranslation from '../i18n/useTranslation.js'

const marketSuggestions = assets.map((asset) => ({
  label: asset.name,
  value: asset.name,
  description: `${asset.symbol} · ${asset.price}`,
  searchTerms: `${asset.change} ${asset.marketCap} ${asset.volume}`,
}))

// Shows searchable demo prices and market statistics for major cryptocurrencies.
export default function MarketsPage() {
  const t = useTranslation()
  const { searchText, onSearchChange } = useOutletContext()
  const [changeFilter, setChangeFilter] = useState('all')

  const filteredAssets = assets.filter((asset) => {
    const search = searchText.trim().toLowerCase()
    const matchesSearch = [
      asset.name,
      asset.symbol,
      asset.price,
      asset.change,
      asset.marketCap,
      asset.volume,
    ].some((value) => value.toLowerCase().includes(search))
    const change = Number.parseFloat(asset.change)
    const matchesFilter = changeFilter === 'all'
      || (changeFilter === 'gainers' && change > 0)
      || (changeFilter === 'losers' && change < 0)

    return matchesSearch && matchesFilter
  })

  const topMover = assets.reduce((best, asset) => (
    Number.parseFloat(asset.change) > Number.parseFloat(best.change) ? asset : best
  ), assets[0])

  return (
    <div className="dashboard-body">
      <div className="page-heading">
        <div>
          <span className="welcome-label">{t('CRYPTO MARKETS')}</span>
          <h1>{t('Cryptocurrency market')}</h1>
          <p>{t('Compare prices and market activity across major cryptocurrencies.')}</p>
        </div>
      </div>

      <div className="market-demo-notice" role="note">
        <strong>{t('Demonstration market data')}</strong>
        <span>{t('Prices, 24-hour changes, market caps, and volumes are mock values. They are not live market data.')}</span>
      </div>

      <section className="market-summary" aria-label={t('Market data summary')}>
        <article>
          <span>{t('Cryptocurrencies tracked')}</span>
          <strong>{t('{count} assets', { count: assets.length })}</strong>
          <small>{t('Major digital assets')}</small>
        </article>
        <article>
          <span>{t('Top 24h mover')}</span>
          <strong>{topMover.name} <b>{topMover.change}</b></strong>
          <small>{t('Based on sample 24-hour change')}</small>
        </article>
        <article>
          <span>{t('Data source')}</span>
          <strong>{t('Demo values')}</strong>
          <small>{t('For interface demonstration only')}</small>
        </article>
      </section>

      <section className="page-panel markets-panel">
        <div className="section-heading">
          <div>
            <h2>{t('Market overview')}</h2>
            <p>{t('Search or filter the demonstration listings below.')}</p>
          </div>
          <span className="panel-tag">{t('{shown} of {total} assets', { shown: filteredAssets.length, total: assets.length })}</span>
        </div>

        <div className="markets-toolbar">
          <SearchInput
            className="market-search"
            label={t('Search cryptocurrencies by name, symbol, or market data')}
            placeholder={t('Search name, symbol, price, or volume')}
            value={searchText}
            onChange={onSearchChange}
            suggestions={marketSuggestions}
            icon={(
              <svg className="search-icon" viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-4-4" />
              </svg>
            )}
            clearLabel={t('Clear cryptocurrency search')}
          />

          <label className="market-filter">
            <span>{t('24h performance')}</span>
            <select
              aria-label={t('Filter cryptocurrencies by 24-hour performance')}
              value={changeFilter}
              onChange={(event) => setChangeFilter(event.target.value)}
            >
              <option value="all">{t('All assets')}</option>
              <option value="gainers">{t('Gainers')}</option>
              <option value="losers">{t('Losers')}</option>
            </select>
          </label>
        </div>

        <CryptoTable
          items={filteredAssets}
          showMarketDetails
          emptyMessage={t('No cryptocurrencies match your search and filter.')}
        />
      </section>
    </div>
  )
}
