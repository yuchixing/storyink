import { useState, useMemo } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Search, X } from "lucide-react";
import ToolCard from "./ToolCard";
import { aiTools, categories, type Category } from "@/data/tools";

export default function ToolGrid() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<Category>("全部");

  const filteredTools = useMemo(() => {
    return aiTools.filter((tool) => {
      const matchesSearch =
        searchQuery === "" ||
        tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tool.shortDescription.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tool.tags.some((tag) =>
          tag.toLowerCase().includes(searchQuery.toLowerCase())
        );

      const matchesCategory =
        selectedCategory === "全部" || tool.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  const featuredTools = useMemo(
    () => filteredTools.filter((tool) => tool.isFeatured),
    [filteredTools]
  );

  const regularTools = useMemo(
    () => filteredTools.filter((tool) => !tool.isFeatured),
    [filteredTools]
  );

  return (
    <div className="space-y-8">
      {/* Search and Filter Section */}
      <div className="space-y-4">
        <div className="relative max-w-2xl mx-auto">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#808080]" />
          <Input
            placeholder="搜索 AI 工具..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 pr-10 border-[#e0e0e0] focus-visible:ring-[#0a0a0a]/20"
          />
          {searchQuery && (
            <Button
              variant="ghost"
              size="sm"
              className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7 p-0"
              onClick={() => setSearchQuery("")}
            >
              <X className="h-4 w-4" />
            </Button>
          )}
        </div>

        <div className="flex flex-wrap justify-center gap-2">
          {categories.map((category) => (
            <Badge
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              className="cursor-pointer px-3 py-1 text-sm hover:bg-[#0a0a0a] hover:text-white transition-colors"
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </Badge>
          ))}
        </div>
      </div>

      {/* Results Count */}
      <div className="text-center text-sm text-[#808080]">
        找到 {filteredTools.length} 个工具
      </div>

      {/* Featured Tools */}
      {featuredTools.length > 0 && selectedCategory === "全部" && !searchQuery && (
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-center text-[#0a0a0a]">精选推荐</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {featuredTools.map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>
        </div>
      )}

      {/* Regular Tools */}
      <div className="space-y-4">
        {(featuredTools.length > 0 && selectedCategory === "全部" && !searchQuery) && (
          <h2 className="text-2xl font-bold text-center text-[#0a0a0a]">全部工具</h2>
        )}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {(selectedCategory === "全部" && !searchQuery ? regularTools : filteredTools).map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      </div>

      {/* No Results */}
      {filteredTools.length === 0 && (
        <div className="text-center py-12">
          <p className="text-lg text-[#808080]">没有找到匹配的工具</p>
          <Button
            variant="outline"
            className="mt-4 border-[#e0e0e0] hover:border-[#0a0a0a] hover:text-[#0a0a0a]"
            onClick={() => {
              setSearchQuery("");
              setSelectedCategory("全部");
            }}
          >
            清除筛选
          </Button>
        </div>
      )}
    </div>
  );
}
