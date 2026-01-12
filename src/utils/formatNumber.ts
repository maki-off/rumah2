export function formatNumber(num: number | string): string {
  const numStr = typeof num === 'string' ? num : num.toString();
  const parts = numStr.split('.');

  // Форматируем целую часть с пробелами
  parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

  return parts.join('.');
}

export function formatCurrency(amount: number, currency: string = 'USD'): string {
  const formatted = formatNumber(amount);

  if (currency === 'USD') return `$${formatted}`;
  if (currency === 'RUB') return `${formatted} ₽`;
  if (currency === 'EUR') return `€${formatted}`;
  if (currency === 'CNY') return `¥${formatted}`;

  return `${formatted} ${currency}`;
}
