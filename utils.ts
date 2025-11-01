import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatNumber(num: number, decimals: number = 2): string {
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(num);
}

export function formatSatoshis(sats: number): string {
  return new Intl.NumberFormat('en-US').format(sats);
}

export function formatBitcoin(btc: number): string {
  return btc.toFixed(8);
}

export function formatCurrency(amount: number, currency: string, symbol: string = '$'): string {
  if (currency === 'JPY') {
    return `${symbol}${Math.round(amount).toLocaleString()}`;
  }
  return `${symbol}${amount.toFixed(2)}`;
}

export function satoshisToBitcoin(satoshis: number): number {
  return satoshis / 100000000;
}

export function bitcoinToSatoshis(bitcoin: number): number {
  return Math.round(bitcoin * 100000000);
}

export function fiatToBitcoin(fiatAmount: number, bitcoinPrice: number): number {
  return fiatAmount / bitcoinPrice;
}

export function getTimeDifference(date: Date): string {
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  
  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins} minute${diffMins === 1 ? '' : 's'} ago`;
  
  const diffHours = Math.floor(diffMins / 60);
  if (diffHours < 24) return `${diffHours} hour${diffHours === 1 ? '' : 's'} ago`;
  
  const diffDays = Math.floor(diffHours / 24);
  return `${diffDays} day${diffDays === 1 ? '' : 's'} ago`;
}
