import { useState, useEffect, useRef } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Card } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Bitcoin, Wifi, WifiOff, Moon, Sun, RefreshCw } from 'lucide-react';
import { useTheme } from '@/hooks/use-theme';
import { useToast } from '@/hooks/use-toast';
import { apiRequest } from '@/lib/queryClient';
import { QuickReferenceGrid } from './quick-reference-grid';
import { DonationSection } from './donation-section';
import { useFeatures } from '@/hooks/use-features';
import { AdvancedCalculator } from './experimental/advanced-calculator';
import { PriceCharts } from './experimental/price-charts';
import { HistoricalComparison } from './experimental/historical-comparison';
import { ContentSection } from './seo/content-section';
import { FAQSection } from './seo/faq-section';
import type { Currency, BitcoinPrice } from '@shared/schema';

export function SatoshiConverter() {
  const [selectedCurrency, setSelectedCurrency] = useState(() => {
    return localStorage.getItem('sats-converter-currency') || 'USD';
  });
  const [fiatAmount, setFiatAmount] = useState<string>('1');
  const [conversionResult, setConversionResult] = useState<any>(null);
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const currentAmountRef = useRef<number | null>(null);
  const { theme, toggleTheme } = useTheme();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const { isEnabled } = useFeatures();

  // Monitor network status
  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Initial conversion on mount
  useEffect(() => {
    if (fiatAmount && parseFloat(fiatAmount) > 0) {
      const amount = parseFloat(fiatAmount);
      currentAmountRef.current = amount;
      convertMutation.mutate({ amount, currency: selectedCurrency });
    }
  }, [selectedCurrency]); // Run on mount and currency changes

  // Fetch supported currencies
  const { data: currencies } = useQuery<Currency[]>({
    queryKey: ['/api/currencies'],
  });

  // Fetch current Bitcoin prices
  const { data: bitcoinPrices, isLoading: pricesLoading, error: pricesError } = useQuery<BitcoinPrice[]>({
    queryKey: ['/api/bitcoin/prices'],
    refetchInterval: isOnline ? 60000 : false, // Refresh every minute when online
  });

  // Get current Bitcoin price for selected currency
  const currentPrice = bitcoinPrices?.find(p => p.currency === selectedCurrency);

  // Refresh prices mutation
  const refreshPricesMutation = useMutation({
    mutationFn: async () => {
      const response = await apiRequest('POST', '/api/bitcoin/prices/refresh');
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/bitcoin/prices'] });
      toast({
        title: "Prices Updated",
        description: "Bitcoin prices have been refreshed successfully",
      });
    },
    onError: (error) => {
      toast({
        title: "Update Failed",
        description: error instanceof Error ? error.message : "Failed to refresh prices",
        variant: "destructive",
      });
    },
  });

  // Convert amount mutation
  const convertMutation = useMutation({
    mutationFn: async ({ amount, currency }: { amount: number; currency: string }) => {
      console.log('Making conversion request:', { amount, currency });
      const response = await apiRequest('POST', '/api/convert', { amount, currency });
      const data = await response.json();
      console.log('Conversion response:', data);
      return data;
    },
    onSuccess: (data) => {
      console.log('Conversion successful:', data);
      console.log('Setting conversion result:', data);
      // Only update if the result matches the current tracked amount
      if (data.fiatAmount === currentAmountRef.current) {
        setConversionResult(data);
        console.log('Result set for amount:', data.fiatAmount);
      } else {
        console.log('Ignoring stale result for amount:', data.fiatAmount, 'current:', currentAmountRef.current);
      }
    },
    onError: (error) => {
      console.error('Conversion error:', error);
      setConversionResult(null);
    },
  });

  const handleAmountChange = (value: string) => {
    setFiatAmount(value);
    const numericValue = parseFloat(value);
    
    if (value && !isNaN(numericValue) && numericValue > 0) {
      // Track the current amount we're requesting
      currentAmountRef.current = numericValue;
      convertMutation.mutate({ amount: numericValue, currency: selectedCurrency });
    } else {
      // Reset conversion data when input is cleared or invalid
      currentAmountRef.current = null;
      setConversionResult(null);
    }
  };

  const handleCurrencyChange = (currency: string) => {
    setSelectedCurrency(currency);
    localStorage.setItem('sats-converter-currency', currency);
    if (fiatAmount) {
      const numericValue = parseFloat(fiatAmount);
      if (!isNaN(numericValue) && numericValue > 0) {
        convertMutation.mutate({ amount: numericValue, currency });
      }
    }
  };

  const formatLastUpdated = (date: Date) => {
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    
    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins} minute${diffMins === 1 ? '' : 's'} ago`;
    
    const diffHours = Math.floor(diffMins / 60);
    if (diffHours < 24) return `${diffHours} hour${diffHours === 1 ? '' : 's'} ago`;
    
    const diffDays = Math.floor(diffHours / 24);
    return `${diffDays} day${diffDays === 1 ? '' : 's'} ago`;
  };

  return (
    <div className="max-w-md mx-auto bg-white dark:bg-gray-800 shadow-lg min-h-screen transition-colors">
      
      {/* Header */}
      <header className="bg-bitcoin p-4 text-white">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Bitcoin className="h-6 w-6" />
            <h1 className="text-xl font-bold">Bitcoin to Satoshi Converter</h1>
          </div>
          <div className="flex items-center space-x-3">
            {/* Network Status Indicator */}
            <div className="flex items-center space-x-1">
              <div className={`w-2 h-2 rounded-full ${isOnline ? 'bg-green-400 animate-pulse' : 'bg-red-400'}`}></div>
              <span className="text-xs">{isOnline ? 'Online' : 'Offline'}</span>
            </div>
            {/* Dark Mode Toggle */}
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-white/20 hover:bg-white/30 text-white"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </Button>
          </div>
        </div>
      </header>

      {/* Current Bitcoin Price Display */}
      <div className="bg-gray-100 dark:bg-gray-700 p-4 border-b dark:border-gray-600">
        <div className="text-center">
          <div className="text-sm text-gray-600 dark:text-gray-300">Current Bitcoin Price</div>
          {pricesLoading ? (
            <div className="animate-pulse">
              <div className="h-8 bg-gray-300 dark:bg-gray-600 rounded w-48 mx-auto mb-1"></div>
              <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-32 mx-auto"></div>
            </div>
          ) : currentPrice ? (
            <>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                {currencies?.find(c => c.code === selectedCurrency)?.symbol || '$'}
                {currentPrice.price.toLocaleString()}
              </div>
              <div className="text-xs text-gray-500 dark:text-gray-400">
                Last updated: {formatLastUpdated(new Date(currentPrice.lastUpdated))}
              </div>
            </>
          ) : (
            <div className="text-gray-500 dark:text-gray-400">Price unavailable</div>
          )}
          
          {/* Refresh Button */}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => refreshPricesMutation.mutate()}
            disabled={refreshPricesMutation.isPending || !isOnline}
            className="mt-2 text-xs text-gray-600 dark:text-gray-400 hover:text-bitcoin"
          >
            <RefreshCw className={`h-3 w-3 mr-1 ${refreshPricesMutation.isPending ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
        </div>
      </div>

      {/* Main Converter */}
      <div className="p-6 space-y-6">
        
        {/* Currency Selection */}
        <div className="space-y-2">
          <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Select Fiat Currency
          </Label>
          <Select value={selectedCurrency} onValueChange={handleCurrencyChange}>
            <SelectTrigger className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-bitcoin">
              <div className="flex items-center space-x-2 w-full">
                <span className="text-lg">{currencies?.find(c => c.code === selectedCurrency)?.flag}</span>
                <span className="flex-1 text-left">{selectedCurrency} - {currencies?.find(c => c.code === selectedCurrency)?.name}</span>
              </div>
            </SelectTrigger>
            <SelectContent>
              {currencies?.map((currency) => (
                <SelectItem key={currency.code} value={currency.code}>
                  <div className="flex items-center space-x-2">
                    <span className="text-lg">{currency.flag}</span>
                    <span>{currency.code} - {currency.name}</span>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Amount Input */}
        <div className="space-y-2">
          <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Enter Amount
          </Label>
          <div className="relative">
            <Input
              type="number"
              placeholder="0.00"
              value={fiatAmount}
              onChange={(e) => handleAmountChange(e.target.value)}
              className="w-full p-4 text-lg border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-bitcoin"
            />
            <span className="absolute right-4 top-4 text-gray-500 dark:text-gray-400 font-medium flex items-center space-x-1">
              <span className="text-lg">{currencies?.find(c => c.code === selectedCurrency)?.flag}</span>
              <span>{selectedCurrency}</span>
            </span>
          </div>
        </div>

        {/* Conversion Results */}
        <div className="space-y-3">


          {convertMutation.isPending && (
            <Card className="bg-gray-100 dark:bg-gray-700 p-6 rounded-xl">
              <div className="text-center space-y-4 animate-pulse">
                <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-24 mx-auto"></div>
                <div className="h-12 bg-gray-300 dark:bg-gray-600 rounded w-48 mx-auto"></div>
                <div className="h-3 bg-gray-300 dark:bg-gray-600 rounded w-16 mx-auto"></div>
              </div>
            </Card>
          )}

          {!convertMutation.isPending && !convertMutation.isError && (
            <Card className="bg-gradient-to-r from-[hsl(22,96%,53%)] to-[hsl(22,88%,46%)] p-8 rounded-xl text-white shadow-lg">
              <div className="space-y-6">
                {/* Header with Fiat Amount */}
                <div className="text-center border-b border-white/20 pb-4">
                  <div className="text-lg font-medium">
                    {conversionResult?.formattedFiat || `$${fiatAmount}.00`} {selectedCurrency}
                  </div>
                  <div className="text-sm opacity-75">converts to</div>
                </div>
                
                <div className="space-y-6">
                  {/* Satoshi Display (Prominent) */}
                  <div className="text-center">
                    <div className="text-sm mb-2">Satoshis</div>
                    <div className="text-4xl font-bold mb-1">
                      {conversionResult?.formattedSatoshis || 'Loading...'}
                    </div>
                    <div className="text-xs opacity-75">sats</div>
                  </div>
                  
                  {/* Bitcoin Display */}
                  <div className="text-center">
                    <div className="text-sm mb-2">Bitcoin</div>
                    <div className="text-2xl font-bold mb-1">
                      {conversionResult?.formattedBitcoin || 'Loading...'}
                    </div>
                    <div className="text-xs opacity-75">BTC</div>
                  </div>
                </div>
                
                {/* Footer with Rate Info */}
                <div className="text-center border-t border-white/20 pt-4">
                  <div className="text-xs opacity-75">
                    {conversionResult ? (
                      <>Rate: 1 BTC = {selectedCurrency === 'USD' ? '$' : selectedCurrency === 'EUR' ? '€' : selectedCurrency === 'GBP' ? '£' : '$'}{conversionResult.bitcoinPrice?.toLocaleString()} {selectedCurrency}</>
                    ) : (
                      'Fetching current Bitcoin price...'
                    )}
                  </div>
                </div>
              </div>
            </Card>
          )}

          {convertMutation.isError && (
            <Card className="bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800 p-4">
              <div className="text-red-800 dark:text-red-200 text-sm text-center">
                {convertMutation.error instanceof Error 
                  ? convertMutation.error.message 
                  : 'Failed to perform conversion'}
              </div>
            </Card>
          )}
        </div>

        {/* Quick Reference Grid */}
        <QuickReferenceGrid currency={selectedCurrency} />

        {/* Experimental Features */}
        {isEnabled('historicalData') && <HistoricalComparison />}
        {isEnabled('experimentalCharts') && <PriceCharts />}
        {isEnabled('advancedCalculator') && <AdvancedCalculator />}

        {/* SEO Content Sections */}
        <ContentSection />
        <FAQSection />

        {/* Donation Section */}
        <DonationSection />

      </div>
    </div>
  );
}
