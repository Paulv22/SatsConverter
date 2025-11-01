import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Card } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { TrendingDown, Home, Car, Laptop } from 'lucide-react';
import { formatBitcoin, formatCurrency } from '@/lib/utils';

interface HistoricalItem {
  id: string;
  name: string;
  icon: typeof Home;
  price: number; // Current USD price
}

interface HistoricalData {
  year: number;
  bitcoinPrice: number; // Bitcoin price in USD for that year
}

const HISTORICAL_ITEMS: HistoricalItem[] = [
  { id: 'house', name: 'Average US House', icon: Home, price: 420000 },
  { id: 'lambo', name: 'Lambo Huracan', icon: Car, price: 248000 },
  { id: 'laptop', name: 'MacBook Pro', icon: Laptop, price: 2500 },
];

// Format price with commas
const formatPrice = (price: number): string => {
  return `$${price.toLocaleString('en-US')}`;
};

const HISTORICAL_BITCOIN_PRICES: HistoricalData[] = [
  { year: 2017, bitcoinPrice: 13880 }, // Average 2017 price
  { year: 2018, bitcoinPrice: 6500 },
  { year: 2019, bitcoinPrice: 7200 },
  { year: 2020, bitcoinPrice: 11500 },
  { year: 2021, bitcoinPrice: 47500 },
  { year: 2022, bitcoinPrice: 21000 },
  { year: 2023, bitcoinPrice: 29500 },
  { year: 2024, bitcoinPrice: 65964 }, // Average 2024 price
];

// Format Bitcoin price with commas
const formatBitcoinPrice = (price: number): string => {
  return price.toLocaleString('en-US');
};

export function HistoricalComparison() {
  const [selectedItem, setSelectedItem] = useState('house');
  const [selectedYear, setSelectedYear] = useState('2017');

  const { data: currentPrices } = useQuery({
    queryKey: ['/api/bitcoin/prices'],
  });

  const currentBitcoinPrice = Array.isArray(currentPrices) ? currentPrices.find((p: any) => p.currency === 'USD')?.price || 118000 : 118000;
  const selectedItemData = HISTORICAL_ITEMS.find(item => item.id === selectedItem);
  
  // Handle both historical years and "current"
  const getComparisonPrice = () => {
    if (selectedYear === 'current') {
      return currentBitcoinPrice;
    }
    const historicalData = HISTORICAL_BITCOIN_PRICES.find(data => data.year.toString() === selectedYear);
    return historicalData?.bitcoinPrice || currentBitcoinPrice;
  };

  const comparisonBitcoinPrice = getComparisonPrice();

  const calculateBitcoinCost = (itemPrice: number, bitcoinPrice: number) => {
    return itemPrice / bitcoinPrice;
  };

  const comparisonBitcoinCost = selectedItemData 
    ? calculateBitcoinCost(selectedItemData.price, comparisonBitcoinPrice)
    : 0;

  const currentBitcoinCost = selectedItemData 
    ? calculateBitcoinCost(selectedItemData.price, currentBitcoinPrice)
    : 0;



  return (
    <Card className="bg-gradient-to-r from-green-600 to-green-700 p-6 rounded-xl text-white shadow-lg">
      <div className="space-y-4">
        <div className="flex items-center space-x-2">
          <TrendingDown className="h-5 w-5" />
          <h3 className="text-lg font-semibold">Bitcoin's Deflationary Power</h3>
          <span className="text-xs bg-white/20 px-2 py-1 rounded">HISTORICAL</span>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-sm opacity-90 block mb-1">Item</label>
            <Select value={selectedItem} onValueChange={setSelectedItem}>
              <SelectTrigger className="bg-white/20 border-white/30 text-white">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {HISTORICAL_ITEMS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <SelectItem key={item.id} value={item.id}>
                      <div className="flex items-center space-x-2">
                        <Icon className="h-4 w-4" />
                        <span>{item.name}</span>
                      </div>
                    </SelectItem>
                  );
                })}
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="text-sm opacity-90 block mb-1">Year</label>
            <Select value={selectedYear} onValueChange={setSelectedYear}>
              <SelectTrigger className="bg-white/20 border-white/30 text-white">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="current">Current (2025)</SelectItem>
                {HISTORICAL_BITCOIN_PRICES.map((data) => (
                  <SelectItem key={data.year} value={data.year.toString()}>
                    {data.year}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="space-y-4 pt-2">
          <div className="text-center">
            <div className="text-sm opacity-90">
              {selectedItemData?.name || 'Loading...'} ({selectedItemData ? formatPrice(selectedItemData.price) : '$0'})
            </div>
            <div className="text-xs opacity-75 mt-1">
              Bitcoin price: ${formatBitcoinPrice(comparisonBitcoinPrice)} {selectedYear === 'current' ? '(current)' : `in ${selectedYear}`}
            </div>
          </div>

          <div className="text-center bg-white/10 rounded-lg p-4">
            <div className="text-sm opacity-75 mb-2">Bitcoin Cost {selectedYear === 'current' ? 'Today' : `in ${selectedYear}`}</div>
            <div className="text-3xl font-bold">{formatBitcoin(comparisonBitcoinCost)}</div>
            <div className="text-sm opacity-75 mt-1">BTC</div>
          </div>



          <div className="text-xs text-center opacity-75 text-white/60">
            Based on yearly average Bitcoin prices showing deflationary benefits
          </div>
        </div>
      </div>
    </Card>
  );
}