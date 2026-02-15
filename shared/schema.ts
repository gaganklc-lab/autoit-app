import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, real, serial, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  role: text("role").notNull().default("viewer"),
});

export const categories = pgTable("categories", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  icon: text("icon").notNull(),
  description: text("description").notNull(),
  tam: text("tam").notNull(),
  cagr: text("cagr").notNull(),
  projections: jsonb("projections").notNull().$type<{ year: string; value: number }[]>(),
  useCases: text("use_cases").array().notNull(),
  trends: text("trends").array().notNull(),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const vendors = pgTable("vendors", {
  id: serial("id").primaryKey(),
  categoryId: integer("category_id").notNull(),
  name: text("name").notNull(),
  logo: text("logo").notNull(),
  type: text("type").notNull(), // "leader" or "emerging"
  revenue: text("revenue"),
  funding: text("funding"),
  sortOrder: integer("sort_order").notNull().default(0),
});

export const newsItems = pgTable("news_items", {
  id: serial("id").primaryKey(),
  categoryId: integer("category_id").notNull(),
  title: text("title").notNull(),
  source: text("source").notNull(),
  date: text("date").notNull(),
  url: text("url"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const strategicGaps = pgTable("strategic_gaps", {
  id: serial("id").primaryKey(),
  categoryId: integer("category_id").notNull(),
  gap: text("gap").notNull(),
  opportunity: text("opportunity").notNull(),
  upside: text("upside").notNull(),
});

export const competitiveAnalysis = pgTable("competitive_analysis", {
  id: serial("id").primaryKey(),
  categoryId: integer("category_id").notNull(),
  incumbent: text("incumbent").notNull(),
  vulnerability: text("vulnerability").notNull(),
  challengerWin: text("challenger_win").notNull(),
});

export const gtmResources = pgTable("gtm_resources", {
  id: serial("id").primaryKey(),
  categoryId: integer("category_id").notNull(),
  resource: text("resource").notNull(),
  type: text("type").notNull(),
  downloads: text("downloads").notNull(),
  url: text("url"),
});

// Insert schemas
export const insertUserSchema = createInsertSchema(users).omit({ id: true });
export const insertCategorySchema = createInsertSchema(categories).omit({ id: true, createdAt: true, updatedAt: true });
export const insertVendorSchema = createInsertSchema(vendors).omit({ id: true });
export const insertNewsItemSchema = createInsertSchema(newsItems).omit({ id: true, createdAt: true });
export const insertStrategicGapSchema = createInsertSchema(strategicGaps).omit({ id: true });
export const insertCompetitiveAnalysisSchema = createInsertSchema(competitiveAnalysis).omit({ id: true });
export const insertGtmResourceSchema = createInsertSchema(gtmResources).omit({ id: true });

// Types
export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type Category = typeof categories.$inferSelect;
export type InsertCategory = z.infer<typeof insertCategorySchema>;
export type Vendor = typeof vendors.$inferSelect;
export type InsertVendor = z.infer<typeof insertVendorSchema>;
export type NewsItem = typeof newsItems.$inferSelect;
export type InsertNewsItem = z.infer<typeof insertNewsItemSchema>;
export type StrategicGap = typeof strategicGaps.$inferSelect;
export type InsertStrategicGap = z.infer<typeof insertStrategicGapSchema>;
export type CompetitiveAnalysisItem = typeof competitiveAnalysis.$inferSelect;
export type InsertCompetitiveAnalysis = z.infer<typeof insertCompetitiveAnalysisSchema>;
export type GtmResource = typeof gtmResources.$inferSelect;
export type InsertGtmResource = z.infer<typeof insertGtmResourceSchema>;
