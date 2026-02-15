import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import {
  insertCategorySchema, insertVendorSchema, insertNewsItemSchema,
  insertStrategicGapSchema, insertCompetitiveAnalysisSchema, insertGtmResourceSchema,
} from "@shared/schema";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  // Categories
  app.get("/api/categories", async (_req, res) => {
    const cats = await storage.getCategories();
    res.json(cats);
  });

  app.get("/api/categories/:slug", async (req, res) => {
    const cat = await storage.getCategoryBySlug(req.params.slug);
    if (!cat) return res.status(404).json({ message: "Category not found" });
    res.json(cat);
  });

  app.post("/api/categories", async (req, res) => {
    const parsed = insertCategorySchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ message: parsed.error.message });
    const cat = await storage.createCategory(parsed.data);
    res.status(201).json(cat);
  });

  app.patch("/api/categories/:id", async (req, res) => {
    const updated = await storage.updateCategory(parseInt(req.params.id), req.body);
    if (!updated) return res.status(404).json({ message: "Category not found" });
    res.json(updated);
  });

  app.delete("/api/categories/:id", async (req, res) => {
    await storage.deleteCategory(parseInt(req.params.id));
    res.status(204).send();
  });

  // Category detail: all related data
  app.get("/api/categories/:slug/detail", async (req, res) => {
    const cat = await storage.getCategoryBySlug(req.params.slug);
    if (!cat) return res.status(404).json({ message: "Category not found" });
    const [vendorsList, news, gaps, competitive, gtm] = await Promise.all([
      storage.getVendorsByCategory(cat.id),
      storage.getNewsByCategory(cat.id),
      storage.getGapsByCategory(cat.id),
      storage.getCompetitiveByCategory(cat.id),
      storage.getGtmByCategory(cat.id),
    ]);
    res.json({
      ...cat,
      vendors: vendorsList,
      news,
      gaps,
      competitiveAnalysis: competitive,
      gtmResources: gtm,
    });
  });

  // Vendors
  app.get("/api/categories/:categoryId/vendors", async (req, res) => {
    const v = await storage.getVendorsByCategory(parseInt(req.params.categoryId));
    res.json(v);
  });
  app.post("/api/vendors", async (req, res) => {
    const parsed = insertVendorSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ message: parsed.error.message });
    const v = await storage.createVendor(parsed.data);
    res.status(201).json(v);
  });
  app.patch("/api/vendors/:id", async (req, res) => {
    const updated = await storage.updateVendor(parseInt(req.params.id), req.body);
    if (!updated) return res.status(404).json({ message: "Vendor not found" });
    res.json(updated);
  });
  app.delete("/api/vendors/:id", async (req, res) => {
    await storage.deleteVendor(parseInt(req.params.id));
    res.status(204).send();
  });

  // News
  app.get("/api/categories/:categoryId/news", async (req, res) => {
    const n = await storage.getNewsByCategory(parseInt(req.params.categoryId));
    res.json(n);
  });
  app.post("/api/news", async (req, res) => {
    const parsed = insertNewsItemSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ message: parsed.error.message });
    const n = await storage.createNewsItem(parsed.data);
    res.status(201).json(n);
  });
  app.patch("/api/news/:id", async (req, res) => {
    const updated = await storage.updateNewsItem(parseInt(req.params.id), req.body);
    if (!updated) return res.status(404).json({ message: "News item not found" });
    res.json(updated);
  });
  app.delete("/api/news/:id", async (req, res) => {
    await storage.deleteNewsItem(parseInt(req.params.id));
    res.status(204).send();
  });

  // Strategic Gaps
  app.get("/api/categories/:categoryId/gaps", async (req, res) => {
    const g = await storage.getGapsByCategory(parseInt(req.params.categoryId));
    res.json(g);
  });
  app.post("/api/gaps", async (req, res) => {
    const parsed = insertStrategicGapSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ message: parsed.error.message });
    const g = await storage.createGap(parsed.data);
    res.status(201).json(g);
  });
  app.patch("/api/gaps/:id", async (req, res) => {
    const updated = await storage.updateGap(parseInt(req.params.id), req.body);
    if (!updated) return res.status(404).json({ message: "Gap not found" });
    res.json(updated);
  });
  app.delete("/api/gaps/:id", async (req, res) => {
    await storage.deleteGap(parseInt(req.params.id));
    res.status(204).send();
  });

  // Competitive Analysis
  app.get("/api/categories/:categoryId/competitive", async (req, res) => {
    const c = await storage.getCompetitiveByCategory(parseInt(req.params.categoryId));
    res.json(c);
  });
  app.post("/api/competitive", async (req, res) => {
    const parsed = insertCompetitiveAnalysisSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ message: parsed.error.message });
    const c = await storage.createCompetitive(parsed.data);
    res.status(201).json(c);
  });
  app.patch("/api/competitive/:id", async (req, res) => {
    const updated = await storage.updateCompetitive(parseInt(req.params.id), req.body);
    if (!updated) return res.status(404).json({ message: "Item not found" });
    res.json(updated);
  });
  app.delete("/api/competitive/:id", async (req, res) => {
    await storage.deleteCompetitive(parseInt(req.params.id));
    res.status(204).send();
  });

  // GTM Resources
  app.get("/api/categories/:categoryId/gtm", async (req, res) => {
    const g = await storage.getGtmByCategory(parseInt(req.params.categoryId));
    res.json(g);
  });
  app.post("/api/gtm", async (req, res) => {
    const parsed = insertGtmResourceSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ message: parsed.error.message });
    const g = await storage.createGtm(parsed.data);
    res.status(201).json(g);
  });
  app.patch("/api/gtm/:id", async (req, res) => {
    const updated = await storage.updateGtm(parseInt(req.params.id), req.body);
    if (!updated) return res.status(404).json({ message: "Item not found" });
    res.json(updated);
  });
  app.delete("/api/gtm/:id", async (req, res) => {
    await storage.deleteGtm(parseInt(req.params.id));
    res.status(204).send();
  });

  // Dashboard aggregate
  app.get("/api/dashboard", async (_req, res) => {
    const cats = await storage.getCategories();
    res.json({
      categories: cats,
      totalCategories: cats.length,
    });
  });

  return httpServer;
}
