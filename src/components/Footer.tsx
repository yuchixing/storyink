import { Sparkles, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t bg-muted/50">
      <div className="container mx-auto py-8 px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            <span className="text-lg font-semibold">StoryInk</span>
          </div>
          
          <p className="text-sm text-muted-foreground flex items-center gap-1">
            用 <Heart className="h-4 w-4 fill-red-400 text-red-400" /> 打造 · 发现最好的 AI 工具
          </p>
          
          <div className="text-sm text-muted-foreground">
            © 2024 StoryInk. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
