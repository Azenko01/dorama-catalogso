"use client"

import { useState, useEffect } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Slider } from "@/components/ui/slider"
import { Checkbox } from "@/components/ui/checkbox"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import { Filter, RotateCcw } from "lucide-react"
import { getGenres, getYears } from "@/lib/dorama-data"

export interface FilterOptions {
  genres: string[]
  years: number[]
  rating: number[]
  availability: "all" | "available" | "unavailable"
  countries: string[]
}

interface FilterDialogProps {
  isOpen: boolean
  onClose: () => void
  onApplyFilters: (filters: FilterOptions) => void
  currentFilters: FilterOptions
}

export function FilterDialog({ isOpen, onClose, onApplyFilters, currentFilters }: FilterDialogProps) {
  const [filters, setFilters] = useState<FilterOptions>(currentFilters)

  const genres = getGenres()
  const years = getYears()
  const countries = ["Південна Корея", "Китай", "Японія", "Таїланд"]

  useEffect(() => {
    setFilters(currentFilters)
  }, [currentFilters, isOpen])

  const handleGenreToggle = (genre: string) => {
    setFilters((prev) => ({
      ...prev,
      genres: prev.genres.includes(genre) ? prev.genres.filter((g) => g !== genre) : [...prev.genres, genre],
    }))
  }

  const handleYearToggle = (year: number) => {
    setFilters((prev) => ({
      ...prev,
      years: prev.years.includes(year) ? prev.years.filter((y) => y !== year) : [...prev.years, year],
    }))
  }

  const handleCountryToggle = (country: string) => {
    setFilters((prev) => ({
      ...prev,
      countries: prev.countries.includes(country)
        ? prev.countries.filter((c) => c !== country)
        : [...prev.countries, country],
    }))
  }

  const handleRatingChange = (value: number[]) => {
    setFilters((prev) => ({
      ...prev,
      rating: value,
    }))
  }

  const resetFilters = () => {
    const defaultFilters: FilterOptions = {
      genres: [],
      years: [],
      rating: [0, 10],
      availability: "all",
      countries: [],
    }
    setFilters(defaultFilters)
  }

  const applyFilters = () => {
    onApplyFilters(filters)
    onClose()
  }

  const getActiveFiltersCount = () => {
    let count = 0
    if (filters.genres.length > 0) count++
    if (filters.years.length > 0) count++
    if (filters.rating[0] > 0 || filters.rating[1] < 10) count++
    if (filters.availability !== "all") count++
    if (filters.countries.length > 0) count++
    return count
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-2xl max-h-[80vh]">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Filter className="h-5 w-5" />
              Фільтри
            </div>
            {getActiveFiltersCount() > 0 && <Badge variant="secondary">{getActiveFiltersCount()} активних</Badge>}
          </DialogTitle>
        </DialogHeader>

        <ScrollArea className="max-h-96">
          <div className="space-y-6 pr-4">
            {/* Genres */}
            <div>
              <h3 className="font-medium mb-3">Жанри</h3>
              <div className="flex flex-wrap gap-2">
                {genres.map((genre) => (
                  <Badge
                    key={genre}
                    variant={filters.genres.includes(genre) ? "default" : "outline"}
                    className="cursor-pointer hover:bg-primary hover:text-primary-foreground"
                    onClick={() => handleGenreToggle(genre)}
                  >
                    {genre}
                  </Badge>
                ))}
              </div>
            </div>

            <Separator />

            {/* Years */}
            <div>
              <h3 className="font-medium mb-3">Роки</h3>
              <div className="flex flex-wrap gap-2">
                {years.slice(0, 10).map((year) => (
                  <Badge
                    key={year}
                    variant={filters.years.includes(year) ? "default" : "outline"}
                    className="cursor-pointer hover:bg-primary hover:text-primary-foreground"
                    onClick={() => handleYearToggle(year)}
                  >
                    {year}
                  </Badge>
                ))}
              </div>
            </div>

            <Separator />

            {/* Rating */}
            <div>
              <h3 className="font-medium mb-3">
                Рейтинг: {filters.rating[0]} - {filters.rating[1]}
              </h3>
              <Slider
                value={filters.rating}
                onValueChange={handleRatingChange}
                max={10}
                min={0}
                step={0.1}
                className="w-full"
              />
            </div>

            <Separator />

            {/* Availability */}
            <div>
              <h3 className="font-medium mb-3">Доступність</h3>
              <div className="space-y-2">
                {[
                  { value: "all", label: "Всі дорами" },
                  { value: "available", label: "Тільки доступні" },
                  { value: "unavailable", label: "Недоступні" },
                ].map((option) => (
                  <div key={option.value} className="flex items-center space-x-2">
                    <Checkbox
                      id={option.value}
                      checked={filters.availability === option.value}
                      onCheckedChange={() =>
                        setFilters((prev) => ({
                          ...prev,
                          availability: option.value as FilterOptions["availability"],
                        }))
                      }
                    />
                    <label
                      htmlFor={option.value}
                      className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                    >
                      {option.label}
                    </label>
                  </div>
                ))}
              </div>
            </div>

            <Separator />

            {/* Countries */}
            <div>
              <h3 className="font-medium mb-3">Країни</h3>
              <div className="flex flex-wrap gap-2">
                {countries.map((country) => (
                  <Badge
                    key={country}
                    variant={filters.countries.includes(country) ? "default" : "outline"}
                    className="cursor-pointer hover:bg-primary hover:text-primary-foreground"
                    onClick={() => handleCountryToggle(country)}
                  >
                    {country}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </ScrollArea>

        <DialogFooter className="flex-col sm:flex-row gap-2">
          <Button variant="outline" onClick={resetFilters} className="w-full sm:w-auto bg-transparent">
            <RotateCcw className="h-4 w-4 mr-2" />
            Скинути
          </Button>
          <div className="flex gap-2 w-full sm:w-auto">
            <Button variant="outline" onClick={onClose} className="flex-1 sm:flex-none bg-transparent">
              Скасувати
            </Button>
            <Button onClick={applyFilters} className="flex-1 sm:flex-none">
              Застосувати
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
