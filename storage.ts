import { bitcoinPrices, appSettings, type BitcoinPrice, type InsertBitcoinPrice, type AppSetting, type InsertAppSetting } from "@shared/schema";
import { db } from "./db";
import { eq } from "drizzle-orm";

export interface IStorage {
  // Bitcoin price methods
  getBitcoinPrice(currency: string): Promise<BitcoinPrice | undefined>;
  updateBitcoinPrice(price: InsertBitcoinPrice): Promise<BitcoinPrice>;
  getAllBitcoinPrices(): Promise<BitcoinPrice[]>;
  
  // App settings methods
  getSetting(key: string): Promise<AppSetting | undefined>;
  updateSetting(setting: InsertAppSetting): Promise<AppSetting>;
}

export class DatabaseStorage implements IStorage {
  async getBitcoinPrice(currency: string): Promise<BitcoinPrice | undefined> {
    const [price] = await db.select().from(bitcoinPrices).where(eq(bitcoinPrices.currency, currency));
    return price || undefined;
  }

  async updateBitcoinPrice(insertPrice: InsertBitcoinPrice): Promise<BitcoinPrice> {
    const [price] = await db
      .insert(bitcoinPrices)
      .values(insertPrice)
      .onConflictDoUpdate({
        target: bitcoinPrices.currency,
        set: {
          price: insertPrice.price,
          lastUpdated: new Date()
        }
      })
      .returning();
    return price;
  }

  async getAllBitcoinPrices(): Promise<BitcoinPrice[]> {
    return await db.select().from(bitcoinPrices);
  }

  async getSetting(key: string): Promise<AppSetting | undefined> {
    const [setting] = await db.select().from(appSettings).where(eq(appSettings.key, key));
    return setting || undefined;
  }

  async updateSetting(insertSetting: InsertAppSetting): Promise<AppSetting> {
    const [setting] = await db
      .insert(appSettings)
      .values(insertSetting)
      .onConflictDoUpdate({
        target: appSettings.key,
        set: {
          value: insertSetting.value,
          updatedAt: new Date()
        }
      })
      .returning();
    return setting;
  }
}

export const storage = new DatabaseStorage();
