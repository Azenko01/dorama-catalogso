"use client"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ExternalLink, Shield, AlertTriangle } from "lucide-react"
import type { DoramaItem } from "@/lib/dorama-data"

interface ExternalLinkDialogProps {
  dorama: DoramaItem | null
  isOpen: boolean
  onClose: () => void
  onConfirm: () => void
}

export function ExternalLinkDialog({ dorama, isOpen, onClose, onConfirm }: ExternalLinkDialogProps) {
  if (!dorama) return null

  const getDomainFromUrl = (url: string) => {
    try {
      return new URL(url).hostname
    } catch {
      return url
    }
  }

  const handleConfirm = () => {
    onConfirm()
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <ExternalLink className="h-5 w-5 text-secondary" />
            Перехід на зовнішній сайт
          </DialogTitle>
          <DialogDescription>Ви збираєтеся перейти на зовнішній сайт для перегляду дорами</DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {/* Drama info */}
          <div className="bg-muted/50 rounded-lg p-4">
            <h3 className="font-semibold text-lg">{dorama.title_ru}</h3>
            {dorama.title_local !== dorama.title_ru && (
              <p className="text-sm text-muted-foreground">{dorama.title_local}</p>
            )}
            <div className="flex items-center gap-2 mt-2">
              <Badge variant="secondary">{dorama.preferred}</Badge>
              <span className="text-sm text-muted-foreground">
                {dorama.year} • {dorama.episodes} серій
              </span>
            </div>
          </div>

          {/* External site info */}
          <div className="border rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <Shield className="h-4 w-4 text-green-600" />
              <span className="font-medium">Цільовий сайт:</span>
            </div>
            <p className="text-sm text-muted-foreground mb-2">
              {dorama.link ? getDomainFromUrl(dorama.link) : dorama.preferred}
            </p>
            <p className="text-xs text-muted-foreground">{dorama.notes}</p>
          </div>

          {/* Security notice */}
          <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-3">
            <div className="flex items-start gap-2">
              <AlertTriangle className="h-4 w-4 text-yellow-600 mt-0.5 flex-shrink-0" />
              <div className="text-sm">
                <p className="font-medium text-yellow-800 dark:text-yellow-200 mb-1">Безпека</p>
                <p className="text-yellow-700 dark:text-yellow-300">
                  Сайт відкриється в новій вкладці. Ми не несемо відповідальності за вміст зовнішніх сайтів.
                </p>
              </div>
            </div>
          </div>
        </div>

        <DialogFooter className="flex-col sm:flex-row gap-2">
          <Button variant="outline" onClick={onClose} className="w-full sm:w-auto bg-transparent">
            Скасувати
          </Button>
          <Button onClick={handleConfirm} className="w-full sm:w-auto bg-secondary hover:bg-secondary/90">
            <ExternalLink className="h-4 w-4 mr-2" />
            Перейти до перегляду
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
