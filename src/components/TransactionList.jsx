import useTranslation from '../i18n/useTranslation.js'
import useAuth from '../context/useAuth.js'
import formatTransactionDate from '../utils/formatTransactionDate.js'

// Displays a compact list of recent mock deposits, trades, and transfers.
export default function TransactionList({ items }) {
  const t = useTranslation()
  const { language } = useAuth()
  return (
    <div className="transaction-list">
      {items.map((transaction) => (
        <div className="transaction-row" key={transaction.id}>
          <span className={`transaction-icon transaction-icon--${transaction.tone}`}>
            {transaction.icon}
          </span>
          <div className="transaction-description">
            <strong>{t(transaction.type)} {transaction.asset}</strong>
            <small>{formatTransactionDate(transaction.date, language)}</small>
          </div>
          <div className="transaction-amount">
            <strong className={transaction.type === 'Deposit' ? 'positive' : ''}>
              {transaction.amount}
            </strong>
            <small>{t(transaction.status)}</small>
          </div>
        </div>
      ))}
    </div>
  )
}
