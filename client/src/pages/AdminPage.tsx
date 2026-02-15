import Layout from "@/components/Layout";
import { useQuery, useMutation } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { queryClient } from "@/lib/queryClient";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { getIcon } from "@/lib/icons";
import { Plus, Trash2, Edit, Loader2, Settings, Database, Users, Newspaper, Target, Swords, FileText } from "lucide-react";
import { useState } from "react";

function AddVendorDialog({ categories, onClose }: { categories: any[]; onClose: () => void }) {
  const { toast } = useToast();
  const [form, setForm] = useState({ categoryId: "", name: "", logo: "", type: "leader", revenue: "", funding: "", sortOrder: "0" });
  const mutation = useMutation({
    mutationFn: (data: any) => api.createVendor(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/categories"] });
      queryClient.invalidateQueries({ queryKey: ["/api/dashboard"] });
      toast({ title: "Vendor added successfully" });
      onClose();
    },
  });

  return (
    <div className="space-y-4">
      <Select value={form.categoryId} onValueChange={(v) => setForm({ ...form, categoryId: v })}>
        <SelectTrigger data-testid="select-vendor-category"><SelectValue placeholder="Select category" /></SelectTrigger>
        <SelectContent>
          {categories.map((c: any) => <SelectItem key={c.id} value={String(c.id)}>{c.title}</SelectItem>)}
        </SelectContent>
      </Select>
      <Input data-testid="input-vendor-name" placeholder="Vendor name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
      <Input data-testid="input-vendor-logo" placeholder="Logo initials (e.g. DT)" value={form.logo} onChange={(e) => setForm({ ...form, logo: e.target.value })} />
      <Select value={form.type} onValueChange={(v) => setForm({ ...form, type: v })}>
        <SelectTrigger data-testid="select-vendor-type"><SelectValue /></SelectTrigger>
        <SelectContent>
          <SelectItem value="leader">Market Leader</SelectItem>
          <SelectItem value="emerging">Emerging Challenger</SelectItem>
        </SelectContent>
      </Select>
      {form.type === "leader" && <Input data-testid="input-vendor-revenue" placeholder="Revenue (e.g. $1.3B)" value={form.revenue} onChange={(e) => setForm({ ...form, revenue: e.target.value })} />}
      {form.type === "emerging" && <Input data-testid="input-vendor-funding" placeholder="Funding (e.g. $400M)" value={form.funding} onChange={(e) => setForm({ ...form, funding: e.target.value })} />}
      <Button data-testid="button-add-vendor" className="w-full" onClick={() => mutation.mutate({ ...form, categoryId: parseInt(form.categoryId), sortOrder: parseInt(form.sortOrder) })} disabled={mutation.isPending || !form.categoryId || !form.name}>
        {mutation.isPending ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
        Add Vendor
      </Button>
    </div>
  );
}

function AddNewsDialog({ categories, onClose }: { categories: any[]; onClose: () => void }) {
  const { toast } = useToast();
  const [form, setForm] = useState({ categoryId: "", title: "", source: "", date: "" });
  const mutation = useMutation({
    mutationFn: (data: any) => api.createNewsItem(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/categories"] });
      toast({ title: "News item added" });
      onClose();
    },
  });

  return (
    <div className="space-y-4">
      <Select value={form.categoryId} onValueChange={(v) => setForm({ ...form, categoryId: v })}>
        <SelectTrigger data-testid="select-news-category"><SelectValue placeholder="Select category" /></SelectTrigger>
        <SelectContent>
          {categories.map((c: any) => <SelectItem key={c.id} value={String(c.id)}>{c.title}</SelectItem>)}
        </SelectContent>
      </Select>
      <Input data-testid="input-news-title" placeholder="Headline" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
      <Input data-testid="input-news-source" placeholder="Source (e.g. TechCrunch)" value={form.source} onChange={(e) => setForm({ ...form, source: e.target.value })} />
      <Input data-testid="input-news-date" placeholder="Date (e.g. 2 days ago)" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
      <Button data-testid="button-add-news" className="w-full" onClick={() => mutation.mutate({ ...form, categoryId: parseInt(form.categoryId) })} disabled={mutation.isPending || !form.categoryId || !form.title}>
        {mutation.isPending ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
        Add News Item
      </Button>
    </div>
  );
}

function AddGapDialog({ categories, onClose }: { categories: any[]; onClose: () => void }) {
  const { toast } = useToast();
  const [form, setForm] = useState({ categoryId: "", gap: "", opportunity: "", upside: "" });
  const mutation = useMutation({
    mutationFn: (data: any) => api.createGap(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/categories"] });
      toast({ title: "Strategic gap added" });
      onClose();
    },
  });

  return (
    <div className="space-y-4">
      <Select value={form.categoryId} onValueChange={(v) => setForm({ ...form, categoryId: v })}>
        <SelectTrigger><SelectValue placeholder="Select category" /></SelectTrigger>
        <SelectContent>
          {categories.map((c: any) => <SelectItem key={c.id} value={String(c.id)}>{c.title}</SelectItem>)}
        </SelectContent>
      </Select>
      <Input placeholder="Market gap" value={form.gap} onChange={(e) => setForm({ ...form, gap: e.target.value })} />
      <Input placeholder="Business opportunity" value={form.opportunity} onChange={(e) => setForm({ ...form, opportunity: e.target.value })} />
      <Input placeholder="Revenue upside (e.g. $4.2B)" value={form.upside} onChange={(e) => setForm({ ...form, upside: e.target.value })} />
      <Button className="w-full" onClick={() => mutation.mutate({ ...form, categoryId: parseInt(form.categoryId) })} disabled={mutation.isPending || !form.categoryId || !form.gap}>
        {mutation.isPending ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
        Add Strategic Gap
      </Button>
    </div>
  );
}

function AddCompetitiveDialog({ categories, onClose }: { categories: any[]; onClose: () => void }) {
  const { toast } = useToast();
  const [form, setForm] = useState({ categoryId: "", incumbent: "", vulnerability: "", challengerWin: "" });
  const mutation = useMutation({
    mutationFn: (data: any) => api.createCompetitive(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/categories"] });
      toast({ title: "Competitive analysis added" });
      onClose();
    },
  });

  return (
    <div className="space-y-4">
      <Select value={form.categoryId} onValueChange={(v) => setForm({ ...form, categoryId: v })}>
        <SelectTrigger><SelectValue placeholder="Select category" /></SelectTrigger>
        <SelectContent>
          {categories.map((c: any) => <SelectItem key={c.id} value={String(c.id)}>{c.title}</SelectItem>)}
        </SelectContent>
      </Select>
      <Input placeholder="Incumbent name" value={form.incumbent} onChange={(e) => setForm({ ...form, incumbent: e.target.value })} />
      <Textarea placeholder="Vulnerability" value={form.vulnerability} onChange={(e) => setForm({ ...form, vulnerability: e.target.value })} />
      <Textarea placeholder="How challenger wins" value={form.challengerWin} onChange={(e) => setForm({ ...form, challengerWin: e.target.value })} />
      <Button className="w-full" onClick={() => mutation.mutate({ ...form, categoryId: parseInt(form.categoryId) })} disabled={mutation.isPending || !form.categoryId || !form.incumbent}>
        {mutation.isPending ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
        Add Competitive Analysis
      </Button>
    </div>
  );
}

function AddGtmDialog({ categories, onClose }: { categories: any[]; onClose: () => void }) {
  const { toast } = useToast();
  const [form, setForm] = useState({ categoryId: "", resource: "", type: "Whitepaper", downloads: "0" });
  const mutation = useMutation({
    mutationFn: (data: any) => api.createGtm(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/categories"] });
      toast({ title: "GTM resource added" });
      onClose();
    },
  });

  return (
    <div className="space-y-4">
      <Select value={form.categoryId} onValueChange={(v) => setForm({ ...form, categoryId: v })}>
        <SelectTrigger><SelectValue placeholder="Select category" /></SelectTrigger>
        <SelectContent>
          {categories.map((c: any) => <SelectItem key={c.id} value={String(c.id)}>{c.title}</SelectItem>)}
        </SelectContent>
      </Select>
      <Input placeholder="Resource name" value={form.resource} onChange={(e) => setForm({ ...form, resource: e.target.value })} />
      <Select value={form.type} onValueChange={(v) => setForm({ ...form, type: v })}>
        <SelectTrigger><SelectValue /></SelectTrigger>
        <SelectContent>
          <SelectItem value="Whitepaper">Whitepaper</SelectItem>
          <SelectItem value="Playbook">Playbook</SelectItem>
          <SelectItem value="Webinar">Webinar</SelectItem>
        </SelectContent>
      </Select>
      <Input placeholder="Downloads (e.g. 2.4k)" value={form.downloads} onChange={(e) => setForm({ ...form, downloads: e.target.value })} />
      <Button className="w-full" onClick={() => mutation.mutate({ ...form, categoryId: parseInt(form.categoryId) })} disabled={mutation.isPending || !form.categoryId || !form.resource}>
        {mutation.isPending ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
        Add GTM Resource
      </Button>
    </div>
  );
}

function DataTable({ title, icon: Icon, items, onDelete, columns }: {
  title: string;
  icon: any;
  items: any[];
  onDelete: (id: number) => void;
  columns: { key: string; label: string }[];
}) {
  return (
    <div className="space-y-3">
      <h3 className="text-sm font-display font-medium flex items-center gap-2 text-muted-foreground uppercase tracking-wider">
        <Icon className="w-4 h-4" /> {title}
      </h3>
      {items.length === 0 ? (
        <p className="text-sm text-muted-foreground italic py-3">No items yet</p>
      ) : (
        <div className="space-y-2">
          {items.map((item: any) => (
            <div key={item.id} className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/5 hover:border-white/10 transition-colors group">
              <div className="flex items-center gap-4 flex-1 min-w-0">
                {columns.map((col) => (
                  <div key={col.key} className="min-w-0">
                    <p className="text-[10px] text-muted-foreground uppercase">{col.label}</p>
                    <p className="text-sm font-medium truncate">{item[col.key]}</p>
                  </div>
                ))}
              </div>
              <Button variant="ghost" size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity text-destructive hover:text-destructive" onClick={() => onDelete(item.id)}>
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function AdminPage() {
  const { toast } = useToast();
  const { data: categories = [], isLoading } = useQuery({
    queryKey: ["/api/categories"],
    queryFn: api.getCategories,
  });

  const [selectedCategoryId, setSelectedCategoryId] = useState<string>("");
  const selectedCategory = categories.find((c: any) => String(c.id) === selectedCategoryId);

  const { data: detail } = useQuery({
    queryKey: ["/api/categories", selectedCategory?.slug, "detail"],
    queryFn: () => api.getCategoryDetail(selectedCategory!.slug),
    enabled: !!selectedCategory,
  });

  const [dialogOpen, setDialogOpen] = useState<string | null>(null);

  const deleteMutations = {
    vendor: useMutation({ mutationFn: api.deleteVendor, onSuccess: () => { queryClient.invalidateQueries({ queryKey: ["/api/categories"] }); toast({ title: "Vendor removed" }); } }),
    news: useMutation({ mutationFn: api.deleteNewsItem, onSuccess: () => { queryClient.invalidateQueries({ queryKey: ["/api/categories"] }); toast({ title: "News item removed" }); } }),
    gap: useMutation({ mutationFn: api.deleteGap, onSuccess: () => { queryClient.invalidateQueries({ queryKey: ["/api/categories"] }); toast({ title: "Gap removed" }); } }),
    competitive: useMutation({ mutationFn: api.deleteCompetitive, onSuccess: () => { queryClient.invalidateQueries({ queryKey: ["/api/categories"] }); toast({ title: "Competitive analysis removed" }); } }),
    gtm: useMutation({ mutationFn: api.deleteGtm, onSuccess: () => { queryClient.invalidateQueries({ queryKey: ["/api/categories"] }); toast({ title: "GTM resource removed" }); } }),
  };

  if (isLoading) {
    return (
      <Layout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-white/5 pb-6">
          <div>
            <h1 data-testid="text-admin-title" className="text-2xl md:text-3xl font-display font-bold flex items-center gap-3">
              <Settings className="w-7 h-7 text-primary" />
              Admin Console
            </h1>
            <p className="text-muted-foreground mt-1">Manage market research data, vendors, news, and premium content.</p>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="border-green-500/50 text-green-400">
              <Database className="w-3 h-3 mr-1" /> Connected
            </Badge>
            <Badge variant="outline">{categories.length} Categories</Badge>
          </div>
        </div>

        {/* Category Selector */}
        <Card className="border-white/5 bg-card/40 backdrop-blur-sm">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Select Category to Manage</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
              {categories.map((cat: any) => {
                const IconComp = getIcon(cat.icon);
                return (
                  <button
                    key={cat.id}
                    data-testid={`button-admin-category-${cat.slug}`}
                    onClick={() => setSelectedCategoryId(String(cat.id))}
                    className={`p-3 rounded-lg border text-left transition-all ${
                      selectedCategoryId === String(cat.id)
                        ? "bg-primary/10 border-primary/50 text-primary"
                        : "bg-white/5 border-white/5 hover:border-white/20 text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <IconComp className="w-4 h-4 mb-2" />
                    <p className="text-xs font-medium truncate">{cat.title}</p>
                  </button>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {selectedCategory && detail && (
          <Tabs defaultValue="vendors" className="space-y-4">
            <TabsList className="bg-card/40 border border-white/5">
              <TabsTrigger value="vendors"><Users className="w-3 h-3 mr-1" /> Vendors</TabsTrigger>
              <TabsTrigger value="news"><Newspaper className="w-3 h-3 mr-1" /> News</TabsTrigger>
              <TabsTrigger value="gaps"><Target className="w-3 h-3 mr-1" /> Gaps</TabsTrigger>
              <TabsTrigger value="competitive"><Swords className="w-3 h-3 mr-1" /> Competitive</TabsTrigger>
              <TabsTrigger value="gtm"><FileText className="w-3 h-3 mr-1" /> GTM</TabsTrigger>
            </TabsList>

            <TabsContent value="vendors">
              <Card className="border-white/5 bg-card/40">
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="text-lg">Vendors - {selectedCategory.title}</CardTitle>
                  <Dialog open={dialogOpen === "vendor"} onOpenChange={(o) => setDialogOpen(o ? "vendor" : null)}>
                    <DialogTrigger asChild>
                      <Button data-testid="button-open-add-vendor" size="sm"><Plus className="w-4 h-4 mr-1" /> Add Vendor</Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader><DialogTitle>Add Vendor</DialogTitle></DialogHeader>
                      <AddVendorDialog categories={categories} onClose={() => setDialogOpen(null)} />
                    </DialogContent>
                  </Dialog>
                </CardHeader>
                <CardContent className="space-y-6">
                  <DataTable
                    title="Market Leaders"
                    icon={Users}
                    items={(detail.vendors || []).filter((v: any) => v.type === "leader")}
                    onDelete={(id) => deleteMutations.vendor.mutate(id)}
                    columns={[{ key: "name", label: "Name" }, { key: "revenue", label: "Revenue" }, { key: "logo", label: "Logo" }]}
                  />
                  <DataTable
                    title="Emerging Challengers"
                    icon={Users}
                    items={(detail.vendors || []).filter((v: any) => v.type === "emerging")}
                    onDelete={(id) => deleteMutations.vendor.mutate(id)}
                    columns={[{ key: "name", label: "Name" }, { key: "funding", label: "Funding" }, { key: "logo", label: "Logo" }]}
                  />
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="news">
              <Card className="border-white/5 bg-card/40">
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="text-lg">News - {selectedCategory.title}</CardTitle>
                  <Dialog open={dialogOpen === "news"} onOpenChange={(o) => setDialogOpen(o ? "news" : null)}>
                    <DialogTrigger asChild>
                      <Button data-testid="button-open-add-news" size="sm"><Plus className="w-4 h-4 mr-1" /> Add News</Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader><DialogTitle>Add News Item</DialogTitle></DialogHeader>
                      <AddNewsDialog categories={categories} onClose={() => setDialogOpen(null)} />
                    </DialogContent>
                  </Dialog>
                </CardHeader>
                <CardContent>
                  <DataTable
                    title="Latest Updates"
                    icon={Newspaper}
                    items={detail.news || []}
                    onDelete={(id) => deleteMutations.news.mutate(id)}
                    columns={[{ key: "title", label: "Headline" }, { key: "source", label: "Source" }, { key: "date", label: "Date" }]}
                  />
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="gaps">
              <Card className="border-white/5 bg-card/40">
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="text-lg">Strategic Gaps - {selectedCategory.title}</CardTitle>
                  <Dialog open={dialogOpen === "gap"} onOpenChange={(o) => setDialogOpen(o ? "gap" : null)}>
                    <DialogTrigger asChild>
                      <Button size="sm"><Plus className="w-4 h-4 mr-1" /> Add Gap</Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader><DialogTitle>Add Strategic Gap</DialogTitle></DialogHeader>
                      <AddGapDialog categories={categories} onClose={() => setDialogOpen(null)} />
                    </DialogContent>
                  </Dialog>
                </CardHeader>
                <CardContent>
                  <DataTable
                    title="Gaps & Opportunities"
                    icon={Target}
                    items={detail.gaps || []}
                    onDelete={(id) => deleteMutations.gap.mutate(id)}
                    columns={[{ key: "gap", label: "Gap" }, { key: "opportunity", label: "Opportunity" }, { key: "upside", label: "Upside" }]}
                  />
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="competitive">
              <Card className="border-white/5 bg-card/40">
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="text-lg">Competitive Analysis - {selectedCategory.title}</CardTitle>
                  <Dialog open={dialogOpen === "competitive"} onOpenChange={(o) => setDialogOpen(o ? "competitive" : null)}>
                    <DialogTrigger asChild>
                      <Button size="sm"><Plus className="w-4 h-4 mr-1" /> Add Analysis</Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader><DialogTitle>Add Competitive Analysis</DialogTitle></DialogHeader>
                      <AddCompetitiveDialog categories={categories} onClose={() => setDialogOpen(null)} />
                    </DialogContent>
                  </Dialog>
                </CardHeader>
                <CardContent>
                  <DataTable
                    title="Incumbent Vulnerabilities"
                    icon={Swords}
                    items={detail.competitiveAnalysis || []}
                    onDelete={(id) => deleteMutations.competitive.mutate(id)}
                    columns={[{ key: "incumbent", label: "Incumbent" }, { key: "vulnerability", label: "Vulnerability" }, { key: "challengerWin", label: "Challenger Win" }]}
                  />
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="gtm">
              <Card className="border-white/5 bg-card/40">
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="text-lg">GTM Resources - {selectedCategory.title}</CardTitle>
                  <Dialog open={dialogOpen === "gtm"} onOpenChange={(o) => setDialogOpen(o ? "gtm" : null)}>
                    <DialogTrigger asChild>
                      <Button size="sm"><Plus className="w-4 h-4 mr-1" /> Add Resource</Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader><DialogTitle>Add GTM Resource</DialogTitle></DialogHeader>
                      <AddGtmDialog categories={categories} onClose={() => setDialogOpen(null)} />
                    </DialogContent>
                  </Dialog>
                </CardHeader>
                <CardContent>
                  <DataTable
                    title="Go-To-Market Resources"
                    icon={FileText}
                    items={detail.gtmResources || []}
                    onDelete={(id) => deleteMutations.gtm.mutate(id)}
                    columns={[{ key: "resource", label: "Resource" }, { key: "type", label: "Type" }, { key: "downloads", label: "Downloads" }]}
                  />
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        )}

        {!selectedCategoryId && (
          <Card className="border-white/5 bg-card/20 backdrop-blur-sm py-16">
            <CardContent className="text-center">
              <Database className="w-10 h-10 mx-auto text-muted-foreground/30 mb-4" />
              <p className="text-muted-foreground">Select a category above to manage its data</p>
            </CardContent>
          </Card>
        )}
      </div>
    </Layout>
  );
}
