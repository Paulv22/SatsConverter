import { pgTable, text, serial, real, timestamp, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const bitcoinPrices = pgTable("bitcoin_prices", {
  id: serial("id").primaryKey(),
  currency: text("currency").notNull().unique(),
  price: real("price").notNull(),
  lastUpdated: timestamp("last_updated").notNull().defaultNow(),
});

export const appSettings = pgTable("app_settings", {
  id: serial("id").primaryKey(),
  key: text("key").notNull().unique(),
  value: text("value").notNull(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const insertBitcoinPriceSchema = createInsertSchema(bitcoinPrices).omit({
  id: true,
  lastUpdated: true,
});

export const insertAppSettingSchema = createInsertSchema(appSettings).omit({
  id: true,
  updatedAt: true,
});

export type InsertBitcoinPrice = z.infer<typeof insertBitcoinPriceSchema>;
export type BitcoinPrice = typeof bitcoinPrices.$inferSelect;
export type InsertAppSetting = z.infer<typeof insertAppSettingSchema>;
export type AppSetting = typeof appSettings.$inferSelect;

// Currency interface for frontend
export interface Currency {
  code: string;
  name: string;
  symbol: string;
  flag: string;
}

export interface ConversionResult {
  satoshis: number;
  bitcoin: number;
  fiatAmount: number;
  currency: string;
}

export interface QuickReferenceItem {
  fiatAmount: number;
  satoshis: number;
  bitcoin: number;
}
