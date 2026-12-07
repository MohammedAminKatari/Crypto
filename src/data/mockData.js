// Sample market values used by the frontend demo.
import formatUsd from '../utils/formatUsd.js'

export const assets = [
  {
    symbol: 'BTC',
    name: 'Bitcoin',
    icon: '₿',
    price: '$67,432.80',
    change: '+2.48%',
    marketCap: '$1.33T',
    volume: '$28.4B',
    color: '#f7931a',
    spark: 'm1 26 C12 24,16 21,25 23 S39 12,48 16 S62 5,73 9 S88 3,99 7',
  },
  {
    symbol: 'ETH',
    name: 'Ethereum',
    icon: '◆',
    price: '$3,512.46',
    change: '+1.62%',
    marketCap: '$421.8B',
    volume: '$14.2B',
    color: '#627eea',
    spark: 'm1 27 C10 23,16 25,24 19 S38 23,47 16 S60 18,70 10 S88 12,99 5',
  },
  {
    symbol: 'USDT',
    name: 'Tether',
    icon: '₮',
    price: '$1.00',
    change: '+0.01%',
    marketCap: '$112.4B',
    volume: '$42.7B',
    color: '#26a17b',
    spark: 'm1 16 C12 15,20 17,30 16 S45 15,55 16 S70 15,80 16 S92 15,99 16',
  },
  {
    symbol: 'SOL',
    name: 'Solana',
    icon: '≋',
    price: '$174.22',
    change: '+5.16%',
    marketCap: '$77.8B',
    volume: '$3.6B',
    color: '#111',
    spark: 'm1 27 C10 28,17 20,27 22 S39 10,48 15 S61 7,72 11 S88 4,99 7',
  },
  {
    symbol: 'BNB',
    name: 'BNB',
    icon: '◆',
    price: '$602.15',
    change: '+0.82%',
    marketCap: '$88.1B',
    volume: '$1.9B',
    color: '#f3ba2f',
    spark: 'm1 24 C12 22,19 24,29 18 S43 19,53 13 S68 17,78 9 S92 12,99 6',
  },
  {
    symbol: 'XRP',
    name: 'XRP',
    icon: '✕',
    price: '$1.49',
    change: '-0.74%',
    marketCap: '$84.6B',
    volume: '$2.1B',
    color: '#23292f',
    spark: 'm1 8 C12 11,18 6,29 12 S43 17,54 13 S69 22,80 17 S92 21,99 23',
  },
  {
    symbol: 'ADA',
    name: 'Cardano',
    icon: '₳',
    price: '$0.56',
    change: '+1.21%',
    marketCap: '$19.7B',
    volume: '$418.2M',
    color: '#3468d4',
    spark: 'm1 25 C12 21,19 23,28 20 S40 16,50 18 S64 9,75 12 S90 5,99 7',
  },
]

// Example transaction history for the frontend demo only.
const sampleTransactions = [
  {
    id: 'TXN-20481',
    type: 'Purchase',
    asset: 'Bitcoin',
    symbol: 'BTC',
    amountCrypto: '0.0062 BTC',
    date: 'Nov 24, 2026 · 10:42 AM',
    status: 'Completed',
    icon: '₿',
    tone: 'orange',
  },
  {
    id: 'TXN-20480',
    type: 'Deposit',
    asset: 'Tether',
    symbol: 'USDT',
    amountCrypto: '600.00 USDT',
    date: 'Nov 24, 2026 · 9:18 AM',
    status: 'Completed',
    icon: '↓',
    tone: 'green',
  },
  {
    id: 'TXN-20479',
    type: 'Purchase',
    asset: 'Ethereum',
    symbol: 'ETH',
    amountCrypto: '0.0528 ETH',
    date: 'Nov 23, 2026 · 4:26 PM',
    status: 'Pending',
    icon: '◆',
    tone: 'purple',
  },
  {
    id: 'TXN-20478',
    type: 'Withdrawal',
    asset: 'Solana',
    symbol: 'SOL',
    amountCrypto: '1.2500 SOL',
    date: 'Nov 22, 2026 · 1:05 PM',
    status: 'Failed',
    icon: '↑',
    tone: 'purple',
  },
  {
    id: 'TXN-20477',
    type: 'Sale',
    asset: 'Bitcoin',
    symbol: 'BTC',
    amountCrypto: '0.0030 BTC',
    date: 'Nov 21, 2026 · 11:32 AM',
    status: 'Completed',
    icon: '₿',
    tone: 'orange',
  },
  {
    id: 'TXN-20476',
    type: 'Deposit',
    asset: 'Ethereum',
    symbol: 'ETH',
    amountCrypto: '0.1000 ETH',
    date: 'Nov 20, 2026 · 8:14 AM',
    status: 'Pending',
    icon: '↓',
    tone: 'green',
  },
  {
    id: 'TXN-20475',
    type: 'Withdrawal',
    asset: 'Tether',
    symbol: 'USDT',
    amountCrypto: '125.00 USDT',
    date: 'Nov 18, 2026 · 2:47 PM',
    status: 'Completed',
    icon: '↑',
    tone: 'green',
  },
]

export const transactions = sampleTransactions.map((transaction) => {
  const asset = assets.find((item) => item.symbol === transaction.symbol)
  if (!asset) {
    throw new Error(`Unknown asset in sample transaction ${transaction.id}.`)
  }

  const quantity = Number.parseFloat(transaction.amountCrypto)
  const unitPrice = Number.parseFloat(asset.price.replace(/[$,]/g, ''))
  if (!Number.isFinite(quantity) || !Number.isFinite(unitPrice)) {
    throw new Error(`Invalid amount in sample transaction ${transaction.id}.`)
  }

  const amountCents = Math.round(quantity * unitPrice * 100)
  const sign = transaction.type === 'Purchase' || transaction.type === 'Withdrawal' ? '-' : '+'

  return {
    ...transaction,
    amount: `${sign}${formatUsd(amountCents / 100)}`,
  }
})

// Example assets owned by the demo account.
export const holdings = [
  { ...assets[0], quantity: '0.0793 BTC', value: '$5,347.42', allocation: '56.9%' },
  { ...assets[1], quantity: '0.5980 ETH', value: '$2,100.45', allocation: '22.3%' },
  { ...assets[2], quantity: '900.00 USDT', value: '$900.00', allocation: '9.6%' },
  { ...assets[3], quantity: '3.0000 SOL', value: '$522.66', allocation: '5.6%' },
  { ...assets[4], quantity: '0.5000 BNB', value: '$301.08', allocation: '3.2%' },
  { ...assets[5], quantity: '100.0000 XRP', value: '$149.00', allocation: '1.6%' },
  { ...assets[6], quantity: '141.77 ADA', value: '$79.39', allocation: '0.8%' },
]

// Example learning cards shown on the Discover page.
export const insights = [
  {
    id: 'market-movements',
    category: 'MARKET UPDATE',
    title: 'What’s moving the crypto market this week?',
    description: 'A quick look at the latest trends across Bitcoin, Ethereum, and the wider market.',
    tone: 'blue',
    details: [
      'Crypto prices can move because of liquidity, regulation, macroeconomic news, and project-specific developments.',
      'Compare longer-term trends and trading volume instead of relying on a single daily move. Prices in this demo are illustrative, not live data.',
    ],
  },
  {
    id: 'portfolio-diversification',
    category: 'LEARN',
    title: 'A beginner’s guide to portfolio diversification',
    description: 'Explore how different digital assets can fit into a balanced investment plan.',
    tone: 'purple',
    details: [
      'Diversification spreads exposure across assets, but cryptocurrencies can move together and remain high risk. Holding several coins does not guarantee protection from losses.',
      'Consider your goals, time horizon, and tolerance for risk. Avoid investing money you cannot afford to lose.',
    ],
  },
  {
    id: 'account-security',
    category: 'SECURITY',
    title: 'Simple ways to protect your crypto account',
    description: 'Build good security habits and keep your account information protected.',
    tone: 'green',
    details: [
      'Use a unique password and enable two-factor authentication. Keep recovery codes private and store them securely.',
      'Be cautious with unexpected links and requests for passwords, verification codes, or wallet recovery phrases. This demo never asks for real financial credentials.',
    ],
  },
]
