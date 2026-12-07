import { useState } from 'react'
import { holdings as sampleHoldings, transactions as sampleTransactions } from '../data/mockData.js'
import formatUsd from '../utils/formatUsd.js'
import DemoWalletContext from './demoWalletContext.js'

const STORAGE_KEY = 'crypto-demo-wallet-state'
const INITIAL_AVAILABLE_BALANCE_CENTS = 60000
// Integer units avoid floating-point drift: USD uses cents and crypto uses 1e-8 units.
const CRYPTO_SCALE = 100000000
const initialCryptoBalanceUnits = Object.fromEntries(
  sampleHoldings.map((holding) => [
    holding.symbol,
    Math.round(Number.parseFloat(holding.quantity) * CRYPTO_SCALE),
  ]),
)
const sampleTransactionsById = new Map(sampleTransactions.map((transaction) => [transaction.id, transaction]))

function getAssetPriceCents(asset) {
  return Math.round(Number.parseFloat(asset.price.replace(/[$,]/g, '')) * 100)
}

function getAssetValueCents(balanceUnits, asset) {
  return Math.round((balanceUnits / CRYPTO_SCALE) * getAssetPriceCents(asset))
}

function formatCryptoUnits(balanceUnits, minimumFractionDigits = 0) {
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits,
    maximumFractionDigits: 8,
  }).format(balanceUnits / CRYPTO_SCALE)
}

function readWalletState() {
  const savedState = localStorage.getItem(STORAGE_KEY)
  if (!savedState) {
    return {
      availableBalanceCents: INITIAL_AVAILABLE_BALANCE_CENTS,
      cryptoBalanceUnits: initialCryptoBalanceUnits,
      transactions: sampleTransactions,
    }
  }

  const parsedState = JSON.parse(savedState)
  if (
    !Number.isInteger(parsedState.availableBalanceCents)
    || parsedState.availableBalanceCents < 0
    || !Array.isArray(parsedState.transactions)
  ) {
    throw new Error('Saved demo wallet data is invalid.')
  }

  const savedCryptoBalances = parsedState.cryptoBalanceUnits
    && typeof parsedState.cryptoBalanceUnits === 'object'
    && !Array.isArray(parsedState.cryptoBalanceUnits)
    ? parsedState.cryptoBalanceUnits
    : {}
  const cryptoBalanceUnits = Object.fromEntries(sampleHoldings.map((holding) => {
    const balanceUnits = savedCryptoBalances[holding.symbol] ?? initialCryptoBalanceUnits[holding.symbol]
    if (!Number.isSafeInteger(balanceUnits) || balanceUnits < 0) {
      throw new Error(`Saved ${holding.symbol} wallet balance is invalid.`)
    }
    return [holding.symbol, balanceUnits]
  }))
  const transactions = parsedState.transactions.map((transaction) => {
    const sampleTransaction = sampleTransactionsById.get(transaction.id)
    return sampleTransaction
      ? { ...transaction, amount: sampleTransaction.amount }
      : transaction
  })

  return {
    availableBalanceCents: parsedState.availableBalanceCents,
    cryptoBalanceUnits,
    transactions,
  }
}

function createTransaction(type, asset, amountLabel, valueCents, transactionCount) {
  const amount = formatUsd(valueCents / 100)
  const timestamp = new Date().toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  })

  return {
    id: `TXN-${Date.now()}-${transactionCount}`,
    type,
    asset: asset?.name ?? 'USD Cash',
    symbol: asset?.symbol ?? 'USD',
    amountCrypto: asset ? `${amountLabel} ${asset.symbol}` : `${amount} USD`,
    amount: `${type === 'Deposit' ? '+' : '-'}${amount}`,
    date: timestamp,
    status: 'Completed',
    icon: type === 'Deposit' ? '↓' : '↑',
    tone: type === 'Deposit' ? 'green' : 'purple',
  }
}

export function DemoWalletProvider({ children }) {
  const [wallet, setWallet] = useState(readWalletState)

  const walletAssets = sampleHoldings.map((holding) => {
    const balanceUnits = wallet.cryptoBalanceUnits[holding.symbol]
    const valueCents = getAssetValueCents(balanceUnits, holding)
    const minimumFractionDigits = holding.quantity.split(' ')[0].split('.')[1]?.length ?? 0

    return {
      ...holding,
      balanceUnits,
      quantity: `${formatCryptoUnits(balanceUnits, minimumFractionDigits)} ${holding.symbol}`,
      value: formatUsd(valueCents / 100),
      valueCents,
    }
  })
  const investedBalanceCents = walletAssets.reduce((total, asset) => total + asset.valueCents, 0)
  const totalBalanceCents = wallet.availableBalanceCents + investedBalanceCents
  const walletAssetsWithAllocation = walletAssets.map((asset) => {
    const allocationValue = investedBalanceCents > 0
      ? asset.valueCents / investedBalanceCents * 100
      : 0

    return {
      ...asset,
      allocationValue,
      allocation: `${allocationValue.toFixed(1)}%`,
    }
  })

  function applyTransaction(type, currency, amount) {
    if (!Number.isFinite(amount) || amount <= 0) {
      return {
        success: false,
        message: 'Enter an amount greater than zero.',
        translationKey: 'Enter an amount greater than zero.',
      }
    }

    if (currency === 'USD') {
      const amountCents = Math.round(amount * 100)
      if (!Number.isSafeInteger(amountCents) || amountCents <= 0) {
        return {
          success: false,
          message: 'Enter an amount of at least $0.01.',
          translationKey: 'Enter an amount of at least {minimum}.',
          translationValues: { minimum: '$0.01' },
        }
      }

      if (type === 'Withdrawal' && amountCents > wallet.availableBalanceCents) {
        return {
          success: false,
          message: `Amount exceeds your available USD balance of ${formatUsd(wallet.availableBalanceCents / 100)}.`,
          translationKey: 'Amount exceeds your available USD balance of {balance}.',
          translationValues: { balance: formatUsd(wallet.availableBalanceCents / 100) },
        }
      }

      const balanceChange = type === 'Deposit' ? amountCents : -amountCents
      const nextWallet = {
        ...wallet,
        availableBalanceCents: wallet.availableBalanceCents + balanceChange,
        transactions: [
          createTransaction(type, null, '', amountCents, wallet.transactions.length),
          ...wallet.transactions,
        ],
      }

      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextWallet))
      setWallet(nextWallet)

      return {
        success: true,
        amountLabel: formatUsd(amountCents / 100),
        value: amountCents / 100,
        availableBalance: nextWallet.availableBalanceCents / 100,
        totalBalance: (nextWallet.availableBalanceCents + investedBalanceCents) / 100,
      }
    }

    const asset = sampleHoldings.find((holding) => holding.symbol === currency)
    if (!asset) {
      return {
        success: false,
        message: 'Choose a supported demo currency.',
        translationKey: 'Choose a supported demo currency.',
      }
    }

    const amountUnits = Math.round(amount * CRYPTO_SCALE)
    if (!Number.isSafeInteger(amountUnits) || amountUnits <= 0) {
      return {
        success: false,
        message: `Enter at least 0.00000001 ${currency}.`,
        translationKey: 'Enter at least {minimum} {currency}.',
        translationValues: { minimum: '0.00000001', currency },
      }
    }

    const currentBalanceUnits = wallet.cryptoBalanceUnits[currency]
    if (type === 'Withdrawal' && amountUnits > currentBalanceUnits) {
      return {
        success: false,
        message: `Amount exceeds your available ${currency} balance of ${formatCryptoUnits(currentBalanceUnits)}.`,
        translationKey: 'Amount exceeds your available {currency} balance of {balance}.',
        translationValues: { currency, balance: formatCryptoUnits(currentBalanceUnits) },
      }
    }

    const balanceChange = type === 'Deposit' ? amountUnits : -amountUnits
    const nextBalanceUnits = currentBalanceUnits + balanceChange
    if (!Number.isSafeInteger(nextBalanceUnits) || nextBalanceUnits < 0) {
      return {
        success: false,
        message: 'That amount is too large for this demo wallet.',
        translationKey: 'That amount is too large for this demo wallet.',
      }
    }

    const valueCents = getAssetValueCents(amountUnits, asset)
    if (!Number.isSafeInteger(valueCents)) {
      return {
        success: false,
        message: 'That amount is too large for this demo wallet.',
        translationKey: 'That amount is too large for this demo wallet.',
      }
    }
    const nextWallet = {
      ...wallet,
      cryptoBalanceUnits: {
        ...wallet.cryptoBalanceUnits,
        [currency]: nextBalanceUnits,
      },
      transactions: [
        createTransaction(
          type,
          asset,
          formatCryptoUnits(amountUnits),
          valueCents,
          wallet.transactions.length,
        ),
        ...wallet.transactions,
      ],
    }

    const nextInvestedBalanceCents = sampleHoldings.reduce(
      (total, holding) => total + getAssetValueCents(nextWallet.cryptoBalanceUnits[holding.symbol], holding),
      0,
    )
    const nextTotalBalanceCents = nextWallet.availableBalanceCents + nextInvestedBalanceCents

    localStorage.setItem(STORAGE_KEY, JSON.stringify(nextWallet))
    setWallet(nextWallet)

    return {
      success: true,
      amountLabel: formatCryptoUnits(amountUnits),
      value: valueCents / 100,
      availableBalance: nextWallet.availableBalanceCents / 100,
      totalBalance: nextTotalBalanceCents / 100,
    }
  }

  function deposit(currency, amount) {
    return applyTransaction('Deposit', currency, amount)
  }

  function withdraw(currency, amount) {
    return applyTransaction('Withdrawal', currency, amount)
  }

  const value = {
    availableBalance: wallet.availableBalanceCents / 100,
    investedBalance: investedBalanceCents / 100,
    totalBalance: totalBalanceCents / 100,
    walletAssets: walletAssetsWithAllocation,
    transactions: wallet.transactions,
    deposit,
    withdraw,
  }

  return <DemoWalletContext.Provider value={value}>{children}</DemoWalletContext.Provider>
}
