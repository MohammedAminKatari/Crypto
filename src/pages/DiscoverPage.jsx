import { useState } from 'react'
import { insights } from '../data/mockData.js'
import useTranslation from '../i18n/useTranslation.js'

// Displays simple educational cards and market insights.
export default function DiscoverPage() {
  const t = useTranslation()
  const [expandedInsightId, setExpandedInsightId] = useState(null)

  return (
    <div className="dashboard-body">
      <div className="page-heading">
        <div><span className="welcome-label">{t('LEARN AND EXPLORE')}</span><h1>{t('Discover')}</h1><p>{t('Helpful ideas for your crypto journey.')}</p></div>
      </div>

      <section className="discover-feature">
        <span>{t('FEATURED GUIDE')}</span>
        <h2>{t('Build your crypto knowledge, one step at a time.')}</h2>
        <p>{t('Explore market explainers, investing basics, and practical security tips.')}</p>
        <button>{t('Explore learning center')} <span>→</span></button>
        <div className="feature-orb">₿</div>
      </section>

      {/* Build one information card for each sample insight. */}
      <section className="insight-grid">
        {insights.map((insight) => {
          const isExpanded = expandedInsightId === insight.id
          const detailsId = `insight-details-${insight.id}`

          return (
            <article className={`insight-card insight-card--${insight.tone}`} key={insight.id}>
              <span>{t(insight.category)}</span>
              <h2>{t(insight.title)}</h2>
              <p>{t(insight.description)}</p>
              <div id={detailsId} className="insight-details" hidden={!isExpanded}>
                {insight.details.map((detail) => <p key={detail}>{t(detail)}</p>)}
                <small>{t('Educational content only; not personalized financial advice.')}</small>
              </div>
              <button
                type="button"
                aria-expanded={isExpanded}
                aria-controls={detailsId}
                onClick={() => setExpandedInsightId(isExpanded ? null : insight.id)}
              >
                {t(isExpanded ? 'Read less' : 'Read more')} <span aria-hidden="true">{isExpanded ? '↑' : '→'}</span>
              </button>
            </article>
          )
        })}
      </section>
    </div>
  )
}
