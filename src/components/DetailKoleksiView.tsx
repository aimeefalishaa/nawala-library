import { ArrowLeft, Check, Download, ExternalLink } from 'lucide-react';
import { useEffect, useState } from 'react';
import { KoleksiItem } from '../types/koleksi';
import { formatKoleksiDocument, sanitizeExternalUrl } from '../utils/katalog';
import { SampulKoleksi } from './SampulKoleksi';

interface DetailKoleksiViewProps {
  item: KoleksiItem;
  onBack: () => void;
}

export function DetailKoleksiView({ item, onBack }: DetailKoleksiViewProps) {
  const [sudahUnduh, setSudahUnduh] = useState(false);

  useEffect(() => {
    setSudahUnduh(false);
  }, [item.id]);

  const safeUrl = sanitizeExternalUrl(item.tautanBerkas);

  const handleUnduhRingkasan = () => {
    const konten = formatKoleksiDocument(item);
    const blob = new Blob([konten], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `nawala-${item.id}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setSudahUnduh(true);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
      {/* Breadcrumb Kembali */}
      <button
        type="button"
        onClick={onBack}
        className="inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-[#14532D] transition-colors hover:text-[#166534] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14532D]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Kembali ke Katalog</span>
      </button>

      <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
        {/* Kolom Utama: Judul, Penulis, Abstrak, Tombol Baca/Unduh */}
        <article className="lg:col-span-8">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#525C56]">
            <span className="font-semibold tracking-wider text-[#14532D] uppercase">
              {item.kategori}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">Terbit {item.tahun}</span>
          </div>

          <h1 className="mt-3 font-serif text-3xl leading-tight font-semibold text-[#1A1F1C] sm:text-4xl">
            {item.judul}
          </h1>

          <p className="mt-3 text-base font-medium text-[#333B36] sm:text-lg">
            Oleh {item.penulis}
          </p>

          {/* Action Buttons: Baca / Unduh */}
          <div className="mt-7 flex flex-wrap items-center gap-3 border-y border-[#E4DFD5] py-5">
            {safeUrl && (
              <a
                href={safeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#14532D] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#166534] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                <span>Baca / Unduh Berkas</span>
              </a>
            )}

            <button
              type="button"
              onClick={handleUnduhRingkasan}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#14532D] bg-white px-5 py-2.5 text-sm font-semibold text-[#14532D] whitespace-nowrap transition-colors hover:bg-[#E9F2EC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
            >
              {sudahUnduh ? (
                <>
                  <Check className="h-4 w-4" aria-hidden="true" />
                  <span>Ringkasan Terunduh (.TXT)</span>
                </>
              ) : (
                <>
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Unduh Ringkasan (.TXT)</span>
                </>
              )}
            </button>
          </div>

          {/* Abstrak */}
          <section aria-labelledby="judul-abstrak" className="mt-8">
            <h2
              id="judul-abstrak"
              className="font-serif text-xl font-semibold text-[#1A1F1C]"
            >
              Abstrak
            </h2>
            <div className="mt-3 max-w-prose space-y-4 text-base leading-relaxed text-[#2F3732]">
              {item.abstrak.split('\n\n').map((paragraf, idx) => (
                <p
                  key={idx}
                  className={
                    idx === 0
                      ? 'first-letter:float-left first-letter:mr-2.5 first-letter:font-serif first-letter:text-4xl first-letter:leading-none first-letter:font-semibold first-letter:text-[#14532D]'
                      : undefined
                  }
                >
                  {paragraf}
                </p>
              ))}
            </div>
          </section>
        </article>

        {/* Sidebar: Sampul Otomatis Blok Warna & Tabel Metadata */}
        <aside className="space-y-6 lg:col-span-4">
          <SampulKoleksi
            judul={item.judul}
            penulis={item.penulis}
            tahun={item.tahun}
            kategori={item.kategori}
            variant="detail"
          />

          <div className="rounded-xl border border-[#E4DFD5] bg-white p-6">
            <h2 className="font-serif text-lg font-semibold text-[#1A1F1C]">
              Informasi Koleksi
            </h2>
            <dl className="mt-4 divide-y divide-[#EFECE4] text-sm">
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-[#525C56]">Kategori</dt>
                <dd className="text-right font-medium text-[#14532D]">
                  {item.kategori}
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-[#525C56]">Penulis</dt>
                <dd className="text-right font-medium text-[#1A1F1C]">
                  {item.penulis}
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-[#525C56]">Tahun Terbit</dt>
                <dd className="text-right font-mono font-medium text-[#1A1F1C] tabular-nums">
                  {item.tahun}
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-[#525C56]">Tautan Berkas</dt>
                <dd className="max-w-[190px] truncate text-right font-medium text-[#14532D]">
                  {safeUrl ? (
                    <a
                      href={safeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline underline-offset-4 hover:text-[#166534]"
                    >
                      Buka Dokumen
                    </a>
                  ) : (
                    <span className="text-[#525C56]">Tidak tersedia</span>
                  )}
                </dd>
              </div>
            </dl>
          </div>
        </aside>
      </div>
    </div>
  );
}
