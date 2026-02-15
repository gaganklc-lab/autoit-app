import { useRoute } from "wouter";
import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import MarketChart from "@/components/MarketChart";
import VendorGrid from "@/components/VendorGrid";
import NewsFeed from "@/components/NewsFeed";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, Briefcase, Target, Download, FileText, Swords, Crown, Loader2 } from "lucide-react";
import NotFound from "./not-found";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { getIcon } from "@/lib/icons";

export default function CategoryPage() {
  const [match, params] = useRoute("/category/:id");
  
  const { data: category, isLoading, error } = useQuery({
    queryKey: ["/api/categories", params?.id, "detail"],
    queryFn: () => api.getCategoryDetail(params!.id),
    enabled: !!match && !!params?.id,
  });

  if (!match) return <NotFound />;
  
  if (isLoading) {
    return (
      <Layout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      </Layout>
    );
  }

  if (error || !category) return <Layout><NotFound /></Layout>;

  const IconComp = getIcon(category.icon);
  const leaders = (category.vendors || []).filter((v: any) => v.type === "leader");
  const emerging = (category.vendors || []).filter((v: any) => v.type === "emerging");

  return (
    <Layout>
      <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-white/5 pb-6">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl bg-primary/10 text-primary border border-primary/20">
              <IconComp className="w-8 h-8" />
            </div>
            <div>
              <h1 data-testid="text-category-title" className="text-2xl md:text-3xl font-display font-bold">{category.title}</h1>
              <p className="text-muted-foreground">{category.description}</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="text-right">
              <p className="text-xs text-muted-foreground uppercase tracking-wider">Current Market</p>
              <p data-testid="text-category-tam" className="text-xl font-mono font-bold text-foreground">{category.tam}</p>
            </div>
             <div className="text-right pl-4 border-l border-white/10">
              <p className="text-xs text-muted-foreground uppercase tracking-wider">CAGR</p>
              <p className="text-xl font-mono font-bold text-green-400">+{category.cagr}%</p>
            </div>
          </div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Main Column (2/3) */}
          <div className="lg:col-span-2 space-y-6">
            
            <MarketChart 
              data={category.projections || []} 
              title={`${category.title} Market Projection`} 
              cagr={category.cagr + "%"}
            />

            <div>
              <h3 className="text-lg font-display font-medium mb-4 flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-primary" /> Vendor Landscape
              </h3>
              <VendorGrid 
                leaders={leaders.map((v: any) => ({ name: v.name, revenue: v.revenue || "N/A", logo: v.logo }))} 
                emerging={emerging.map((v: any) => ({ name: v.name, funding: v.funding || "N/A", logo: v.logo }))} 
              />
            </div>

            <Card className="border-white/5 bg-card/40 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-lg">Top Use Cases</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {(category.useCases || []).map((useCase: string, i: number) => (
                    <div key={i} data-testid={`text-usecase-${i}`} className="flex items-start gap-2 p-3 rounded-lg bg-white/5 border border-white/5">
                      <div className="mt-1 h-2 w-2 rounded-full bg-primary" />
                      <span className="text-sm font-medium">{useCase}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Premium Section */}
            <Card className="border-amber-500/20 bg-gradient-to-br from-amber-950/20 to-transparent relative overflow-hidden">
               <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 mix-blend-overlay" />
               
               <CardHeader className="relative z-10 flex flex-row items-center justify-between pb-0">
                 <div className="flex items-center gap-2 text-amber-500">
                   <Crown className="w-5 h-5" />
                   <CardTitle className="text-lg">Premium Intelligence</CardTitle>
                 </div>
                 <Badge variant="outline" className="border-amber-500/50 text-amber-500 bg-amber-500/10">PRO ACCESS</Badge>
               </CardHeader>
               
               <CardContent className="relative z-10 pt-4">
                 <Tabs defaultValue="gaps" className="w-full">
                   <TabsList className="bg-black/20 border border-white/5 w-full justify-start mb-4">
                     <TabsTrigger data-testid="tab-gaps" value="gaps" className="data-[state=active]:bg-amber-500/20 data-[state=active]:text-amber-500">
                       Strategic Gaps
                     </TabsTrigger>
                     <TabsTrigger data-testid="tab-competitive" value="competitive" className="data-[state=active]:bg-amber-500/20 data-[state=active]:text-amber-500">
                       Competitive Analysis
                     </TabsTrigger>
                     <TabsTrigger data-testid="tab-gtm" value="gtm" className="data-[state=active]:bg-amber-500/20 data-[state=active]:text-amber-500">
                       GTM Resources
                     </TabsTrigger>
                   </TabsList>

                   <TabsContent value="gaps" className="space-y-3 animate-in fade-in slide-in-from-left-2 duration-300">
                     {(category.gaps || []).map((gap: any, i: number) => (
                       <div key={gap.id || i} className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 rounded-lg bg-black/20 border border-amber-500/10 hover:border-amber-500/30 transition-colors">
                         <div className="flex items-start gap-3">
                            <div className="mt-1 p-1 rounded bg-amber-500/10 text-amber-500">
                              <Target className="w-3 h-3" />
                            </div>
                            <div>
                              <p className="text-xs text-amber-500/70 uppercase tracking-wider mb-1">Market Gap</p>
                              <p className="font-medium text-foreground">{gap.gap}</p>
                            </div>
                         </div>
                         <div className="hidden md:block w-px h-10 bg-white/10" />
                         <div>
                            <p className="text-xs text-green-400/70 uppercase tracking-wider mb-1">Opportunity</p>
                            <p className="font-medium text-foreground">{gap.opportunity}</p>
                         </div>
                         <div className="text-right">
                           <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Upside</p>
                           <p className="font-mono font-bold text-xl text-green-400">{gap.upside}</p>
                         </div>
                       </div>
                     ))}
                   </TabsContent>

                   <TabsContent value="competitive" className="space-y-3 animate-in fade-in slide-in-from-left-2 duration-300">
                      {(category.competitiveAnalysis || []).map((item: any, i: number) => (
                        <div key={item.id || i} className="p-4 rounded-lg bg-black/20 border border-amber-500/10 hover:border-amber-500/30 transition-colors">
                          <div className="flex items-center gap-2 mb-3">
                             <Swords className="w-4 h-4 text-amber-500" />
                             <h4 className="font-medium text-amber-500">Vs. Incumbent: {item.incumbent}</h4>
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="p-3 rounded bg-red-500/10 border border-red-500/20">
                              <p className="text-xs text-red-400 uppercase font-bold mb-1">Vulnerability</p>
                              <p className="text-sm text-foreground/90">{item.vulnerability}</p>
                            </div>
                            <div className="p-3 rounded bg-green-500/10 border border-green-500/20">
                              <p className="text-xs text-green-400 uppercase font-bold mb-1">How Challenger Wins</p>
                              <p className="text-sm text-foreground/90">{item.challengerWin}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                   </TabsContent>

                   <TabsContent value="gtm" className="space-y-3 animate-in fade-in slide-in-from-left-2 duration-300">
                      {(category.gtmResources || []).map((resource: any, i: number) => (
                        <div key={resource.id || i} className="flex items-center justify-between p-4 rounded-lg bg-black/20 border border-amber-500/10 hover:border-amber-500/30 transition-colors group cursor-pointer">
                          <div className="flex items-center gap-3">
                            <div className="p-2 rounded bg-amber-500/10 text-amber-500 group-hover:bg-amber-500 group-hover:text-black transition-colors">
                              <FileText className="w-4 h-4" />
                            </div>
                            <div>
                              <p className="font-medium text-foreground group-hover:text-amber-500 transition-colors">{resource.resource}</p>
                              <div className="flex items-center gap-2 mt-1">
                                <Badge variant="secondary" className="text-[10px] h-5">{resource.type}</Badge>
                                <span className="text-xs text-muted-foreground">{resource.downloads} downloads</span>
                              </div>
                            </div>
                          </div>
                          <Download className="w-4 h-4 text-muted-foreground group-hover:text-amber-500 transition-colors" />
                        </div>
                      ))}
                   </TabsContent>
                 </Tabs>
               </CardContent>
            </Card>

          </div>

          {/* Sidebar Column (1/3) */}
          <div className="space-y-6">
            
            <Card className="border-white/5 bg-primary/5 backdrop-blur-sm">
              <CardHeader className="pb-2">
                <CardTitle className="text-base font-medium flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-primary" /> Key Trends
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {(category.trends || []).map((trend: string, i: number) => (
                  <div key={i} className="flex gap-3 items-start text-sm">
                    <span className="font-mono text-primary/60 font-bold">0{i+1}</span>
                    <p className="text-foreground/90 leading-relaxed">{trend}</p>
                  </div>
                ))}
              </CardContent>
            </Card>

            <NewsFeed news={(category.news || []).map((n: any) => ({ title: n.title, source: n.source, date: n.date }))} />
            
          </div>
        </div>
      </div>
    </Layout>
  );
}
