import { eq } from "drizzle-orm";
import { db } from "./db";
import {
  users, categories, vendors, newsItems, strategicGaps, competitiveAnalysis, gtmResources,
  type User, type InsertUser,
  type Category, type InsertCategory,
  type Vendor, type InsertVendor,
  type NewsItem, type InsertNewsItem,
  type StrategicGap, type InsertStrategicGap,
  type CompetitiveAnalysisItem, type InsertCompetitiveAnalysis,
  type GtmResource, type InsertGtmResource,
} from "@shared/schema";

export interface IStorage {
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  getCategories(): Promise<Category[]>;
  getCategoryBySlug(slug: string): Promise<Category | undefined>;
  createCategory(category: InsertCategory): Promise<Category>;
  updateCategory(id: number, data: Partial<InsertCategory>): Promise<Category | undefined>;
  deleteCategory(id: number): Promise<void>;

  getVendorsByCategory(categoryId: number): Promise<Vendor[]>;
  createVendor(vendor: InsertVendor): Promise<Vendor>;
  updateVendor(id: number, data: Partial<InsertVendor>): Promise<Vendor | undefined>;
  deleteVendor(id: number): Promise<void>;

  getNewsByCategory(categoryId: number): Promise<NewsItem[]>;
  createNewsItem(item: InsertNewsItem): Promise<NewsItem>;
  updateNewsItem(id: number, data: Partial<InsertNewsItem>): Promise<NewsItem | undefined>;
  deleteNewsItem(id: number): Promise<void>;

  getGapsByCategory(categoryId: number): Promise<StrategicGap[]>;
  createGap(gap: InsertStrategicGap): Promise<StrategicGap>;
  updateGap(id: number, data: Partial<InsertStrategicGap>): Promise<StrategicGap | undefined>;
  deleteGap(id: number): Promise<void>;

  getCompetitiveByCategory(categoryId: number): Promise<CompetitiveAnalysisItem[]>;
  createCompetitive(item: InsertCompetitiveAnalysis): Promise<CompetitiveAnalysisItem>;
  updateCompetitive(id: number, data: Partial<InsertCompetitiveAnalysis>): Promise<CompetitiveAnalysisItem | undefined>;
  deleteCompetitive(id: number): Promise<void>;

  getGtmByCategory(categoryId: number): Promise<GtmResource[]>;
  createGtm(item: InsertGtmResource): Promise<GtmResource>;
  updateGtm(id: number, data: Partial<InsertGtmResource>): Promise<GtmResource | undefined>;
  deleteGtm(id: number): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: number): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }
  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user;
  }
  async createUser(user: InsertUser): Promise<User> {
    const [created] = await db.insert(users).values(user).returning();
    return created;
  }

  async getCategories(): Promise<Category[]> {
    return db.select().from(categories).orderBy(categories.sortOrder);
  }
  async getCategoryBySlug(slug: string): Promise<Category | undefined> {
    const [cat] = await db.select().from(categories).where(eq(categories.slug, slug));
    return cat;
  }
  async createCategory(category: InsertCategory): Promise<Category> {
    const [created] = await db.insert(categories).values(category).returning();
    return created;
  }
  async updateCategory(id: number, data: Partial<InsertCategory>): Promise<Category | undefined> {
    const [updated] = await db.update(categories).set({ ...data, updatedAt: new Date() }).where(eq(categories.id, id)).returning();
    return updated;
  }
  async deleteCategory(id: number): Promise<void> {
    await db.delete(vendors).where(eq(vendors.categoryId, id));
    await db.delete(newsItems).where(eq(newsItems.categoryId, id));
    await db.delete(strategicGaps).where(eq(strategicGaps.categoryId, id));
    await db.delete(competitiveAnalysis).where(eq(competitiveAnalysis.categoryId, id));
    await db.delete(gtmResources).where(eq(gtmResources.categoryId, id));
    await db.delete(categories).where(eq(categories.id, id));
  }

  async getVendorsByCategory(categoryId: number): Promise<Vendor[]> {
    return db.select().from(vendors).where(eq(vendors.categoryId, categoryId)).orderBy(vendors.sortOrder);
  }
  async createVendor(vendor: InsertVendor): Promise<Vendor> {
    const [created] = await db.insert(vendors).values(vendor).returning();
    return created;
  }
  async updateVendor(id: number, data: Partial<InsertVendor>): Promise<Vendor | undefined> {
    const [updated] = await db.update(vendors).set(data).where(eq(vendors.id, id)).returning();
    return updated;
  }
  async deleteVendor(id: number): Promise<void> {
    await db.delete(vendors).where(eq(vendors.id, id));
  }

  async getNewsByCategory(categoryId: number): Promise<NewsItem[]> {
    return db.select().from(newsItems).where(eq(newsItems.categoryId, categoryId)).orderBy(newsItems.createdAt);
  }
  async createNewsItem(item: InsertNewsItem): Promise<NewsItem> {
    const [created] = await db.insert(newsItems).values(item).returning();
    return created;
  }
  async updateNewsItem(id: number, data: Partial<InsertNewsItem>): Promise<NewsItem | undefined> {
    const [updated] = await db.update(newsItems).set(data).where(eq(newsItems.id, id)).returning();
    return updated;
  }
  async deleteNewsItem(id: number): Promise<void> {
    await db.delete(newsItems).where(eq(newsItems.id, id));
  }

  async getGapsByCategory(categoryId: number): Promise<StrategicGap[]> {
    return db.select().from(strategicGaps).where(eq(strategicGaps.categoryId, categoryId));
  }
  async createGap(gap: InsertStrategicGap): Promise<StrategicGap> {
    const [created] = await db.insert(strategicGaps).values(gap).returning();
    return created;
  }
  async updateGap(id: number, data: Partial<InsertStrategicGap>): Promise<StrategicGap | undefined> {
    const [updated] = await db.update(strategicGaps).set(data).where(eq(strategicGaps.id, id)).returning();
    return updated;
  }
  async deleteGap(id: number): Promise<void> {
    await db.delete(strategicGaps).where(eq(strategicGaps.id, id));
  }

  async getCompetitiveByCategory(categoryId: number): Promise<CompetitiveAnalysisItem[]> {
    return db.select().from(competitiveAnalysis).where(eq(competitiveAnalysis.categoryId, categoryId));
  }
  async createCompetitive(item: InsertCompetitiveAnalysis): Promise<CompetitiveAnalysisItem> {
    const [created] = await db.insert(competitiveAnalysis).values(item).returning();
    return created;
  }
  async updateCompetitive(id: number, data: Partial<InsertCompetitiveAnalysis>): Promise<CompetitiveAnalysisItem | undefined> {
    const [updated] = await db.update(competitiveAnalysis).set(data).where(eq(competitiveAnalysis.id, id)).returning();
    return updated;
  }
  async deleteCompetitive(id: number): Promise<void> {
    await db.delete(competitiveAnalysis).where(eq(competitiveAnalysis.id, id));
  }

  async getGtmByCategory(categoryId: number): Promise<GtmResource[]> {
    return db.select().from(gtmResources).where(eq(gtmResources.categoryId, categoryId));
  }
  async createGtm(item: InsertGtmResource): Promise<GtmResource> {
    const [created] = await db.insert(gtmResources).values(item).returning();
    return created;
  }
  async updateGtm(id: number, data: Partial<InsertGtmResource>): Promise<GtmResource | undefined> {
    const [updated] = await db.update(gtmResources).set(data).where(eq(gtmResources.id, id)).returning();
    return updated;
  }
  async deleteGtm(id: number): Promise<void> {
    await db.delete(gtmResources).where(eq(gtmResources.id, id));
  }
}

export const storage = new DatabaseStorage();
