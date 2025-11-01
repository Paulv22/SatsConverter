import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { cryptoApi } from "./services/cryptoApi";
import { insertBitcoinPriceSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  
  // Get current Bitcoin prices for all supported currencies
  app.get("/api/bitcoin/prices", async (req, res) => {
    try {
      const prices = await storage.getAllBitcoinPrices();
      res.json(prices);
    } catch (error) {
      console.error("Failed to get Bitcoin prices:", error);
      res.status(500).json({ message: "Failed to retrieve Bitcoin prices" });
    }
  });

  // Get Bitcoin price for specific currency
  app.get("/api/bitcoin/price/:currency", async (req, res) => {
    try {
      const { currency } = req.params;
      const price = await storage.getBitcoinPrice(currency.toUpperCase());
      
      if (!price) {
        return res.status(404).json({ message: `Price not found for currency: ${currency}` });
      }
      
      res.json(price);
    } catch (error) {
      console.error("Failed to get Bitcoin price:", error);
      res.status(500).json({ message: "Failed to retrieve Bitcoin price" });
    }
  });

  // Update Bitcoin prices from external API
  app.post("/api/bitcoin/prices/refresh", async (req, res) => {
    try {
      const currentPrices = await cryptoApi.getCurrentBitcoinPrices();
      const updatedPrices = [];

      for (const [currency, price] of Object.entries(currentPrices)) {
        const updatedPrice = await storage.updateBitcoinPrice({
          currency,
          price
        });
        updatedPrices.push(updatedPrice);
      }

      res.json({
        message: "Bitcoin prices updated successfully",
        prices: updatedPrices,
        updatedAt: new Date().toISOString()
      });
    } catch (error) {
      console.error("Failed to refresh Bitcoin prices:", error);
      res.status(500).json({ 
        message: "Failed to refresh Bitcoin prices", 
        error: error instanceof Error ? error.message : "Unknown error"
      });
    }
  });

  // Get supported currencies
  app.get("/api/currencies", (req, res) => {
    try {
      const currencies = cryptoApi.getSupportedCurrencies();
      res.json(currencies);
    } catch (error) {
      console.error("Failed to get currencies:", error);
      res.status(500).json({ message: "Failed to retrieve supported currencies" });
    }
  });

  // Convert fiat amount to Bitcoin and Satoshis
  app.post("/api/convert", async (req, res) => {
    try {
      const { amount, currency } = req.body;
      
      if (!amount || !currency) {
        return res.status(400).json({ message: "Amount and currency are required" });
      }

      if (typeof amount !== 'number' || amount < 0) {
        return res.status(400).json({ message: "Amount must be a positive number" });
      }

      const bitcoinPrice = await storage.getBitcoinPrice(currency.toUpperCase());
      
      if (!bitcoinPrice) {
        return res.status(404).json({ message: `Price not available for currency: ${currency}` });
      }

      const bitcoin = cryptoApi.convertToBitcoin(amount, bitcoinPrice.price);
      const satoshis = cryptoApi.convertToSatoshis(bitcoin);

      res.json({
        fiatAmount: amount,
        currency: currency.toUpperCase(),
        bitcoin: bitcoin,
        satoshis: satoshis,
        bitcoinPrice: bitcoinPrice.price,
        formattedBitcoin: cryptoApi.formatBitcoin(bitcoin),
        formattedSatoshis: cryptoApi.formatSatoshis(satoshis),
        formattedFiat: cryptoApi.formatFiat(amount, currency.toUpperCase())
      });
    } catch (error) {
      console.error("Failed to convert amount:", error);
      res.status(500).json({ message: "Failed to perform conversion" });
    }
  });

  // Get quick reference amounts
  app.get("/api/quick-reference/:currency", async (req, res) => {
    try {
      const { currency } = req.params;
      const bitcoinPrice = await storage.getBitcoinPrice(currency.toUpperCase());
      
      if (!bitcoinPrice) {
        return res.status(404).json({ message: `Price not available for currency: ${currency}` });
      }

      const referenceAmounts = [5, 20, 50, 100];
      const quickReference = referenceAmounts.map(amount => {
        const bitcoin = cryptoApi.convertToBitcoin(amount, bitcoinPrice.price);
        const satoshis = cryptoApi.convertToSatoshis(bitcoin);
        
        return {
          fiatAmount: amount,
          bitcoin: bitcoin,
          satoshis: satoshis,
          formattedFiat: cryptoApi.formatFiat(amount, currency.toUpperCase()),
          formattedBitcoin: cryptoApi.formatBitcoin(bitcoin),
          formattedSatoshis: cryptoApi.formatSatoshis(satoshis)
        };
      });

      res.json(quickReference);
    } catch (error) {
      console.error("Failed to get quick reference:", error);
      res.status(500).json({ message: "Failed to retrieve quick reference data" });
    }
  });

  // Refresh Bitcoin prices endpoint
  app.post('/api/bitcoin/prices/refresh', async (req, res) => {
    try {
      const updatedPrices = await cryptoApi.getCurrentBitcoinPrices();
      
      const results = [];
      for (const [currency, price] of Object.entries(updatedPrices)) {
        const bitcoinPrice = await storage.updateBitcoinPrice({
          currency: currency.toUpperCase(),
          price: price
        });
        results.push(bitcoinPrice);
      }
      
      res.json(results);
    } catch (error) {
      console.error('Failed to refresh Bitcoin prices:', error);
      res.status(500).json({ error: 'Failed to refresh Bitcoin prices' });
    }
  });

  // Auto-refresh prices every 60 seconds
  const refreshPrices = async () => {
    try {
      const updatedPrices = await cryptoApi.getCurrentBitcoinPrices();
      
      for (const [currency, price] of Object.entries(updatedPrices)) {
        await storage.updateBitcoinPrice({
          currency: currency.toUpperCase(),
          price: price
        });
      }
      
      console.log('Bitcoin prices updated automatically');
    } catch (error) {
      console.error('Failed to auto-refresh Bitcoin prices:', error);
    }
  };

  setInterval(refreshPrices, 60000); // Update every 60 seconds

  const httpServer = createServer(app);
  return httpServer;
}
