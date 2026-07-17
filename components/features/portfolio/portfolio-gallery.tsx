import Image from "next/image";

export function PortfolioGallery({ images, title }: { images: string[]; title: string }) {
  if (!images.length) return null;
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {images.map((src, i) => (
        <div key={src} className="relative aspect-[4/3] overflow-hidden rounded-xl border border-border bg-muted">
          <Image src={src} alt={`${title} — screenshot ${i + 1}`} fill className="object-cover" sizes="(min-width: 640px) 50vw, 100vw" />
        </div>
      ))}
    </div>
  );
}
