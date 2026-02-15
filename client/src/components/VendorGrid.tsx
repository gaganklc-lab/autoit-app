import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Trophy, Rocket } from "lucide-react";

interface Vendor {
  name: string;
  revenue?: string;
  funding?: string;
  logo: string;
}

interface VendorGridProps {
  leaders: Vendor[];
  emerging: Vendor[];
}

export default function VendorGrid({ leaders, emerging }: VendorGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Leaders Column */}
      <Card className="border-white/5 bg-gradient-to-br from-card/40 to-card/10 backdrop-blur-sm">
        <CardHeader className="flex flex-row items-center gap-2 pb-2">
          <div className="p-2 rounded-lg bg-yellow-500/10">
            <Trophy className="w-5 h-5 text-yellow-500" />
          </div>
          <CardTitle className="text-lg">Market Leaders</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 pt-4">
          {leaders.map((vendor) => (
            <div key={vendor.name} className="flex items-center justify-between p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors border border-white/5">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center font-bold text-xs text-muted-foreground border border-white/10">
                  {vendor.logo}
                </div>
                <div>
                  <p className="font-medium text-sm">{vendor.name}</p>
                  <p className="text-xs text-muted-foreground">Incumbent</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold font-mono">{vendor.revenue}</p>
                <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Revenue</p>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Emerging Column */}
      <Card className="border-white/5 bg-gradient-to-br from-card/40 to-card/10 backdrop-blur-sm">
        <CardHeader className="flex flex-row items-center gap-2 pb-2">
          <div className="p-2 rounded-lg bg-primary/10">
            <Rocket className="w-5 h-5 text-primary" />
          </div>
          <CardTitle className="text-lg">Emerging Challengers</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 pt-4">
          {emerging.map((vendor) => (
            <div key={vendor.name} className="flex items-center justify-between p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors border border-white/5 group relative overflow-hidden">
              <div className="absolute inset-y-0 left-0 w-1 bg-primary/50 group-hover:bg-primary transition-colors" />
              <div className="flex items-center gap-3 pl-2">
                <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center font-bold text-xs text-primary border border-primary/20">
                  {vendor.logo}
                </div>
                <div>
                  <p className="font-medium text-sm">{vendor.name}</p>
                  <p className="text-xs text-primary/80 flex items-center gap-1">
                    High Growth
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold font-mono text-primary">{vendor.funding}</p>
                <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Funding</p>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
