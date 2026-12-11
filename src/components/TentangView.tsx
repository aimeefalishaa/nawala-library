import { BookMarked } from 'lucide-react';
import { useState } from 'react';

const DAFTAR_MISI = [
  'Menghimpun dan melestarikan buku rujukan, skripsi, jurnal ilmiah, serta laporan penelitian berbahasa Indonesia secara terstruktur.',
  'Menyediakan akses katalog digital yang cepat, ringan, dan bebas hambatan bagi pelajar, peneliti, maupun masyarakat umum.',
  'Mendorong budaya sitasi yang tertib dan keterbukaan pengetahuan lintas disiplin ilmu di seluruh wilayah Nusantara.',
  'Menjalin kemitraan dokumentasi dengan perguruan tinggi, komunitas literasi daerah, dan lembaga riset independen.',
];

const JADWAL_LAYANAN = [
  {
    hari: 'Senin – Jumat',
    jam: '08.30 – 17.30 WIB',
    keterangan: 'Layanan ruang baca fisik & konsultasi pustakawan',
  },
  {
    hari: 'Sabtu',
    jam: '09.00 – 15.00 WIB',
    keterangan: 'Layanan ruang baca & diskusi literasi akhir pekan',
  },
  {
    hari: 'Minggu & Hari Libur',
    jam: 'Tutup (Fisik)',
    keterangan: 'Gedung layanan luring tutup',
  },
  {
    hari: 'Portal Katalog Digital',
    jam: '24 Jam / Setiap Hari',
    keterangan: 'Pencarian katalog, pratinjau baca, dan pengunduhan ringkasan',
  },
];

export function TentangView() {
  const [imgGagal, setImgGagal] = useState(false);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      {/* Profil Perpustakaan */}
      <section className="grid grid-cols-1 gap-10 border-b border-[#E4DFD5] pb-12 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <p className="text-xs font-semibold tracking-widest text-[#14532D] uppercase">
            Profil Perpustakaan
          </p>
          <h1 className="mt-2 font-serif text-3xl leading-tight font-semibold text-[#1A1F1C] sm:text-4xl">
            Merawat pengetahuan Nusantara agar tetap hidup dan mudah diakses.
          </h1>
          <div className="mt-5 max-w-prose space-y-4 text-base leading-relaxed text-[#3F4843]">
            <p>
              <strong>Nawala Library</strong> adalah perpustakaan digital dan
              pusat arsip literasi yang didirikan untuk menjembatani karya
              akademik serta bacaan berkualitas dengan masyarakat luas di
              Indonesia. Nama <em>Nawala</em> berasal dari khazanah bahasa
              Nusantara yang bermakna surat atau risalah pengetahuan.
            </p>
            <p>
              Melalui katalog terkurasi yang mencakup buku monograf, skripsi
              mahasiswa, artikel jurnal, hingga laporan penelitian lapangan, kami
              berkomitmen menjaga agar gagasan ilmiah dan kearifan lokal tidak
              terhenti di rak arsip tertutup.
            </p>
          </div>
        </div>

        <div className="lg:col-span-5">
          <figure className="overflow-hidden rounded-xl border border-[#DFD9CD] bg-[#E8E3D9]">
            {!imgGagal ? (
              <img
                src="/src/assets/images/nawala_archive_collection_1795660260154.jpg"
                alt="Koleksi buku bersampul kain hijau tua dan naskah penelitian di meja batu Nawala Library"
                referrerPolicy="no-referrer"
                onError={() => setImgGagal(true)}
                className="aspect-[4/3] w-full object-cover"
              />
            ) : (
              <div className="flex aspect-[4/3] w-full flex-col items-center justify-center bg-[#14532D] p-8 text-center text-[#FBF9F5]">
                <BookMarked className="mb-3 h-10 w-10 opacity-85" />
                <p className="font-serif text-lg font-medium">
                  Koleksi Terkurasi Nawala
                </p>
              </div>
            )}
          </figure>
        </div>
      </section>

      {/* Visi & Misi */}
      <section className="grid grid-cols-1 gap-10 border-b border-[#E4DFD5] py-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="text-xs font-semibold tracking-widest text-[#14532D] uppercase">
            Arah Kelembagaan
          </p>
          <h2 className="mt-2 font-serif text-2xl font-semibold text-[#1A1F1C] sm:text-3xl">
            Visi & Misi
          </h2>
          <div className="mt-5 rounded-xl border border-[#E4DFD5] bg-white p-6">
            <p className="text-xs font-semibold tracking-wider text-[#14532D] uppercase">
              Visi
            </p>
            <p className="mt-2.5 font-serif text-xl leading-relaxed text-[#1A1F1C]">
              “Menjadi pusat rujukan perpustakaan digital berbahasa Indonesia
              yang tepercaya, inklusif, dan berkelanjutan bagi generasi pembelajar
              di seluruh Nusantara.”
            </p>
          </div>
        </div>

        <div className="lg:col-span-7">
          <p className="text-xs font-semibold tracking-wider text-[#525C56] uppercase">
            Misi Utama
          </p>
          <ol className="mt-4 divide-y divide-[#E4DFD5] border-y border-[#E4DFD5]">
            {DAFTAR_MISI.map((misi, idx) => (
              <li key={idx} className="flex items-start gap-4 py-4">
                <span className="mt-0.5 font-mono text-sm font-semibold text-[#14532D] tabular-nums">
                  0{idx + 1}.
                </span>
                <p className="text-base leading-relaxed text-[#2F3732]">
                  {misi}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Jam Layanan */}
      <section className="pt-12">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-widest text-[#14532D] uppercase">
            Waktu Operasional
          </p>
          <h2 className="mt-2 font-serif text-2xl font-semibold text-[#1A1F1C] sm:text-3xl">
            Jam Layanan
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#525C56]">
            Katalog digital dapat diakses kapan saja secara daring, sedangkan
            ruang baca luring dan layanan pustakawan beroperasi sesuai jadwal
            berikut.
          </p>
        </div>

        <div className="mt-6 overflow-hidden rounded-xl border border-[#E4DFD5] bg-white">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#E4DFD5] bg-[#F5F1E8]/70 text-xs font-semibold tracking-wider text-[#525C56] uppercase">
                <th className="px-5 py-3.5">Hari / Layanan</th>
                <th className="px-5 py-3.5">Jam Operasional</th>
                <th className="hidden px-5 py-3.5 sm:table-cell">Keterangan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFECE4]">
              {JADWAL_LAYANAN.map((baris) => (
                <tr key={baris.hari}>
                  <td className="px-5 py-4 font-medium text-[#1A1F1C]">
                    {baris.hari}
                    <p className="mt-0.5 text-xs font-normal text-[#525C56] sm:hidden">
                      {baris.keterangan}
                    </p>
                  </td>
                  <td className="px-5 py-4 font-mono font-medium text-[#14532D] tabular-nums">
                    {baris.jam}
                  </td>
                  <td className="hidden px-5 py-4 text-[#525C56] sm:table-cell">
                    {baris.keterangan}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
