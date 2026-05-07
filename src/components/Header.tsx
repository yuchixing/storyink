import { Button } from "@/components/ui/button";
import { Sparkles, Github } from "lucide-react";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#e0e0e0] bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="container mx-auto flex h-14 items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <Sparkles className="h-6 w-6 text-[#0a0a0a]" />
          <span className="text-xl font-bold text-[#0a0a0a]">StoryInk</span>
        </div>
        
        <nav className="hidden md:flex items-center gap-6">
          <a href="/" className="text-sm font-medium text-[#404040] hover:text-[#0a0a0a] transition-colors">
            首页
          </a>
          <a href="/tools" className="text-sm font-medium text-[#404040] hover:text-[#0a0a0a] transition-colors">
            工具
          </a>
          <a href="/guides" className="text-sm font-medium text-[#404040] hover:text-[#0a0a0a] transition-colors">
            指南
          </a>
        </nav>

        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" asChild>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2"
            >
              <Github className="h-4 w-4" />
              <span className="hidden sm:inline">GitHub</span>
            </a>
          </Button>
        </div>
      </div>
    </header>
  );
}
