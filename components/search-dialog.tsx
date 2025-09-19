"use client"

import { useState, useEffect } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Search, X, Clock, TrendingUp } from "lucide-react"
import { type DoramaItem, searchDoramas } from "@/lib/dorama-data"

interface SearchDialogProps {
  isOpen: boolean
  onClose: () => void
  onSelectDorama: (dorama: DoramaItem) => void
}

export function SearchDialog({ isOpen, onClose, onSelectDorama }: SearchDialogProps) {
  const [query, setQuery] = useState("")
  const [results, setResults] = useState<DoramaItem[]>([])
  const [recentSearches, setRecentSearches] = useState<string[]>([])
  const [isSearching, setIsSearching] = useState(false)

  // Popular search terms
  const popularSearches = ["романтика", "триллер", "2023", "комедія", "історична"]

  useEffect(() => {
    // Load recent searches from localStorage
    const saved = localStorage.getItem("dorama-recent-searches")
    if (saved) {
      setRecentSearches(JSON.parse(saved))
    }
  }, [])

  useEffect(() => {
    if (query.trim()) {
      setIsSearching(true)
      const searchResults = searchDoramas(query)
      setResults(searchResults)
      setIsSearching(false)
    } else {
      setResults([])
    }
  }, [query])

  const handleSearch = (searchTerm: string) => {
    setQuery(searchTerm)

    // Add to recent searches
    const updated = [searchTerm, ...recentSearches.filter((s) => s !== searchTerm)].slice(0, 5)
    setRecentSearches(updated)
    localStorage.setItem("dorama-recent-searches", JSON.stringify(updated))
  }

  const handleSelectDorama = (dorama: DoramaItem) => {
    onSelectDorama(dorama)
    onClose()
  }

  const clearRecentSearches = () => {
    setRecentSearches([])
    localStorage.removeItem("dorama-recent-searches")
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-2xl max-h-[80vh] p-0">
        <DialogHeader className="p-6 pb-0">
          <DialogTitle className="flex items-center gap-2">
            <Search className="h-5 w-5" />
            Пошук дорам
          </DialogTitle>
        </DialogHeader>

        <div className="px-6">
          {/* Search Input */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Пошук за назвою, жанром, роком..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="pl-10 pr-10"
              autoFocus
            />
            {query && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setQuery("")}
                className="absolute right-1 top-1/2 transform -translate-y-1/2 h-8 w-8 p-0"
              >
                <X className="h-4 w-4" />
              </Button>
            )}
          </div>
        </div>

        <ScrollArea className="max-h-96 px-6">
          {!query ? (
            <div className="space-y-6 py-4">
              {/* Recent Searches */}
              {recentSearches.length > 0 && (
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-sm font-medium flex items-center gap-2">
                      <Clock className="h-4 w-4" />
                      Недавні пошуки
                    </h3>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={clearRecentSearches}
                      className="text-xs text-muted-foreground hover:text-foreground"
                    >
                      Очистити
                    </Button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {recentSearches.map((search, index) => (
                      <Badge
                        key={index}
                        variant="secondary"
                        className="cursor-pointer hover:bg-secondary/80"
                        onClick={() => handleSearch(search)}
                      >
                        {search}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {/* Popular Searches */}
              <div>
                <h3 className="text-sm font-medium mb-3 flex items-center gap-2">
                  <TrendingUp className="h-4 w-4" />
                  Популярні запити
                </h3>
                <div className="flex flex-wrap gap-2">
                  {popularSearches.map((search, index) => (
                    <Badge
                      key={index}
                      variant="outline"
                      className="cursor-pointer hover:bg-primary hover:text-primary-foreground"
                      onClick={() => handleSearch(search)}
                    >
                      {search}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="py-4">
              {isSearching ? (
                <div className="text-center py-8 text-muted-foreground">Пошук...</div>
              ) : results.length > 0 ? (
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground mb-4">Знайдено {results.length} результатів</p>
                  {results.map((dorama) => (
                    <div
                      key={dorama.id}
                      onClick={() => handleSelectDorama(dorama)}
                      className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted cursor-pointer transition-colors"
                    >
                      <div className="w-12 h-16 bg-muted rounded overflow-hidden flex-shrink-0">
                        <img
                          src={
                            dorama.cover ||
                            `/placeholder.svg?height=64&width=48&text=${encodeURIComponent(dorama.title_ru.slice(0, 2)) || "/placeholder.svg"}`
                          }
                          alt={dorama.title_ru}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-sm line-clamp-1">{dorama.title_ru}</h4>
                        <p className="text-xs text-muted-foreground line-clamp-1">{dorama.title_local}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge variant="secondary" className="text-xs">
                            {dorama.year}
                          </Badge>
                          <span className="text-xs text-muted-foreground">{dorama.genre}</span>
                        </div>
                      </div>
                      {dorama.rating && (
                        <div className="text-right">
                          <div className="text-sm font-medium">{dorama.rating}</div>
                          <div className="text-xs text-muted-foreground">★</div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <Search className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>Нічого не знайдено</p>
                  <p className="text-sm">Спробуйте змінити запит</p>
                </div>
              )}
            </div>
          )}
        </ScrollArea>
      </DialogContent>
    </Dialog>
  )
}
