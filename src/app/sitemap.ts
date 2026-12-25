import type { MetadataRoute } from 'next';
import { getArticles, getCategories, getPortfolio, getProducts } from '@/lib/content';
import { getSiteUrl } from '@/lib/site-url';
import { KALBAR_CITIES } from '@/data/cities';
import { EXPANSION_CITIES } from '@/data/expansion-cities';

const pages = [
  '',
  '/paket-usaha',
  '/paket-usaha/proposal',
  '/produk',
  '/layanan',
  '/tentang-kami',
  '/konsultasi',
  '/estimasi-modal',
  '/promo',
  '/artikel',
  '/inspirasi',
  '/faq',
  '/garansi-servis',
  '/kontak',
];

export const dynamic = 'force-static';
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const site = getSiteUrl();
  const toCanonicalUrl = (path: string) =>
    path === '' ? `${site}/` : `${site}${path.endsWith('/') ? path : `${path}/`}`;
  const buildDate = new Date();
  const [products, categories, portfolio, articles] = await Promise.all([
    getProducts(),
    getCategories(),
    getPortfolio(),
    getArticles(),
  ]);
  const publicPages = pages
    .filter((path) => path !== '/artikel' || articles.length > 0)
    .filter((path) => path !== '/inspirasi' || portfolio.length > 0);

  return [
    ...publicPages.map((path) => ({
      url: toCanonicalUrl(path),
      lastModified: buildDate,
      changeFrequency:
        path === '' || path === '/paket-usaha'
          ? ('daily' as const)
          : ('weekly' as const),
      priority:
        path === ''
          ? 1
          : path === '/paket-usaha'
          ? 0.95
          : path === '/paket-usaha/proposal'
          ? 0.9
          : 0.75,
    })),
    ...categories.map((category) => ({
      url: toCanonicalUrl(`/produk/kategori/${category.slug}`),
      lastModified: buildDate,
      changeFrequency: 'weekly' as const,
      priority: 0.85,
    })),
    ...EXPANSION_CITIES.map((city) => ({
      url: toCanonicalUrl(`/wilayah/${city.slug}`),
      lastModified: buildDate,
      changeFrequency: 'weekly' as const,
      priority: 0.85,
    })),
    ...KALBAR_CITIES.map((city) => ({
      url: toCanonicalUrl(`/wilayah/${city.slug}`),
      lastModified: buildDate,
      changeFrequency: 'weekly' as const,
      priority: 0.85,
    })),
    ...products.map((product) => ({
      url: toCanonicalUrl(`/produk/${product.slug}`),
      lastModified: buildDate,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
    ...articles.map((article) => {
      const isPillar = [
        'peluang-usaha-laundry-mess-sawit-dan-tambang-kalbar',
        'distributor-mesin-laundry-balikpapan-samarinda-kaltim-kalsel',
        'peluang-usaha-laundry-mess-pekerja-ikn-nusantara-kaltim',
        'rekomendasi-supplier-dan-toko-mesin-laundry-banjarmasin-kalsel',
        'rekomendasi-toko-dan-supplier-mesin-laundry-balikpapan-kaltim',
        'peluang-usaha-cuci-karpet-masjid-kantor-pontianak-kalbar',
        'rincian-modal-usaha-laundry-kiloan-pontianak-kalbar-2026',
        'dryer-gas-vs-dryer-listrik-usaha-laundry-hemat-biaya-kalbar',
        'peluang-bisnis-laundry-koin-self-service-qris-pontianak-kalbar',
        'perbandingan-franchise-laundry-kiloan-vs-paket-usaha-mandiri-kalbar',
        'solusi-filter-air-gambut-dan-sumur-bor-laundry-kiloan-kalbar',
        'komparasi-mesin-cuci-laundry-lg-vs-samsung-vs-maytag',
        'perbandingan-dryer-laundry-speed-queen-vs-maytag-vs-diamante',
        'peluang-usaha-laundry-kalteng-palangkaraya-sampit-pangkalanbun',
        'distributor-mesin-laundry-kaltara-tarakan-tanjungselor-nunukan',
        'pengadaan-mesin-laundry-hotel-dan-resort-kalbar',
        'paket-usaha-laundry-asrama-dan-pesantren-kalbar',
        'penyebab-dryer-gas-tidak-mau-panas-dan-solusi-pemantik-laundry',
        'resep-dosis-chemical-laundry-kiloan-dan-cara-hilangkan-noda-membandel',
        'panduan-buka-laundromat-koin-qris-autopilot-kalbar',
        'panduan-memilih-paket-laundry-modal-15-juta-25-juta-50-juta',
        'distributor-mesin-laundry-se-kalimantan-panduan-ekosistem-dan-paket-usaha',
        'harga-setrika-uap-boiler-15-liter-vs-25-liter-vs-setrika-listrik-laundry',
        'perbandingan-mesin-laundry-speed-queen-vs-maytag-kalimantan',
        'rincian-ongkir-pengiriman-kargo-peti-kayu-mesin-laundry-kalimantan',
        'perbandingan-mesin-cuci-front-load-lg-vs-electrolux-vs-samsung-laundry-2026',
        'peluang-modal-usaha-laundry-bontang-kawasan-industri-kaltim',
        'cara-instalasi-pipa-gas-listrik-dan-plumbing-ruko-laundry-pemula',
        'peluang-modal-usaha-laundry-samarinda-dan-banjarbaru-kalimantan',
        'daftar-sparepart-fast-moving-dryer-gas-dan-boiler-laundry-wajib-stok',
        'cara-menghitung-hpp-dan-tarif-laundry-kiloan-express-kalimantan-2026',
        'peluang-modal-usaha-laundry-ketapang-sintang-dan-singkawang-kalbar',
        'panduan-memilih-dryer-konversi-gas-diamante-vs-beko-vs-maytag-laundry',
        'panduan-layout-ruko-laundry-kiloan-3x6-4x8-dan-4x12-meter',
        'perbandingan-mesin-cuci-top-load-vs-front-load-usaha-laundry',
        'cara-menghilangkan-noda-getah-sawit-oli-dan-lumpur-seragam-tambang',
        'panduan-bisnis-laundry-express-3-jam-dan-6-jam-margin-tinggi',
        'cara-merawat-setrika-uap-boiler-gas-agar-awet-dan-anti-bocor',
        'panduan-memilih-meja-setrika-vakum-vs-meja-setrika-biasa-laundry',
        'sop-pencucian-bedcover-selimut-dan-sprei-hotel-anti-kempis',
        'strategi-marketing-lokal-google-maps-dan-whatsapp-outlet-laundry',
        'checklist-persiapan-grand-opening-outlet-laundry-dari-nol-hingga-buka',
        'peluang-usaha-laundry-di-sanggau-sekadau-dan-melawi-kalbar',
        'peluang-usaha-laundry-di-mempawah-sambas-dan-bengkayang-kalbar',
        'peluang-usaha-laundry-di-palangka-raya-dan-pangkalan-bun-kalteng',
        'panduan-keamanan-tabung-gas-lpg-dan-ventilasi-ruang-laundry',
        'cara-rekrut-training-dan-sistem-gaji-karyawan-laundry-anti-boncos',
        'panduan-pemilihan-parfum-laundry-tahan-lama-dan-teknik-packing-rapi',
        'cara-upgrade-outlet-laundry-rumahan-menjadi-laundry-komersial-dual-line',
      ].includes(article.slug);

      return {
        url: toCanonicalUrl(`/artikel/${article.slug}`),
        lastModified: new Date(article.updatedAt),
        changeFrequency: isPillar ? ('weekly' as const) : ('monthly' as const),
        priority: isPillar ? 0.8 : 0.65,
      };
    }),
  ];
}
