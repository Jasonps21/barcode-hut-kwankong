"use client";

import { useEffect, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { Loader2 } from "lucide-react";

/** Jaring pengaman: jangan biarkan penanda berputar selamanya bila perpindahannya batal. */
const BATAS_MS = 20_000;

/** Tautan yang benar-benar memindahkan halaman di tab ini (bukan unduhan, tab baru, atau jangkar). */
function pindahHalaman(e: MouseEvent): boolean {
  if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return false;
  const a = (e.target as Element | null)?.closest?.("a");
  if (!a || !a.href || a.hasAttribute("download") || (a.target && a.target !== "_self")) return false;
  const tujuan = new URL(a.href, location.href);
  if (tujuan.origin !== location.origin || tujuan.pathname.startsWith("/api/")) return false;
  return tujuan.pathname + tujuan.search !== location.pathname + location.search;
}

/**
 * Penanda "sedang memuat" untuk setiap perpindahan halaman, ganti halaman
 * tabel, dan formulir penyaring.
 *
 * Melengkapi `loading.tsx`: kerangka itu tidak muncul bila yang berubah hanya
 * parameter pencarian atau halaman di dalam menu yang sama.
 */
export function NavProgress() {
  const kunci = `${usePathname()}?${useSearchParams()}`;
  // Penanda berlaku selama alamat belum berubah sejak diklik, jadi begitu
  // halaman baru tampil ia hilang sendiri tanpa perlu dimatikan.
  const [dariKunci, setDariKunci] = useState<string | null>(null);
  const memuat = dariKunci === kunci;

  useEffect(() => {
    const mulai = () => setDariKunci(kunci);
    const berhenti = () => setDariKunci(null);
    const onClick = (e: MouseEvent) => { if (pindahHalaman(e)) mulai(); };
    // Formulir server action sudah di-preventDefault oleh React; sisanya
    // formulir penyaring yang memuat ulang halaman.
    const onSubmit = (e: SubmitEvent) => { if (!e.defaultPrevented) mulai(); };

    window.addEventListener("click", onClick, true);
    window.addEventListener("submit", onSubmit);
    // Tombol Kembali bisa memulihkan halaman lama lengkap dengan penandanya.
    window.addEventListener("pageshow", berhenti);
    return () => {
      window.removeEventListener("click", onClick, true);
      window.removeEventListener("submit", onSubmit);
      window.removeEventListener("pageshow", berhenti);
    };
  }, [kunci]);

  useEffect(() => {
    if (!memuat) return;
    const t = setTimeout(() => setDariKunci(null), BATAS_MS);
    return () => clearTimeout(t);
  }, [memuat]);

  return (
    <div role="status" aria-live="polite" className="pointer-events-none fixed inset-x-0 top-0 z-[60]">
      {memuat && (
        <div className="muncul-memuat">
          <div className="h-[3px] overflow-hidden bg-[#0b7d57]/15">
            <div className="garis-memuat h-full bg-[#0b7d57]" />
          </div>
          <div className="mx-auto mt-3 flex w-fit items-center gap-2 rounded-full border bg-background px-4 py-2 text-sm font-medium shadow-lg shadow-[#0b7d57]/10">
            <Loader2 className="h-4 w-4 animate-spin text-[#0b7d57]" />
            Memuat…
          </div>
        </div>
      )}
    </div>
  );
}
