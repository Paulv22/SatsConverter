import { Card } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { HelpCircle } from 'lucide-react';

export function FAQSection() {
  const faqs = [
    {
      question: "What is a Satoshi?",
      answer: "A Satoshi (sat) is the smallest unit of Bitcoin, named after Bitcoin's creator Satoshi Nakamoto. One Bitcoin equals 100,000,000 Satoshis (100 million sats)."
    },
    {
      question: "How many Satoshis are in 1 Bitcoin?",
      answer: "There are exactly 100,000,000 (100 million) Satoshis in 1 Bitcoin. This makes calculations easy: 1 BTC = 100,000,000 sats."
    },
    {
      question: "How do I convert Bitcoin to Satoshis?",
      answer: "To convert Bitcoin to Satoshis, multiply the Bitcoin amount by 100,000,000. For example: 0.001 BTC = 0.001 × 100,000,000 = 100,000 sats."
    },
    {
      question: "How do I convert Satoshis to USD?",
      answer: "To convert Satoshis to USD, first convert sats to Bitcoin (divide by 100,000,000), then multiply by the current Bitcoin price in USD."
    },
    {
      question: "What currencies does this Bitcoin converter support?",
      answer: "Our Bitcoin to Satoshi converter supports 24+ major currencies including USD, EUR, GBP, JPY, CAD, AUD, INR, NGN, BRL, and many others with live exchange rates."
    },
    {
      question: "Is this Bitcoin calculator free to use?",
      answer: "Yes, our Bitcoin to Satoshi converter is completely free to use. We provide real-time Bitcoin prices and unlimited conversions at no cost."
    },
    {
      question: "How often are Bitcoin prices updated?",
      answer: "Bitcoin prices are automatically updated every 60 seconds to ensure you get the most accurate and current conversion rates."
    },
    {
      question: "Can I use this Bitcoin converter on mobile?",
      answer: "Yes, our Bitcoin to Satoshi converter is fully optimized for mobile devices and works perfectly on smartphones and tablets."
    }
  ];

  return (
    <Card className="bg-white dark:bg-gray-800 border dark:border-gray-600">
      <div className="p-6">
        <div className="flex items-center mb-6">
          <HelpCircle className="h-5 w-5 text-bitcoin mr-2" />
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            Frequently Asked Questions
          </h2>
        </div>
        
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`faq-${index}`}>
              <AccordionTrigger className="text-left hover:no-underline">
                <h3 className="text-sm font-medium text-gray-900 dark:text-white">
                  {faq.question}
                </h3>
              </AccordionTrigger>
              <AccordionContent>
                <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                  {faq.answer}
                </p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </Card>
  );
}