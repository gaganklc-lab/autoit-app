import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Newspaper, ExternalLink } from "lucide-react";

interface NewsItem {
  title: string;
  source: string;
  date: string;
}

export default function NewsFeed({ news }: { news: NewsItem[] }) {
  return (
    <Card className="border-white/5 bg-card/40 backdrop-blur-sm h-full">
      <CardHeader className="flex flex-row items-center gap-2 pb-4">
        <Newspaper className="w-4 h-4 text-muted-foreground" />
        <CardTitle className="text-base font-medium">Latest Updates</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {news.map((item, idx) => (
          <div key={idx} className="group relative pl-4 border-l-2 border-white/5 hover:border-primary transition-colors">
            <div className="flex flex-col gap-1">
              <h4 className="text-sm font-medium leading-snug group-hover:text-primary transition-colors cursor-pointer flex items-center gap-1">
                {item.title}
                <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
              </h4>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <span className="font-mono text-[10px] uppercase bg-white/5 px-1.5 py-0.5 rounded text-white/70">{item.source}</span>
                <span>•</span>
                <span>{item.date}</span>
              </div>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
