import { Card } from '@/components/ui/card';
import { TrendingUp, BarChart3 } from 'lucide-react';

export function PriceCharts() {
  return (
    <Card className="bg-gradient-to-r from-blue-500 to-blue-600 p-6 rounded-xl text-white shadow-lg">
      <div className="space-y-4">
        <div className="flex items-center space-x-2">
          <BarChart3 className="h-5 w-5" />
          <h3 className="text-lg font-semibold">Price Charts</h3>
          <span className="text-xs bg-white/20 px-2 py-1 rounded">EXPERIMENTAL</span>
        </div>
        
        <div className="text-center space-y-3">
          <div className="h-32 bg-white/20 rounded-lg flex items-center justify-center">
            <TrendingUp className="h-8 w-8 opacity-60" />
          </div>
          <div className="text-sm opacity-90">
            Bitcoin price chart would appear here
          </div>
        </div>
      </div>
    </Card>
  );
}