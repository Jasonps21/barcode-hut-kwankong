import { Loader2 } from "lucide-react";

/** Kerangka halaman yang tampil seketika saat menu diklik, selagi datanya diambil. */
export default function Loading() {
  return (
    <div className="space-y-6">
      <p role="status" className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
        <Loader2 className="h-4 w-4 animate-spin text-[#0b7d57]" />
        Sedang memuat data…
      </p>

      <div aria-hidden className="space-y-6">
        <div className="space-y-2">
          <div className="kerangka h-7 w-48 max-w-full rounded-md" />
          <div className="kerangka h-4 w-80 max-w-full rounded-md" />
        </div>

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {Array.from({ length: 4 }, (_, i) => (
            <div key={i} className="space-y-3 rounded-xl border bg-background p-4 shadow-sm">
              <div className="kerangka h-3 w-20 max-w-full rounded" />
              <div className="kerangka h-6 w-28 max-w-full rounded-md" />
            </div>
          ))}
        </div>

        <div className="divide-y rounded-xl border bg-background shadow-sm">
          {Array.from({ length: 7 }, (_, i) => (
            <div key={i} className="flex items-center gap-4 px-4 py-3.5">
              <div className="kerangka h-4 flex-1 rounded" />
              <div className="kerangka hidden h-4 w-32 rounded sm:block" />
              <div className="kerangka h-4 w-20 rounded" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
