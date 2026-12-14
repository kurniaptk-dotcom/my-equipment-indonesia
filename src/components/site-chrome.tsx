import Image from 'next/image';
import Link from 'next/link';
import { categories, storeUrl, waLink } from '@/data/catalog';
import { KALBAR_CITIES } from '@/data/cities';
import { EXPANSION_CITIES } from '@/data/expansion-cities';
import type { ContactSettings } from '@/lib/content';
import { SiteNavigation } from '@/components/site-navigation';

function Logo() {
  return (
    <Link className="logo site-brand-link" href="/" aria-label="My Equipment Indonesia">
      <Image
        src="/images/brand-logo.webp"
        alt="My Equipment Indonesia - Peralatan & Perlengkapan Laundry"
        width={130}
        height={48}
        priority
        className="site-logo-img"
      />
    </Link>
  );
}

export function SiteHeader({ contact }: { contact: ContactSettings }) {
  return <header className="header"><div className="nav wrap"><Logo />
    <SiteNavigation whatsapp={contact.whatsapp} />
    <div className="nav-actions"><Link className="button button-small nav-header-btn" href="/kontak">Hubungi Kami <span aria-hidden="true">→</span></Link></div>
  </div></header>;
}

export function SiteFooter({ contact }: { contact: ContactSettings }) {
  return <footer id="footer">
    <div className="wrap footer-grid">
      <div><Logo /><p>Solusi perlengkapan dan paket usaha laundry untuk memulai dan mengembangkan bisnis Anda.</p><Link className="footer-store" href={storeUrl} target="_blank" rel="noreferrer">Katalog dan transaksi di toko resmi ↗</Link></div>
      <div><b>Jelajahi</b><Link href="/paket-usaha">Paket Usaha</Link><Link href="/produk">Katalog Produk</Link><Link href="/inspirasi">Inspirasi Laundry</Link><Link href="/artikel">Artikel & Kegiatan</Link><Link href="/promo">Promo</Link></div>
      <div><b>Layanan</b><Link href="/konsultasi">Konsultasi</Link><Link href="/estimasi-modal">Estimasi Perlengkapan</Link><Link href="/faq">FAQ</Link><Link href="/garansi-servis">Garansi & Servis</Link></div>
      <div>
        <b>Kontak &amp; Showroom</b>
        <address style={{ fontStyle: 'normal', fontSize: '12px', lineHeight: 1.6, color: '#334155' }}>
          <strong>My Equipment Indonesia</strong><br />
          Jl. Adi Sucipto Perum. Teluk Mulus B No.33, Sungai Raya, Kubu Raya, Kalbar 78391<br />
          Cabang: Terminal Induk II / Lama Kios No. 3, Singkawang
        </address>
        <a href={`tel:${contact.phone.replace(/[^+\d]/g, "")}`} style={{ fontWeight: 600 }}>{contact.phone}</a>
        <a href={`mailto:${contact.email}`}>myequipmentindonesia [at] gmail.com</a>
        <a href="https://maps.google.com/?q=My+Equipment+Indonesia+Kubu+Raya" target="_blank" rel="noopener noreferrer">
          Lokasi Google Maps Showroom ↗
        </a>
        <a href="https://www.linkedin.com/company/my-equipment-indonesia" target="_blank" rel="noopener noreferrer">
          Profil Resmi LinkedIn ↗
        </a>
        <Link href={waLink(undefined, contact.whatsapp, 'FOOTER-DIRECT-CONSULT')} target="_blank" rel="noreferrer">
          WhatsApp Konsultasi ↗
        </Link>
      </div>
    </div>
    <div className="wrap footer-regions">
      <span className="footer-regions-title">Kategori Mesin &amp; Perlengkapan Laundry:</span>
      <div className="footer-regions-links">
        {categories.map((cat, idx) => (
          <span key={cat.slug}>
            <Link href={`/produk/kategori/${cat.slug}`} title={`Jual ${cat.title} Laundry Pontianak & Kalimantan`}>
              {cat.title}
            </Link>
            {idx < categories.length - 1 && <span aria-hidden="true"> • </span>}
          </span>
        ))}
      </div>
      <span className="footer-regions-title" style={{ marginTop: '0.85rem', display: 'block' }}>Layanan Mesin &amp; Paket Usaha Laundry 14 Kabupaten/Kota Kalbar:</span>
      <div className="footer-regions-links">
        {KALBAR_CITIES.map((city, idx) => (
          <span key={city.slug}>
            <Link href={`/wilayah/${city.slug}`} title={`Paket Usaha Laundry di ${city.name}`}>
              {city.name}
            </Link>
            {idx < KALBAR_CITIES.length - 1 && <span aria-hidden="true"> • </span>}
          </span>
        ))}
      </div>
      <span className="footer-regions-title" style={{ marginTop: '0.85rem', display: 'block' }}>Pengiriman &amp; Paket Usaha Laundry Ekspansi se-Kalimantan (Kaltim, Kalsel, Kalteng, Kaltara &amp; IKN):</span>
      <div className="footer-regions-links">
        {EXPANSION_CITIES.map((city, idx) => (
          <span key={city.slug}>
            <Link href={`/wilayah/${city.slug}`} title={`Paket Usaha & Mesin Laundry di ${city.name}`}>
              {city.name}
            </Link>
            {idx < EXPANSION_CITIES.length - 1 && <span aria-hidden="true"> • </span>}
          </span>
        ))}
      </div>
    </div>
    <div className="wrap copyright">© {new Date().getFullYear()} My Equipment Indonesia</div>
  </footer>;
}
