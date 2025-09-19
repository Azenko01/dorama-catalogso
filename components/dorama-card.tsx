"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Play, Star, ExternalLink, Heart } from "lucide-react"
import type { DoramaItem } from "@/lib/dorama-data"
import Image from "next/image"

interface DoramaCardProps {
  dorama: DoramaItem
  onWatch: (dorama: DoramaItem) => void
}

export function DoramaCard({ dorama, onWatch }: DoramaCardProps) {
  const [isHovered, setIsHovered] = useState(false)
  const [isFavorite, setIsFavorite] = useState(false)

  const handleWatchClick = (e: React.MouseEvent) => {
    e.preventDefault()
    onWatch(dorama)
  }

  const toggleFavorite = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsFavorite(!isFavorite)
  }

  return (
    <Card
      className="group overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 bg-card"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative aspect-[3/4] sm:aspect-[3/4] overflow-hidden">
        {/* Drama poster */}
        <Image
          src={dorama.cover || `/placeholder.svg?height=400&width=300&text=${encodeURIComponent(dorama.title_ru)}`}
          alt={dorama.title_ru}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-110"
        />

        {/* Overlay with gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Favorite button */}
        <button
          onClick={toggleFavorite}
          className="absolute top-2 sm:top-3 right-2 sm:right-3 p-1.5 sm:p-2 rounded-full bg-black/50 backdrop-blur-sm text-white hover:bg-black/70 transition-all duration-200 touch-manipulation"
        >
          <Heart className={`h-3 w-3 sm:h-4 sm:w-4 ${isFavorite ? "fill-red-500 text-red-500" : "text-white"}`} />
        </button>

        {/* Rating badge */}
        {dorama.rating && (
          <Badge className="absolute top-2 sm:top-3 left-2 sm:left-3 bg-primary/90 text-primary-foreground text-xs">
            <Star className="h-2 w-2 sm:h-3 sm:w-3 mr-1 fill-current" />
            {dorama.rating}
          </Badge>
        )}

        {/* Play button overlay - adjusted for mobile */}
        <div
          className={`absolute inset-0 flex items-center justify-center transition-opacity duration-300 ${isHovered ? "opacity-100" : "opacity-0 sm:opacity-0"} sm:group-hover:opacity-100`}
        >
          <Button
            onClick={handleWatchClick}
            size="sm"
            className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full shadow-lg text-sm sm:text-base px-3 sm:px-4 py-2 touch-manipulation"
          >
            <Play className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2 fill-current" />
            <span className="hidden sm:inline">Смотреть</span>
            <span className="sm:hidden">Play</span>
          </Button>
        </div>
      </div>

      <CardContent className="p-3 sm:p-4 space-y-2 sm:space-y-3">
        {/* Title */}
        <div>
          <h3 className="font-semibold text-sm sm:text-lg text-card-foreground line-clamp-2 group-hover:text-primary transition-colors">
            {dorama.title_ru}
          </h3>
          {dorama.title_local !== dorama.title_ru && (
            <p className="text-xs sm:text-sm text-muted-foreground line-clamp-1">{dorama.title_local}</p>
          )}
        </div>

        {/* Genre and year */}
        <div className="flex items-center justify-between text-xs sm:text-sm text-muted-foreground">
          <span className="line-clamp-1">{dorama.genre}</span>
          <span>{dorama.year}</span>
        </div>

        {/* Episodes count */}
        {dorama.episodes && <div className="text-xs sm:text-sm text-muted-foreground">{dorama.episodes} серий</div>}

        {/* Platform indicator and watch button */}
        <div className="flex items-center justify-between">
          <Badge variant="secondary" className="text-xs">
            {dorama.preferred}
          </Badge>

          {/* Watch button - mobile optimized */}
          <Button
            onClick={handleWatchClick}
            variant="ghost"
            size="sm"
            className="text-secondary hover:text-secondary-foreground hover:bg-secondary text-xs sm:text-sm px-2 sm:px-3 py-1 touch-manipulation"
          >
            <ExternalLink className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
            <span className="hidden sm:inline">Смотреть</span>
            <span className="sm:hidden">Watch</span>
          </Button>
        </div>

        {/* Notes - hidden on mobile to save space */}
        {dorama.notes && <p className="text-xs text-muted-foreground line-clamp-2 hidden sm:block">{dorama.notes}</p>}
      </CardContent>
    </Card>
  )
}
