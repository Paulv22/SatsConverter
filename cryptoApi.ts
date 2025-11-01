import type { Currency } from "@shared/schema";

export interface CryptoApiResponse {
  bitcoin: {
    [currency: string]: number;
  };
}

export class CryptoApiService {
  private readonly baseUrl = 'https://api.coingecko.com/api/v3';
  private readonly supportedCurrencies: Currency[] = [
    // Original currencies
    { code: 'USD', name: 'US Dollar', symbol: '$', flag: '🇺🇸' },
    { code: 'EUR', name: 'Euro', symbol: '€', flag: '🇪🇺' },
    { code: 'GBP', name: 'British Pound', symbol: '£', flag: '🇬🇧' },
    { code: 'JPY', name: 'Japanese Yen', symbol: '¥', flag: '🇯🇵' },
    { code: 'CAD', name: 'Canadian Dollar', symbol: 'C$', flag: '🇨🇦' },
    { code: 'AUD', name: 'Australian Dollar', symbol: 'A$', flag: '🇦🇺' },
    
    // Top Bitcoin adoption countries
    { code: 'INR', name: 'Indian Rupee', symbol: '₹', flag: '🇮🇳' },
    { code: 'NGN', name: 'Nigerian Naira', symbol: '₦', flag: '🇳🇬' },
    { code: 'IDR', name: 'Indonesian Rupiah', symbol: 'Rp', flag: '🇮🇩' },
    { code: 'VND', name: 'Vietnamese Dong', symbol: '₫', flag: '🇻🇳' },
    { code: 'BRL', name: 'Brazilian Real', symbol: 'R$', flag: '🇧🇷' },
    { code: 'MXN', name: 'Mexican Peso', symbol: '$', flag: '🇲🇽' },
    { code: 'ARS', name: 'Argentine Peso', symbol: '$', flag: '🇦🇷' },
    { code: 'VES', name: 'Venezuelan Bolívar', symbol: 'Bs', flag: '🇻🇪' },
    { code: 'TRY', name: 'Turkish Lira', symbol: '₺', flag: '🇹🇷' },
    { code: 'SGD', name: 'Singapore Dollar', symbol: 'S$', flag: '🇸🇬' },
    { code: 'AED', name: 'UAE Dirham', symbol: 'د.إ', flag: '🇦🇪' },
    { code: 'CHF', name: 'Swiss Franc', symbol: 'CHF', flag: '🇨🇭' },
    { code: 'KRW', name: 'Korean Won', symbol: '₩', flag: '🇰🇷' },
    { code: 'THB', name: 'Thai Baht', symbol: '฿', flag: '🇹🇭' },
    { code: 'PHP', name: 'Philippine Peso', symbol: '₱', flag: '🇵🇭' },
    { code: 'ZAR', name: 'South African Rand', symbol: 'R', flag: '🇿🇦' },
    
    // Additional requested currencies
    { code: 'RUB', name: 'Russian Ruble', symbol: '₽', flag: '🇷🇺' },
    { code: 'CNY', name: 'Chinese Yuan', symbol: '¥', flag: '🇨🇳' }
  ];

  async getCurrentBitcoinPrices(): Promise<{ [currency: string]: number }> {
    try {
      const currencies = this.supportedCurrencies.map(c => c.code.toLowerCase()).join(',');
      const response = await fetch(
        `${this.baseUrl}/simple/price?ids=bitcoin&vs_currencies=${currencies}`
      );

      if (!response.ok) {
        throw new Error(`API request failed: ${response.status}`);
      }

      const data: CryptoApiResponse = await response.json();
      
      // Convert to uppercase currency codes
      const prices: { [currency: string]: number } = {};
      Object.entries(data.bitcoin).forEach(([currency, price]) => {
        prices[currency.toUpperCase()] = price;
      });

      return prices;
    } catch (error) {
      console.error('Failed to fetch Bitcoin prices:', error);
      throw new Error('Unable to fetch current Bitcoin prices. Please check your internet connection.');
    }
  }

  getSupportedCurrencies(): Currency[] {
    return this.supportedCurrencies;
  }

  convertToBitcoin(fiatAmount: number, bitcoinPrice: number): number {
    return fiatAmount / bitcoinPrice;
  }

  convertToSatoshis(bitcoinAmount: number): number {
    return Math.round(bitcoinAmount * 100000000); // 1 BTC = 100,000,000 sats
  }

  formatSatoshis(satoshis: number): string {
    return satoshis.toLocaleString();
  }

  formatBitcoin(bitcoin: number): string {
    return bitcoin.toFixed(8);
  }

  formatFiat(amount: number, currency: string): string {
    const currencyData = this.supportedCurrencies.find(c => c.code === currency);
    const symbol = currencyData?.symbol || '$';
    
    if (currency === 'JPY') {
      return `${symbol}${Math.round(amount).toLocaleString()}`;
    }
    
    return `${symbol}${amount.toFixed(2)}`;
  }
}

export const cryptoApi = new CryptoApiService();
