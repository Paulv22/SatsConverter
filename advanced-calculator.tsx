import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Calculator, TrendingUp } from 'lucide-react';
import { formatCurrency, formatBitcoin } from '@/lib/utils';

export function AdvancedCalculator() {
  const [targetSats, setTargetSats] = useState<string>('1,000,000');
  const [targetPrice, setTargetPrice] = useState<string>('');
  const [result, setResult] = useState<any>(null);

  // Format number with commas as user types
  const handleSatsChange = (value: string) => {
    // Remove all non-digits
    const numbers = value.replace(/[^\d]/g, '');
    // Add commas
    const formatted = numbers.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    setTargetSats(formatted);
  };

  // Get current Bitcoin price
  const { data: bitcoinPrices } = useQuery({
    queryKey: ['/api/bitcoin/prices'],
  });

  const currentBitcoinPrice = bitcoinPrices?.find((p: any) => p.currency === 'USD')?.price || 105000;

  const calculateInvestment = () => {
    // Remove commas before parsing
    const satsTarget = parseFloat(targetSats.replace(/,/g, ''));
    const priceTarget = parseFloat(targetPrice) || currentBitcoinPrice;
    
    if (!satsTarget || satsTarget <= 0) return;
    
    // Convert satoshis to Bitcoin
    const bitcoinNeeded = satsTarget / 100000000;
    
    // Calculate USD investment needed
    const usdInvestment = bitcoinNeeded * priceTarget;
    
    // Calculate at current price vs target price
    const currentUsdValue = bitcoinNeeded * currentBitcoinPrice;
    
    setResult({
      targetSats: satsTarget,
      bitcoinNeeded,
      usdInvestment,
      currentUsdValue,
      targetPrice: priceTarget,
      currentPrice: currentBitcoinPrice,
      formattedSats: satsTarget.toLocaleString(),
      formattedBitcoin: formatBitcoin(bitcoinNeeded),
      formattedInvestment: formatCurrency(usdInvestment, 'USD'),
      formattedCurrentValue: formatCurrency(currentUsdValue, 'USD'),
    });
  };

  return (
    <Card className="bg-gradient-to-r from-purple-500 to-purple-600 p-6 rounded-xl text-white shadow-lg">
      <div className="space-y-4">
        <div className="flex items-center space-x-2">
          <Calculator className="h-5 w-5" />
          <h3 className="text-lg font-semibold">Advanced Calculator</h3>
          <span className="text-xs bg-white/20 px-2 py-1 rounded">BETA</span>
        </div>
        
        <div className="space-y-3">
          <div>
            <Label className="text-sm opacity-90">Target Satoshis</Label>
            <Input
              type="text"
              placeholder="1,000,000"
              value={targetSats}
              onChange={(e) => handleSatsChange(e.target.value)}
              className="bg-white/20 border-white/30 text-white placeholder-white/60"
            />
          </div>
          
          <div>
            <Label className="text-sm opacity-90">At Bitcoin Price (leave empty for current)</Label>
            <Input
              type="number"
              placeholder={`${currentBitcoinPrice.toLocaleString()}`}
              value={targetPrice}
              onChange={(e) => setTargetPrice(e.target.value)}
              className="bg-white/20 border-white/30 text-white placeholder-white/60"
            />
          </div>
          
          <Button 
            onClick={calculateInvestment}
            className="w-full bg-white/20 hover:bg-white/30 text-white"
          >
            <TrendingUp className="h-4 w-4 mr-2" />
            Calculate Required Investment
          </Button>

          {result && (
            <div className="space-y-3 pt-3 border-t border-white/20">
              <div className="text-center">
                <div className="text-sm opacity-90 mb-2">
                  To accumulate {result.formattedSats} sats
                </div>
                <div className="text-lg font-bold">
                  You need {result.formattedBitcoin} BTC
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="text-center bg-white/10 rounded-lg p-2">
                  <div className="text-xs opacity-75">Investment Required</div>
                  <div className="text-sm font-bold">{result.formattedInvestment}</div>
                  <div className="text-xs opacity-75">at ${result.targetPrice.toLocaleString()}/BTC</div>
                </div>

                <div className="text-center bg-white/10 rounded-lg p-2">
                  <div className="text-xs opacity-75">Current Value</div>
                  <div className="text-sm font-bold">{result.formattedCurrentValue}</div>
                  <div className="text-xs opacity-75">at ${result.currentPrice.toLocaleString()}/BTC</div>
                </div>
              </div>

              {result.targetPrice !== result.currentPrice && (
                <div className="text-center bg-white/20 rounded-lg p-2">
                  <div className="text-xs">
                    {result.targetPrice > result.currentPrice ? 
                      `${((result.usdInvestment - result.currentUsdValue) / result.currentUsdValue * 100).toFixed(1)}% more expensive than current price` :
                      `${((result.currentUsdValue - result.usdInvestment) / result.usdInvestment * 100).toFixed(1)}% cheaper than current price`
                    }
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </Card>
  );
}