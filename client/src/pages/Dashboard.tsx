import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import MarketChart from "@/components/MarketChart";
import { ArrowUpRight, Globe, Zap, Shield, Eye, Loader2 } from "lucide-react";
import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { getIcon } from "@/lib/icons";

export default function Dashboard() {
  const { data: dashboard, isLoading } = useQuery({
    queryKey: ["/api/dashboard"],
    queryFn: api.getDashboard,
  });

  const categories = dashboard?.categories || [];

  const totalTAM = categories.reduce((acc: number, cat: any) => {
    const match = cat.tam?.match(/[\d.]+/);
    return acc + (match ? parseFloat(match[0]) : 0);
  }, 0);
  
  const total2030 = categories.reduce((acc: number, cat: any) => {
    const projections = cat.projections || [];
    const last = projections[projections.length - 1];
    return acc + (last?.value || 0);
  }, 0);

  const fastestGrowing = categories.reduce((best: any, cat: any) => {
    const cagr = parseFloat(cat.cagr) || 0;
    return cagr > (parseFloat(best?.cagr) || 0) ? cat : best;
  }, categories[0]);

  const aggregateProjections = categories.length > 0
    ? (categories[0]?.projections || []).map((_: any, i: number) => ({
        year: categories[0].projections[i].year,
        value: parseFloat(categories.reduce((sum: number, cat: any) => {
          return sum + (cat.projections?.[i]?.value || 0);
        }, 0).toFixed(1)),
      }))
    : [];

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
      <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 data-testid="text-dashboard-title" className="text-3xl md:text-4xl font-display font-bold text-foreground">
              Autonomous IT <span className="text-muted-foreground font-light">Market Landscape</span>
            </h1>
            <p className="mt-2 text-muted-foreground max-w-2xl text-lg">
              Strategic intelligence on the future of IT Operations, Automation, and Security.
            </p>
          </div>
          <div className="text-right hidden md:block">
            <p className="text-sm text-muted-foreground">Market Cap Coverage</p>
            <p data-testid="text-total-tam" className="text-2xl font-mono font-bold text-primary">${totalTAM.toFixed(1)}B <span className="text-sm text-muted-foreground font-sans">FY23</span></p>
          </div>
        </div>

        {/* High Level Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="bg-primary/5 border-primary/20 backdrop-blur-sm">
            <CardContent className="p-6 flex flex-col justify-between h-full">
              <div className="p-2 w-fit rounded-lg bg-primary/20 text-primary mb-4">
                <Globe className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground font-medium">Total Addressable Market (2030)</p>
                <h3 data-testid="text-total-2030" className="text-3xl font-display font-bold mt-1">${total2030.toFixed(1)}B</h3>
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-white/5 border-white/5 hover:border-white/10 transition-colors backdrop-blur-sm">
             <CardContent className="p-6 flex flex-col justify-between h-full">
              <div className="p-2 w-fit rounded-lg bg-blue-500/20 text-blue-400 mb-4">
                <Zap className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground font-medium">Fastest Growing Sector</p>
                <h3 className="text-xl font-display font-bold mt-1">{fastestGrowing?.title || "N/A"}</h3>
                <p className="text-sm text-green-400 font-mono mt-1">+{fastestGrowing?.cagr || "0"}% CAGR</p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border-white/5 hover:border-white/10 transition-colors backdrop-blur-sm">
             <CardContent className="p-6 flex flex-col justify-between h-full">
              <div className="p-2 w-fit rounded-lg bg-orange-500/20 text-orange-400 mb-4">
                <Shield className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground font-medium">Categories Tracked</p>
                <h3 className="text-3xl font-display font-bold mt-1">{categories.length}</h3>
                <p className="text-sm text-muted-foreground mt-1">Market Segments</p>
              </div>
            </CardContent>
          </Card>

           <Card className="bg-white/5 border-white/5 hover:border-white/10 transition-colors backdrop-blur-sm">
             <CardContent className="p-6 flex flex-col justify-between h-full">
              <div className="p-2 w-fit rounded-lg bg-purple-500/20 text-purple-400 mb-4">
                <Eye className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground font-medium">Active Vendors Tracked</p>
                <h3 className="text-3xl font-display font-bold mt-1">142+</h3>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category: any) => {
            const IconComp = getIcon(category.icon);
            return (
              <Link key={category.slug} href={`/category/${category.slug}`}>
                <Card data-testid={`card-category-${category.slug}`} className="group h-full border-white/5 bg-card/40 hover:bg-card/60 backdrop-blur-sm hover:border-primary/50 transition-all duration-300 cursor-pointer overflow-hidden relative">
                  <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <ArrowUpRight className="w-5 h-5 text-primary" />
                  </div>
                  <CardHeader className="pb-2">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-lg bg-white/5 group-hover:bg-primary/20 group-hover:text-primary transition-colors">
                        <IconComp className="w-5 h-5" />
                      </div>
                      <CardTitle className="text-lg">{category.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground line-clamp-2 mb-4 h-10">
                      {category.description}
                    </p>
                    
                    <div className="grid grid-cols-2 gap-4 mt-4 pt-4 border-t border-white/5">
                      <div>
                        <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Current TAM</p>
                        <p className="font-mono font-bold text-lg">{category.tam}</p>
                      </div>
                      <div>
                        <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Growth</p>
                        <p className="font-mono font-bold text-lg text-green-400">+{category.cagr}%</p>
                      </div>
                    </div>
                  </CardContent>
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                </Card>
              </Link>
            );
          })}
        </div>

        {/* Global Market Chart Preview */}
        {aggregateProjections.length > 0 && (
          <div className="mt-8">
            <MarketChart 
              data={aggregateProjections} 
              title="Total Autonomous IT Market Projection" 
              cagr="16.4%" 
            />
          </div>
        )}
      </div>
    </Layout>
  );
}
