import { useState } from 'react'
import SearchInput from '../components/SearchInput.jsx'
import TransactionTable from '../components/TransactionTable.jsx'
import useDemoWallet from '../context/useDemoWallet.js'
import useTranslation from '../i18n/useTranslation.js'
import useAuth from '../context/useAuth.js'
import formatTransactionDate from '../utils/formatTransactionDate.js'

const transactionTypes = ['All types', 'Deposit', 'Withdrawal', 'Purchase', 'Sale']
const transactionStatuses = ['All statuses', 'Completed', 'Pending', 'Failed']
// Shows searchable mock transaction history with type and status filters.
export default function TransactionsPage() {
  const t = useTranslation()
  const { language } = useAuth()
  const { transactions } = useDemoWallet()
  const [searchText, setSearchText] = useState('')
  const [typeFilter, setTypeFilter] = useState('All types')
  const [statusFilter, setStatusFilter] = useState('All statuses')
  const transactionSuggestions = [
    ...transactionTypes.slice(1).map((type) => ({
      label: type,
      value: type,
      description: 'Transaction type',
    })),
    ...transactionStatuses.slice(1).map((status) => ({
      label: status,
      value: status,
      description: 'Transaction status',
    })),
    ...Array.from(new Map(transactions.map((transaction) => [transaction.symbol, transaction])).values())
      .map((transaction) => ({
        label: transaction.asset,
        value: transaction.asset,
        description: `${transaction.symbol} · Cryptocurrency`,
      })),
    ...transactions.map((transaction) => ({
      label: transaction.id,
      value: transaction.id,
      description: `${transaction.type} · ${transaction.asset}`,
    })),
  ]

  const filteredTransactions = transactions.filter((transaction) => {
    const search = searchText.trim().toLowerCase()
    const matchesSearch = [
      transaction.id,
      transaction.type,
      transaction.asset,
      transaction.symbol,
      transaction.amountCrypto,
      transaction.amount,
      transaction.date,
      formatTransactionDate(transaction.date, language),
      transaction.status,
    ].some((value) => value.toLowerCase().includes(search))

    const matchesType = typeFilter === 'All types' || transaction.type === typeFilter
    const matchesStatus = statusFilter === 'All statuses' || transaction.status === statusFilter

    return matchesSearch && matchesType && matchesStatus
  })

  const completedCount = transactions.filter((transaction) => transaction.status === 'Completed').length
  const pendingCount = transactions.filter((transaction) => transaction.status === 'Pending').length
  const failedCount = transactions.filter((transaction) => transaction.status === 'Failed').length

  return (
    <div className="dashboard-body">
      <div className="page-heading">
        <div>
          <span className="welcome-label">{t('ACCOUNT ACTIVITY')}</span>
          <h1>{t('Transactions')}</h1>
          <p>{t('Search and review your cryptocurrency transaction history.')}</p>
        </div>
        <span className="panel-tag transaction-demo-tag">{t('DEMO TRANSACTIONS')}</span>
      </div>

      <div className="transaction-demo-notice" role="note">
        <strong>{t('Demonstration history')}</strong>
        <span>{t('Sample amounts use mock crypto prices. Only simulated wallet actions update balances; sample pending and failed records do not. No real transfers occur.')}</span>
      </div>

      {/* Quick counts give a summary of the sample transaction statuses. */}
      <section className="transaction-summary" aria-label={t('Transaction status summary')}>
        <article>
          <span>{t('All transactions')}</span>
          <strong>{transactions.length}</strong>
          <small>{t('Sample and simulated records')}</small>
        </article>
        <article>
          <span>{t('Completed')}</span>
          <strong className="positive">{completedCount}</strong>
          <small>{t('Marked completed in demo history')}</small>
        </article>
        <article>
          <span>{t('Pending / failed')}</span>
          <strong className="transaction-attention">{t('{pending} pending · {failed} failed', { pending: pendingCount, failed: failedCount })}</strong>
          <small>{t('Sample statuses; no balance change')}</small>
        </article>
      </section>

      {/* Search and filter records by ID, cryptocurrency, type, or status. */}
      <section className="page-panel transaction-history-panel">
        <div className="section-heading">
          <div>
            <h2>{t('Transaction history')}</h2>
            <p>{t('Showing {shown} of {total} demo records', { shown: filteredTransactions.length, total: transactions.length })}</p>
          </div>
          <span className="panel-tag">{t('Demo history')}</span>
        </div>

        <div className="transaction-toolbar">
          <SearchInput
            className="transaction-search"
            label={t('Search transaction history by ID, type, cryptocurrency, amount, date, or status')}
            placeholder={t('Search ID, type, asset, amount, date, or status')}
            value={searchText}
            onChange={setSearchText}
            suggestions={transactionSuggestions}
            icon={(
              <svg className="search-icon" viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-4-4" />
              </svg>
            )}
            clearLabel={t('Clear transaction search')}
          />

          <label className="transaction-filter">
            <span>{t('Transaction type')}</span>
            <select value={typeFilter} onChange={(event) => setTypeFilter(event.target.value)}>
              {transactionTypes.map((type) => <option key={type}>{t(type)}</option>)}
            </select>
          </label>

          <label className="transaction-filter">
            <span>{t('Status')}</span>
            <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
              {transactionStatuses.map((status) => <option key={status}>{t(status)}</option>)}
            </select>
          </label>
        </div>

        <TransactionTable items={filteredTransactions} />
      </section>
    </div>
  )
}
