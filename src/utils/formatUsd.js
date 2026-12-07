const usdFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
})

export default function formatUsd(amount) {
  return usdFormatter.format(amount)
}
