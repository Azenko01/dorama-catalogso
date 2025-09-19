"use client"

import { useState } from "react"
import { DoramaCard } from "./dorama-card"
import { ExternalLinkDialog } from "./external-link-dialog"
import { type DoramaItem, doramas } from "@/lib/dorama-data"

interface DoramaGridProps {
  dramas?: DoramaItem[]
}

export function DoramaGrid({ dramas = doramas }: DoramaGridProps) {
  const [selectedDrama, setSelectedDrama] = useState<DoramaItem | null>(null)
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  const handleWatch = (dorama: DoramaItem) => {
    if (dorama.link) {
      setSelectedDrama(dorama)
      setIsDialogOpen(true)
    } else {
      // Show message that drama is not available yet
      alert(`К сожалению, "${dorama.title_ru}" пока недоступна для просмотра. Мы работаем над добавлением этой дорамы.`)
    }
  }

  const handleConfirmWatch = () => {
    if (selectedDrama?.link) {
      window.open(selectedDrama.link, "_blank", "noopener,noreferrer")
    }
  }

  const handleCloseDialog = () => {
    setIsDialogOpen(false)
    setSelectedDrama(null)
  }

  return (
    <>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-4 md:gap-6">
        {dramas.map((dorama) => (
          <DoramaCard key={dorama.id} dorama={dorama} onWatch={handleWatch} />
        ))}
      </div>

      <ExternalLinkDialog
        dorama={selectedDrama}
        isOpen={isDialogOpen}
        onClose={handleCloseDialog}
        onConfirm={handleConfirmWatch}
      />
    </>
  )
}
