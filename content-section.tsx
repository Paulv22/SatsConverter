import { Card } from '@/components/ui/card';
import { Bitcoin, Calculator, Globe, Smartphone } from 'lucide-react';

export function ContentSection() {
  return (
    <div className="space-y-6">
      {/* Main Content */}
      <Card className="bg-white dark:bg-gray-800 border dark:border-gray-600">
        <div className="p-6">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Free Bitcoin to Satoshi Converter with Live USD Price
          </h2>
          <div className="prose prose-sm max-w-none text-gray-600 dark:text-gray-300 space-y-4">
            <p>
              Convert Bitcoin to Satoshis instantly with our free BTC to sats calculator. 
              Get real-time Bitcoin prices and calculate satoshi values across 24+ currencies 
              including USD, EUR, GBP, and more.
            </p>
            <p>
              Our Bitcoin satoshi converter provides accurate, up-to-date conversion rates 
              with live Bitcoin price data. Whether you're calculating small Bitcoin amounts 
              in satoshis or need to convert sats to USD, our calculator makes it simple.
            </p>
          </div>
        </div>
      </Card>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="bg-white dark:bg-gray-800 border dark:border-gray-600">
          <div className="p-4">
            <div className="flex items-center mb-3">
              <Calculator className="h-5 w-5 text-bitcoin mr-2" />
              <h3 className="font-semibold text-gray-900 dark:text-white">
                Instant BTC to Sats Conversion
              </h3>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-300">
              Convert any Bitcoin amount to Satoshis instantly. Our calculator 
              handles precise decimal calculations for accurate results.
            </p>
          </div>
        </Card>

        <Card className="bg-white dark:bg-gray-800 border dark:border-gray-600">
          <div className="p-4">
            <div className="flex items-center mb-3">
              <Bitcoin className="h-5 w-5 text-bitcoin mr-2" />
              <h3 className="font-semibold text-gray-900 dark:text-white">
                Live Bitcoin Price Updates
              </h3>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-300">
              Real-time Bitcoin prices updated every 60 seconds ensure 
              accurate satoshi to USD conversion rates.
            </p>
          </div>
        </Card>

        <Card className="bg-white dark:bg-gray-800 border dark:border-gray-600">
          <div className="p-4">
            <div className="flex items-center mb-3">
              <Globe className="h-5 w-5 text-bitcoin mr-2" />
              <h3 className="font-semibold text-gray-900 dark:text-white">
                24+ Currency Support
              </h3>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-300">
              Convert Bitcoin to satoshis with values in USD, EUR, GBP, JPY, 
              INR, NGN, BRL, and 20+ other major currencies.
            </p>
          </div>
        </Card>

        <Card className="bg-white dark:bg-gray-800 border dark:border-gray-600">
          <div className="p-4">
            <div className="flex items-center mb-3">
              <Smartphone className="h-5 w-5 text-bitcoin mr-2" />
              <h3 className="font-semibold text-gray-900 dark:text-white">
                Mobile-Optimized Calculator
              </h3>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-300">
              Use our Bitcoin satoshi converter on any device. Fully responsive 
              design works perfectly on mobile, tablet, and desktop.
            </p>
          </div>
        </Card>
      </div>

      {/* How to Use Section */}
      <Card className="bg-white dark:bg-gray-800 border dark:border-gray-600">
        <div className="p-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            How to Use the Bitcoin Satoshi Calculator
          </h2>
          <div className="space-y-3 text-sm text-gray-600 dark:text-gray-300">
            <div className="flex items-start space-x-3">
              <span className="flex-shrink-0 w-6 h-6 bg-bitcoin text-white rounded-full text-xs flex items-center justify-center font-bold">1</span>
              <p>Select your preferred fiat currency from 24+ supported options</p>
            </div>
            <div className="flex items-start space-x-3">
              <span className="flex-shrink-0 w-6 h-6 bg-bitcoin text-white rounded-full text-xs flex items-center justify-center font-bold">2</span>
              <p>Enter the amount you want to convert to Bitcoin and Satoshis</p>
            </div>
            <div className="flex items-start space-x-3">
              <span className="flex-shrink-0 w-6 h-6 bg-bitcoin text-white rounded-full text-xs flex items-center justify-center font-bold">3</span>
              <p>View instant results showing both Bitcoin (BTC) and Satoshi (sats) values</p>
            </div>
            <div className="flex items-start space-x-3">
              <span className="flex-shrink-0 w-6 h-6 bg-bitcoin text-white rounded-full text-xs flex items-center justify-center font-bold">4</span>
              <p>Use the quick reference grid for common conversion amounts</p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}