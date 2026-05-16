import { UploadZone } from "@/features/upload/upload-zone"

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 py-20">
      <div className="w-full max-w-xl space-y-16">
        <header className="space-y-5 text-center">
          <p className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
            First Impression Analyzer
          </p>
          <h1 className="font-heading text-5xl leading-[1.05] font-normal tracking-tight text-foreground md:text-6xl">
            Refine how you show up.
          </h1>
          <p className="mx-auto max-w-md text-base leading-relaxed text-muted-foreground">
            Upload six to nine photographs that represent you. Receive a calm,
            structured read on your style, grooming, and overall presence.
          </p>
        </header>

        <UploadZone />

        <footer className="text-center text-[11px] tracking-wide text-muted-foreground/70">
          Your photographs stay on your device until you continue.
        </footer>
      </div>
    </main>
  )
}
