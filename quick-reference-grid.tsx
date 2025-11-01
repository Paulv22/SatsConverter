import { useQuery } from '@tanstack/react-query';
import type { QuickReferenceItem } from '@shared/schema';

interface QuickReferenceGridProps {
  currency: string;
}

export function QuickReferenceGrid({ currency }: QuickReferenceGridProps) {
  const { data: quickReference, isLoading, error } = useQuery<any[]>({
    queryKey: [`/api/quick-reference/${currency}`],
    enabled: !!currency,
  });

  if (isLoading) {
    return (
      <div className="space-y-3">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Quick Reference</h3>
        <div className="grid grid-cols-2 gap-3">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="bg-gray-200 dark:bg-gray-600 p-4 rounded-lg animate-pulse">
              <div className="h-4 bg-gray-300 dark:bg-gray-500 rounded mb-2"></div>
              <div className="h-6 bg-gray-300 dark:bg-gray-500 rounded mb-1"></div>
              <div className="h-3 bg-gray-300 dark:bg-gray-500 rounded"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="space-y-3">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Quick Reference</h3>
        <div className="text-center text-gray-500 dark:text-gray-400 py-8">
          Unable to load quick reference data: {error instanceof Error ? error.message : 'Unknown error'}
        </div>
      </div>
    );
  }

  if (!quickReference || quickReference.length === 0) {
    return (
      <div className="space-y-3">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Quick Reference</h3>
        <div className="text-center text-gray-500 dark:text-gray-400 py-8">
          No quick reference data available
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Quick Reference</h3>
      <div className="grid grid-cols-2 gap-3">
        {quickReference.map((item, index) => {
          // $5 (index 0) and $100 (index 3) should be orange
          // $20 (index 1) and $50 (index 2) should be white
          const isOrange = index === 0 || index === 3;
          
          return (
            <div 
              key={index}
              className={`p-4 rounded-lg text-center transition-colors ${
                isOrange 
                  ? 'bg-bitcoin text-white' 
                  : 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white border border-gray-200 dark:border-gray-600'
              }`}
            >
              <div className={`text-sm font-medium ${isOrange ? 'text-white' : 'text-gray-900 dark:text-white'}`}>
                {item.formattedFiat}
              </div>
              <div className={`text-lg font-bold ${isOrange ? 'text-white' : 'text-gray-900 dark:text-white'}`}>
                {item.formattedSatoshis}
              </div>
              <div className={`text-xs ${isOrange ? 'text-white opacity-75' : 'text-gray-500 dark:text-gray-400'}`}>
                sats
              </div>
              <div className={`text-xs mt-1 ${isOrange ? 'text-white opacity-75' : 'text-gray-500 dark:text-gray-400'}`}>
                {item.formattedBitcoin} BTC
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
