import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Heart, Copy, Check, QrCode } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const DONATION_ADDRESS = 'bc1qdl86u3l5s90k3ynwlgsmu4h2rezknfqgdausgf';

export function DonationSection() {
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(DONATION_ADDRESS);
      setCopied(true);
      toast({
        title: "Address Copied!",
        description: "Bitcoin address has been copied to clipboard",
      });
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      toast({
        title: "Copy Failed",
        description: "Failed to copy address to clipboard",
        variant: "destructive",
      });
    }
  };

  return (
    <Card className="bg-gray-50 dark:bg-gray-700 border dark:border-gray-600">
      <Accordion type="single" collapsible className="w-full">
        <AccordionItem value="donation" className="border-none">
          <AccordionTrigger className="px-6 py-4 hover:no-underline">
            <div className="flex items-center">
              <Heart className="text-bitcoin mr-2 h-5 w-5" />
              <span className="text-lg font-semibold text-gray-900 dark:text-white">
                If you love it, show it with some sats
              </span>
            </div>
          </AccordionTrigger>
          <AccordionContent className="px-6 pb-6">
            {/* QR Code */}
            <div className="flex justify-center mb-4">
              <div className="w-40 h-40 bg-white p-2 rounded-lg border-2 border-gray-200 dark:border-gray-600">
                <img 
                  src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${DONATION_ADDRESS}`}
                  alt="Bitcoin donation QR code"
                  className="w-full h-full"
                />
              </div>
            </div>
            
            {/* Bitcoin Address */}
            <div className="space-y-3">
              <div className="text-center">
                <div className="text-sm text-gray-600 dark:text-gray-400 mb-2">Bitcoin Address</div>
                <div className="bg-white dark:bg-gray-800 p-3 rounded-lg border border-gray-200 dark:border-gray-600 break-all text-sm font-mono text-gray-900 dark:text-white">
                  {DONATION_ADDRESS}
                </div>
              </div>
              
              {/* Copy Button */}
              <Button 
                onClick={copyToClipboard}
                className="w-full bg-bitcoin hover:bg-bitcoin-dark text-white font-medium transition-colors"
                disabled={copied}
              >
                {copied ? (
                  <>
                    <Check className="mr-2 h-4 w-4" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="mr-2 h-4 w-4" />
                    Copy Address
                  </>
                )}
              </Button>
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </Card>
  );
}
