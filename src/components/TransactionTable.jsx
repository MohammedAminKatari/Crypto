import useTranslation from '../i18n/useTranslation.js'
import useAuth from '../context/useAuth.js'
import formatTransactionDate from '../utils/formatTransactionDate.js'

export default function TransactionTable({ items }) {
  const t = useTranslation()
  const { language } = useAuth()
  return (
    <div className="transaction-table-scroll">
      <div className="transaction-table" role="table" aria-label={t('Transaction history')}>
        <div className="transaction-table-head" role="row">
          <span role="columnheader">{t('Transaction ID')}</span>
          <span role="columnheader">{t('Type')}</span>
          <span role="columnheader">{t('Asset / currency')}</span>
          <span role="columnheader">{t('Amount')}</span>
          <span role="columnheader">{t('Date')}</span>
          <span role="columnheader">{t('Status')}</span>
        </div>
        {items.length > 0 ? items.map((transaction) => (
          <div className="transaction-table-row" role="row" key={transaction.id}>
            <span className="transaction-id" role="cell">{transaction.id}</span>
            <span className="transaction-type" role="cell">{t(transaction.type)}</span>
            <span className="transaction-crypto" role="cell">
              <span className={`transaction-coin transaction-coin--${transaction.tone}`}>
                {transaction.icon}
              </span>
              <span>
                <strong>{transaction.asset}</strong>
                <small>{transaction.symbol}</small>
              </span>
            </span>
            <span className="transaction-table-amount" role="cell">
              <strong>{transaction.amountCrypto}</strong>
              <small>{transaction.amount}</small>
            </span>
            <span className="transaction-date" role="cell">{formatTransactionDate(transaction.date, language)}</span>
            <span role="cell">
              <span className={`status-badge status-badge--${transaction.status.toLowerCase()}`}>
                <i />
                {t(transaction.status)}
              </span>
            </span>
          </div>
        )) : (
          <p className="transaction-empty-state">{t('No transactions match your search and filters.')}</p>
        )}
      </div>
    </div>
  )
}
