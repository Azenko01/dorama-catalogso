"use client"

import { useState, useMemo } from "react"
import { HeroBanner } from "@/components/hero-banner"
import { DoramaGrid } from "@/components/dorama-grid"
import { MobileNavigation } from "@/components/mobile-navigation"
import { SearchDialog } from "@/components/search-dialog"
import { FilterDialog, type FilterOptions } from "@/components/filter-dialog"
import { type DoramaItem, doramas } from "@/lib/dorama-data"

export default function HomePage() {
  const [showSearch, setShowSearch] = useState(false)
  const [showFilters, setShowFilters] = useState(false)
  const [filters, setFilters] = useState<FilterOptions>({
    genres: [],
    years: [],
    rating: [0, 10],
    availability: "all",
    countries: [],
  })
  const [selectedDorama, setSelectedDorama] = useState<DoramaItem | null>(null)

  const filteredDramas = useMemo(() => {
    return doramas.filter((dorama) => {
      // Genre filter
      if (filters.genres.length > 0) {
        const hasMatchingGenre = filters.genres.some((genre) =>
          dorama.genre?.toLowerCase().includes(genre.toLowerCase()),
        )
        if (!hasMatchingGenre) return false
      }

      // Year filter
      if (filters.years.length > 0) {
        if (!dorama.year || !filters.years.includes(dorama.year)) return false
      }

      // Rating filter
      if (dorama.rating) {
        if (dorama.rating < filters.rating[0] || dorama.rating > filters.rating[1]) {
          return false
        }
      }

      // Availability filter
      if (filters.availability === "available" && !dorama.link) return false
      if (filters.availability === "unavailable" && dorama.link) return false

      // Country filter
      if (filters.countries.length > 0) {
        if (!dorama.country || !filters.countries.includes(dorama.country)) return false
      }

      return true
    })
  }, [filters])

  const handleSelectDorama = (dorama: DoramaItem) => {
    setSelectedDorama(dorama)
    // Scroll to the dorama in the grid or show details
    const element = document.getElementById(`dorama-${dorama.id}`)
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "center" })
    }
  }

  const handleApplyFilters = (newFilters: FilterOptions) => {
    setFilters(newFilters)
  }

  const getActiveFiltersCount = () => {
    let count = 0
    if (filters.genres.length > 0) count += filters.genres.length
    if (filters.years.length > 0) count += filters.years.length
    if (filters.rating[0] > 0 || filters.rating[1] < 10) count++
    if (filters.availability !== "all") count++
    if (filters.countries.length > 0) count += filters.countries.length
    return count
  }

  return (
    <>
      <MobileNavigation
        onSearchClick={() => setShowSearch(true)}
        onFilterClick={() => setShowFilters(true)}
        favoriteCount={0}
      />

      <main className="min-h-screen pb-20 md:pb-0">
        <HeroBanner />

        <section className="py-8 sm:py-16 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-8 sm:mb-12">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 sm:mb-4">Топ дорам</h2>
              <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">СОЛЯ ФІГНІ НЕ ПОРЕКОМЕНДУЄ</p>

              {getActiveFiltersCount() > 0 && (
                <div className="mt-4 flex justify-center">
                  <div className="bg-primary/10 text-primary px-4 py-2 rounded-full text-sm">
                    Показано {filteredDramas.length} з {doramas.length} дорам
                    {getActiveFiltersCount() > 0 && ` (${getActiveFiltersCount()} фільтрів)`}
                  </div>
                </div>
              )}
            </div>

            <DoramaGrid dramas={filteredDramas} />
          </div>
        </section>
      </main>

      <SearchDialog isOpen={showSearch} onClose={() => setShowSearch(false)} onSelectDorama={handleSelectDorama} />

      <FilterDialog
        isOpen={showFilters}
        onClose={() => setShowFilters(false)}
        onApplyFilters={handleApplyFilters}
        currentFilters={filters}
      />
    </>
  )
}
