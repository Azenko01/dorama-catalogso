"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Badge } from "@/components/ui/badge"
import { Menu, Heart, Search, Filter, Home, Star } from "lucide-react"

interface MobileNavigationProps {
  onSearchClick?: () => void
  onFilterClick?: () => void
  favoriteCount?: number
}

export function MobileNavigation({ onSearchClick, onFilterClick, favoriteCount = 0 }: MobileNavigationProps) {
  const [isOpen, setIsOpen] = useState(false)

  const menuItems = [
    { icon: Home, label: "Головна", href: "/" },
    { icon: Star, label: "Популярні", href: "#popular" },
    { icon: Heart, label: "Улюблені", href: "#favorites", badge: favoriteCount },
    { icon: Search, label: "Пошук", onClick: onSearchClick },
    { icon: Filter, label: "Фільтри", onClick: onFilterClick },
  ]

  return (
    <>
      {/* Mobile Header */}
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border md:hidden">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center space-x-2">
            <h1 className="text-lg font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Дорами для двох
            </h1>
          </div>

          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="sm" onClick={onSearchClick} className="p-2">
              <Search className="h-5 w-5" />
            </Button>

            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="sm" className="p-2">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80">
                <div className="py-6">
                  <h2 className="text-lg font-semibold mb-6">Меню</h2>
                  <nav className="space-y-2">
                    {menuItems.map((item, index) => (
                      <Button
                        key={index}
                        variant="ghost"
                        className="w-full justify-start h-12"
                        onClick={() => {
                          if (item.onClick) {
                            item.onClick()
                          }
                          setIsOpen(false)
                        }}
                      >
                        <item.icon className="h-5 w-5 mr-3" />
                        <span className="flex-1 text-left">{item.label}</span>
                        {item.badge && item.badge > 0 && (
                          <Badge variant="secondary" className="ml-2">
                            {item.badge}
                          </Badge>
                        )}
                      </Button>
                    ))}
                  </nav>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      {/* Mobile Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-t border-border md:hidden">
        <div className="flex items-center justify-around py-2">
          {menuItems.slice(0, 4).map((item, index) => (
            <Button
              key={index}
              variant="ghost"
              size="sm"
              className="flex-col h-16 px-2 relative"
              onClick={item.onClick}
            >
              <item.icon className="h-5 w-5 mb-1" />
              <span className="text-xs">{item.label}</span>
              {item.badge && item.badge > 0 && (
                <Badge
                  variant="destructive"
                  className="absolute -top-1 -right-1 h-5 w-5 p-0 flex items-center justify-center text-xs"
                >
                  {item.badge}
                </Badge>
              )}
            </Button>
          ))}
        </div>
      </nav>
    </>
  )
}
