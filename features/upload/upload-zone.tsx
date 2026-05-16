"use client"

import * as React from "react"
import { Plus, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const MIN_PHOTOS = 6
const MAX_PHOTOS = 9
const ACCEPTED_TYPES = ["image/jpeg", "image/png", "image/webp"]

type Photo = {
  id: string
  file: File
  url: string
}

export function UploadZone() {
  const [photos, setPhotos] = React.useState<Photo[]>([])
  const [dragOver, setDragOver] = React.useState(false)
  const inputRef = React.useRef<HTMLInputElement>(null)

  React.useEffect(() => {
    return () => {
      photos.forEach((p) => URL.revokeObjectURL(p.url))
    }
    // intentionally empty deps — cleanup runs only on unmount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const addFiles = (files: FileList | File[]) => {
    const accepted = Array.from(files).filter((f) =>
      ACCEPTED_TYPES.includes(f.type),
    )
    setPhotos((prev) => {
      const remaining = MAX_PHOTOS - prev.length
      const next = accepted.slice(0, remaining).map((file) => ({
        id: crypto.randomUUID(),
        file,
        url: URL.createObjectURL(file),
      }))
      return [...prev, ...next]
    })
  }

  const removePhoto = (id: string) => {
    setPhotos((prev) => {
      const target = prev.find((p) => p.id === id)
      if (target) URL.revokeObjectURL(target.url)
      return prev.filter((p) => p.id !== id)
    })
  }

  const openPicker = () => inputRef.current?.click()

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setDragOver(false)
    if (e.dataTransfer.files?.length) addFiles(e.dataTransfer.files)
  }

  const ready = photos.length >= MIN_PHOTOS
  const empty = photos.length === 0
  const full = photos.length >= MAX_PHOTOS

  return (
    <section className="space-y-8">
      {empty ? (
        <button
          type="button"
          onClick={openPicker}
          onDragOver={(e) => {
            e.preventDefault()
            setDragOver(true)
          }}
          onDragLeave={() => setDragOver(false)}
          onDrop={handleDrop}
          className={cn(
            "flex w-full flex-col items-center justify-center",
            "aspect-[4/3] border border-dashed border-border bg-card/30",
            "transition-colors duration-200",
            "hover:border-foreground/30 hover:bg-muted/40",
            "focus-visible:border-foreground/40 focus-visible:bg-muted/40 focus-visible:outline-none",
            dragOver && "border-foreground/40 bg-muted/60",
          )}
        >
          <div className="max-w-xs space-y-3 px-6 text-center">
            <p className="text-sm text-foreground">Add your photographs</p>
            <p className="text-xs leading-relaxed text-muted-foreground">
              Drag in six to nine images, or click to browse. Choose photos
              that reflect how you usually present yourself.
            </p>
          </div>
        </button>
      ) : (
        <div
          onDragOver={(e) => {
            e.preventDefault()
            setDragOver(true)
          }}
          onDragLeave={() => setDragOver(false)}
          onDrop={handleDrop}
          className={cn(
            "grid grid-cols-3 gap-2 transition-colors duration-200",
            dragOver && "rounded-sm bg-muted/40 ring-1 ring-foreground/20",
          )}
        >
          {Array.from({ length: MAX_PHOTOS }).map((_, i) => {
            const photo = photos[i]
            if (photo) return <Tile key={photo.id} photo={photo} onRemove={removePhoto} />
            if (i === photos.length && !full)
              return <AddTile key="add" onClick={openPicker} />
            return <PlaceholderTile key={i} />
          })}
        </div>
      )}

      <input
        ref={inputRef}
        type="file"
        accept={ACCEPTED_TYPES.join(",")}
        multiple
        hidden
        onChange={(e) => {
          if (e.target.files) addFiles(e.target.files)
          e.target.value = ""
        }}
      />

      {!empty && (
        <div className="flex items-center justify-between gap-4">
          <p className="text-xs tracking-wide text-muted-foreground">
            {photos.length} of {MAX_PHOTOS}
            <span className="mx-2 text-border">·</span>
            minimum {MIN_PHOTOS}
          </p>
          <Button disabled={!ready}>Begin analysis</Button>
        </div>
      )}
    </section>
  )
}

function Tile({
  photo,
  onRemove,
}: {
  photo: Photo
  onRemove: (id: string) => void
}) {
  return (
    <div className="group relative aspect-square overflow-hidden bg-muted">
      <img
        src={photo.url}
        alt=""
        className="h-full w-full object-cover"
        draggable={false}
      />
      <button
        type="button"
        onClick={() => onRemove(photo.id)}
        aria-label="Remove photograph"
        className={cn(
          "absolute right-1.5 top-1.5 grid size-6 place-items-center",
          "bg-background/90 text-foreground shadow-sm",
          "opacity-0 transition-opacity group-hover:opacity-100 focus-visible:opacity-100",
        )}
      >
        <X className="size-3" />
      </button>
    </div>
  )
}

function AddTile({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Add another photograph"
      className={cn(
        "grid aspect-square place-items-center",
        "border border-dashed border-border bg-card/30 text-muted-foreground",
        "transition-colors hover:border-foreground/30 hover:bg-muted/40 hover:text-foreground",
        "focus-visible:border-foreground/40 focus-visible:outline-none",
      )}
    >
      <Plus className="size-4" />
    </button>
  )
}

function PlaceholderTile() {
  return (
    <div
      aria-hidden
      className="aspect-square border border-dashed border-border/60"
    />
  )
}
