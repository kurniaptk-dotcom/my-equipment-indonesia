import Link from 'next/link';

export function HomeKeyFacts() {
  return (
    <section className="wrap home-keyfacts-section home-trust-points" aria-label="Keunggulan paket usaha laundry My Equipment" data-reveal>
      <ul>
        <li><b>0% royalti</b><span>Usaha dan brand milik Anda</span></li>
        <li><b>Siap operasional</b><span>Instalasi dan pelatihan tersedia</span></li>
        <li><b>Dukungan lokal</b><span>Teknisi dan suku cadang di Kalimantan</span></li>
      </ul>
      <Link href="/estimasi-modal">Hitung kebutuhan modal <span aria-hidden="true">→</span></Link>
    </section>
  );
}
