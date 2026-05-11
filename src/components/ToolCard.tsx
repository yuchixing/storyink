import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Star, MessageSquare, Palette, Code, Video, Mic, FileText, Bot, Boxes, Image, MessageCircle, Terminal, PenTool, Edit, Search, Presentation, Music } from "lucide-react";
import type { AITool } from "@/data/tools";

const iconMap: Record<string, React.ElementType> = {
  MessageSquare,
  MessageCircle,
  Palette,
  Image,
  Code,
  Terminal,
  Video,
  Mic,
  FileText,
  Bot,
  Boxes,
  PenTool,
  Edit,
  Search,
  Presentation,
  Music,
};

interface ToolCardProps {
  tool: AITool;
}

export default function ToolCard({ tool }: ToolCardProps) {
  const IconComponent = iconMap[tool.icon] || Bot;

  return (
    <Card className="group relative overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1 border-[#e0e0e0] bg-white">
      {tool.isFeatured && (
        <div className="absolute top-3 right-3">
          <Star className="h-5 w-5 fill-[#ed6c02] text-[#ed6c02]" />
        </div>
      )}
      <CardHeader className="pb-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#f5f5f5] border border-[#e0e0e0]">
            <IconComponent className="h-5 w-5 text-[#0a0a0a]" />
          </div>
          <div className="flex-1 min-w-0">
            <CardTitle className="text-[15px] font-semibold text-[#0a0a0a]">{tool.name}</CardTitle>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4 pt-0">
        <CardDescription className="line-clamp-2 text-sm text-[#808080] leading-relaxed">
          {tool.shortDescription}
        </CardDescription>
        
        <div className="flex flex-wrap gap-1.5">
          {tool.tags.map((tag) => (
            <Badge key={tag} variant="secondary" className="text-xs bg-[#f5f5f5] text-[#404040] hover:bg-[#e8e8e8]">
              {tag}
            </Badge>
          ))}
        </div>

        <div className="flex items-center justify-between pt-2">
          <Badge 
            variant={tool.startingPrice === 0 || tool.startingPrice === null ? "default" : "outline"} 
            className="text-xs font-mono"
          >
            {tool.startingPrice === 0 || tool.startingPrice === null ? "免费" : `$${tool.startingPrice}起`}
          </Badge>
          <Button
            size="sm"
            variant="ghost"
            className="h-8 w-8 p-0 opacity-0 group-hover:opacity-100 transition-opacity"
            asChild
          >
            <a href={tool.websiteUrl} target="_blank" rel="noopener noreferrer">
              <ExternalLink className="h-4 w-4" />
            </a>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
