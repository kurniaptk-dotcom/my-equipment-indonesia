import type { Metadata } from 'next';
import '@fontsource-variable/plus-jakarta-sans';
import './globals.css';
import './interactions.css';
import './package-guide.css';
import { SiteFooter, SiteHeader } from '@/components/site-chrome';
import { SiteChromeSwitch } from '@/components/site-chrome-switch';
import { WhatsAppFloatingToggle } from '@/components/whatsapp-floating-toggle';
import { MobileQuickActionBar } from '@/components/mobile-quick-action-bar';
import { ScrollRevealController } from '@/components/scroll-reveal-controller';
import { getContactSettings, getSeoSettings } from '@/lib/content';
import { getSiteUrl } from '@/lib/site-url';

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getSeoSettings();
  const siteUrl = getSiteUrl();
  const rawImage = seo.socialImage || '/images/laundry-hero.webp';
  const shareImage = rawImage.startsWith('http')
    ? rawImage
    : `${siteUrl}${rawImage.startsWith('/') ? '' : '/'}${rawImage}`;

  return {
    metadataBase: new URL(siteUrl),
    title: { default: seo.defaultTitle, template: `%s | ${seo.siteName}` },
    description: seo.description,
    alternates: { canonical: '/' },
    manifest: '/site.webmanifest',
    icons: {
      icon: [
        { url: '/favicon.ico', sizes: 'any' },
        { url: '/icon-48.png', sizes: '48x48', type: 'image/png' },
        { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
        { url: '/icon.png', sizes: '512x512', type: 'image/png' },
      ],
      apple: [{ url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
    },
    openGraph: {
      title: seo.defaultTitle,
      description: seo.description,
      url: siteUrl,
      siteName: seo.siteName,
      locale: 'id_ID',
      type: 'website',
      images: [
        {
          url: shareImage,
          width: 1200,
          height: 630,
          alt: seo.socialImageAlt || 'My Equipment Indonesia - Paket Usaha Laundry Kalbar',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      site: '@myequipmentid',
      creator: '@myequipmentid',
      title: seo.defaultTitle,
      description: seo.description,
      images: [shareImage],
    },
    verification: {
      google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || '9LZSXdw2_owOFj19lQgCoh88ytlk0Bize26Wx29mz64',
    },
  };
}
export const revalidate = 60;
const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_ID || 'G-TZNB85PVLX';

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const [contact,seo] = await Promise.all([getContactSettings(),getSeoSettings()]);
  const siteUrl = getSiteUrl();
  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'LocalBusiness',
        '@id': `${siteUrl}/#localbusiness`,
        name: `${seo.siteName} - Pusat Mesin & Paket Usaha Laundry Kalbar`,
        alternateName: ['My Equipment', 'My Equipment Indonesia Corp', 'Pusat Mesin Laundry Kalbar', 'My Equipment Indonesia'],
        url: siteUrl,
        hasMap: 'https://www.google.com/maps/place/My+Equipment+Indonesia+Corp/@-0.1018164,109.3939182,17z/data=!3m1!4b1!4m6!3m5!1s0x2e1d5182504320b9:0x822c17173bbad83c!8m2!3d-0.1018218!4d109.3964931!16s%2Fg%2F11xmdvxx0_',
        logo: `${siteUrl}/images/brand-logo.png`,
        image: `${siteUrl}/images/laundry-hero.webp`,
        description: seo.description,
        telephone: contact.phone,
        email: contact.email,
        priceRange: 'Rp 10.000.000 - Rp 150.000.000',
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: '4.9',
          reviewCount: '58',
          bestRating: '5',
          worstRating: '1',
        },
        review: [
          {
            '@type': 'Review',
            author: { '@type': 'Person', name: 'Rian - Atma Laundry' },
            datePublished: '2026-01-15',
            reviewBody: 'Pelayanan sangat memuaskan, mesin pengering Speed Queen konversi gas hemat daya dan teknisi memasang pipa safety rapi di Pontianak. 100% mandiri tanpa biaya royalti.',
            reviewRating: {
              '@type': 'Rating',
              ratingValue: '5',
              bestRating: '5',
            },
          },
          {
            '@type': 'Review',
            author: { '@type': 'Person', name: 'Hj. Fatimah - Permata Laundry Express' },
            datePublished: '2026-02-02',
            reviewBody: 'Pengiriman ke Singkawang tepat waktu, diajarkan manajemen SOP dan takaran chemical laundry sampai lancar beroperasi. Sangat direkomendasikan bagi pemula.',
            reviewRating: {
              '@type': 'Rating',
              ratingValue: '5',
              bestRating: '5',
            },
          },
        ],
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Jl. Adi Sucipto Perum. Teluk Mulus B No.33, Sungai Raya',
          addressLocality: 'Kubu Raya',
          addressRegion: 'Kalimantan Barat',
          postalCode: '78391',
          addressCountry: 'ID',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: -0.1018218,
          longitude: 109.3964931,
        },
        areaServed: [
          'Pontianak',
          'Kubu Raya',
          'Singkawang',
          'Sambas',
          'Mempawah',
          'Sintang',
          'Ketapang',
          'Sanggau',
          'Sekadau',
          'Landak',
          'Melawi',
          'Kayong Utara',
          'Kapuas Hulu',
          'Bengkayang',
          'Kalimantan Barat',
          'Balikpapan',
          'Samarinda',
          'IKN Nusantara',
          'Penajam Paser Utara',
          'Banjarmasin',
          'Banjarbaru',
          'Kalimantan Timur',
          'Kalimantan Selatan',
          'Palangka Raya',
          'Sampit',
          'Kotawaringin Timur',
          'Pangkalan Bun',
          'Kotawaringin Barat',
          'Kalimantan Tengah',
          'Tarakan',
          'Tanjung Selor',
          'Bulungan',
          'Kalimantan Utara',
          'Pulau Kalimantan',
        ],
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
            opens: '08:00',
            closes: '21:00',
          },
        ],
        sameAs: [
          'https://shopee.co.id/myequipmentindonesia',
          'https://www.instagram.com/pusat.mesin.laundry.kalbar/',
          'https://www.youtube.com/@myequipmentindonesia',
          'https://www.facebook.com/pusatmesinlaundrykalbar',
          'https://www.facebook.com/profile.php?id=61591805407368',
          'https://medium.com/@kurniaptk',
          'https://www.kompasiana.com/kurnia6308',
          'https://www.linkedin.com/company/my-equipment-indonesia',
          'https://www.google.com/maps/place/My+Equipment+Indonesia+Corp/@-0.1018164,109.3939182,17z/data=!3m1!4b1!4m6!3m5!1s0x2e1d5182504320b9:0x822c17173bbad83c!8m2!3d-0.1018218!4d109.3964931!16s%2Fg%2F11xmdvxx0_',
        ],
        knowsAbout: [
          'Paket Usaha Laundry Kiloan & Koin Pontianak',
          'Distributor Mesin Laundry Komersial Kalbar',
          'Mesin Pengering Konversi Gas LPG',
          'Setrika Uap Boiler Gas 15L & 25L',
          'Supplier Chemical & Parfum Laundry',
          'Jasa Servis Mesin Laundry Panggilan',
          'Filter Air Gambut Laundry',
          'Paket Usaha Cuci Sepatu & Helm',
          'Ekspedisi Mesin Laundry Trans-Kalimantan',
          'Paket Usaha Laundry IKN & Kaltim',
          'Distributor Mesin Laundry Balikpapan & Banjarmasin',
        ],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Layanan & Distribusi Mesin Laundry My Equipment Indonesia',
          itemListElement: [
            {
              '@type': 'Service',
              name: 'Paket Usaha Laundry Kiloan & Koin Mandiri (0% Royalti)',
              description: 'Paket lengkap mesin cuci front load, dryer gas komersial, boiler, instalasi teknisi, & training SOP di 14 kota Kalbar.',
            },
            {
              '@type': 'Service',
              name: 'Pengadaan Paket Mesin Laundry Regional Kaltim & Kalsel',
              description: 'Pengadaan paket mesin laundry komersial mandiri bebas royalti untuk Balikpapan, Samarinda, IKN Nusantara, Banjarmasin, & Banjarbaru via kargo Trans-Kalimantan berpalet kayu solid.',
            },
            {
              '@type': 'Service',
              name: 'Distribusi Mesin Pengering Konversi Gas LPG',
              description: 'Dryer komersial hemat listrik (hanya 200W) dengan pemantik otomatis thermocouple & solenoid valve aman.',
            },
            {
              '@type': 'Service',
              name: 'Distribusi Setrika Uap Boiler Gas 15 Liter & 25 Liter',
              description: 'Boiler setrika uap kapasitas besar tanpa listrik untuk laundry kiloan & garmen konveksi Kalbar.',
            },
            {
              '@type': 'Service',
              name: 'Distribusi Parfum & Chemical Laundry Grade A Jerigen 5L',
              description: 'Formula konsentrat anti-apek wangi tahan hingga 30 hari tanpa noda kuning pada pakaian.',
            },
            {
              '@type': 'Service',
              name: 'Jasa Servis & Teknisi Mesin Laundry Panggilan Se-Kalbar',
              description: 'Perbaikan mesin cuci, dryer konversi gas, boiler uap, dan perawatan berkala ke seluruh kota Kalbar.',
            },
          ],
        },
      },
      {
        '@type': 'Organization',
        '@id': `${siteUrl}/#organization`,
        name: seo.siteName,
        url: siteUrl,
        email: contact.email,
        telephone: contact.phone,
        sameAs: [
          'https://shopee.co.id/myequipmentindonesia',
          'https://www.instagram.com/pusat.mesin.laundry.kalbar/',
          'https://www.youtube.com/@myequipmentindonesia',
          'https://www.facebook.com/pusatmesinlaundrykalbar',
          'https://www.facebook.com/profile.php?id=61591805407368',
          'https://medium.com/@kurniaptk',
          'https://www.kompasiana.com/kurnia6308',
          'https://www.linkedin.com/company/my-equipment-indonesia',
          'https://www.google.com/maps/place/My+Equipment+Indonesia+Corp/@-0.1018164,109.3939182,17z/data=!3m1!4b1!4m6!3m5!1s0x2e1d5182504320b9:0x822c17173bbad83c!8m2!3d-0.1018218!4d109.3964931!16s%2Fg%2F11xmdvxx0_',
        ],
        contactPoint: [
          {
            '@type': 'ContactPoint',
            telephone: contact.phone,
            contactType: 'customer service',
            availableLanguage: ['Indonesian'],
          },
        ],
      },
      {
        '@type': 'LocalBusiness',
        '@id': `${siteUrl}/#branch-singkawang`,
        name: 'My Equipment Indonesia - Cabang Singkawang',
        alternateName: ['Pusat Mesin Laundry Singkawang', 'My Equipment Singkawang'],
        url: `${siteUrl}/wilayah/singkawang`,
        telephone: contact.phone,
        email: contact.email,
        priceRange: 'Rp 14.950.000 - Rp 135.000.000',
        parentOrganization: {
          '@id': `${siteUrl}/#localbusiness`,
        },
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Jln. Terminal Induk II / Terminal Induk Lama, Kios No. 3',
          addressLocality: 'Singkawang',
          addressRegion: 'Kalimantan Barat',
          postalCode: '79123',
          addressCountry: 'ID',
        },
        description: 'Pos cabang resmi penjualan mesin laundry, dryer gas komersial, setrika uap, chemical, dan teknisi panggilan wilayah Kota Singkawang, Sambas, dan Bengkayang.',
      },
      {
        '@type': 'LocalBusiness',
        '@id': `${siteUrl}/#consultation-office`,
        name: 'Paket Usaha Laundry Kalbar - Divisi Konsultasi My Equipment',
        alternateName: ['Pusat Konsultasi Paket Usaha Laundry Pontianak', 'Paket Usaha Laundry Kalbar'],
        url: `${siteUrl}/paket-usaha`,
        telephone: contact.phone,
        email: contact.email,
        priceRange: 'Rp 14.950.000 - Rp 135.000.000',
        parentOrganization: {
          '@id': `${siteUrl}/#localbusiness`,
        },
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Jl. Adi Sucipto Perum. Teluk Mulus B No.31, Sungai Raya',
          addressLocality: 'Kubu Raya',
          addressRegion: 'Kalimantan Barat',
          postalCode: '78391',
          addressCountry: 'ID',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: -0.1018218,
          longitude: 109.3964931,
        },
        description: 'Kantor konsultasi Rencana Anggaran Biaya (RAB), bimbingan manajemen operasional, dan pelatihan SOP paket usaha laundry kiloan & koin My Equipment Indonesia.',
      },
    ],
  };
  return (
    <html lang="id">
      <head>
        <script
          async
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        />
        <script
          id="google-analytics"
          dangerouslySetInnerHTML={{
            __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            window.gtag = gtag;
            gtag('js', new Date());
            gtag('config', '${GA_MEASUREMENT_ID}', {
              page_path: window.location.pathname,
            });

            // Otomatis melacak setiap klik menuju WhatsApp & Lead Konversi dengan ekstraksi kode ref terstandarisasi
            document.addEventListener('click', function(e) {
              var target = e.target && e.target.closest ? e.target.closest('a') : null;
              if (target && target.href && (target.href.indexOf('wa.me') !== -1 || target.href.indexOf('whatsapp.com') !== -1)) {
                try {
                  var messageUrl = new URL(target.href);
                  var messageText = messageUrl.searchParams.get('text') || '';
                  if (messageText.indexOf('[Sumber: Website]') !== -1 && messageText.indexOf('[URL halaman:') === -1) {
                    messageText += '\\n[URL halaman: ' + window.location.pathname + ']';
                    messageUrl.searchParams.set('text', messageText);
                    target.href = messageUrl.toString();
                  }
                } catch (err) {}
                if (typeof gtag === 'function') {
                  var explicitRef = target.getAttribute('data-ref') || target.getAttribute('data-wa-track');
                  var extractedRef = '';
                  var leadSource = '';
                  var leadPage = '';
                  var leadPlacement = '';
                  try {
                    var decoded = new URL(target.href).searchParams.get('text') || '';
                    var match = decoded.match(/\\[Ref:\\s*([^\\]]+)\\]/i);
                    if (match && match[1]) {
                      extractedRef = match[1].trim();
                    }
                    var sourceMatch = decoded.match(/\\[Sumber:\\s*([^\\]]+)\\]/i);
                    var pageMatch = decoded.match(/\\[Halaman:\\s*([^\\]]+)\\]/i);
                    var placementMatch = decoded.match(/\\[Tombol:\\s*([^\\]]+)\\]/i);
                    if (sourceMatch) leadSource = sourceMatch[1].trim();
                    if (pageMatch) leadPage = pageMatch[1].trim();
                    if (placementMatch) leadPlacement = placementMatch[1].trim();
                  } catch (err) {}

                  // Ignore pure share links (wa.me/?text= without phone number)
                  var isShareLink = /wa\\.me\\/\\?text=/i.test(target.href);
                  if (isShareLink && !explicitRef && !extractedRef) return;

                  var finalRef = explicitRef || extractedRef || (target.innerText ? target.innerText.trim().slice(0, 50) : (target.getAttribute('title') || 'WEB-GENERAL'));
                  var eventPayload = {
                    event_category: 'lead',
                    event_label: finalRef,
                    ref_code: finalRef,
                    lead_source: leadSource || 'Website',
                    lead_page: leadPage || window.location.pathname,
                    lead_placement: leadPlacement || finalRef,
                    link_url: target.href,
                    page_path: window.location.pathname,
                    transport_type: 'beacon'
                  };

                  // Event utama yang seragam dengan laporan Engagement > Peristiwa
                  gtag('event', 'click_whatsapp', eventPayload);
                  // Custom WhatsApp Lead Event (backward compatibility)
                  gtag('event', 'whatsapp_lead_click', eventPayload);
                  // Standard GA4 Lead Conversion Event
                  gtag('event', 'generate_lead', eventPayload);
                }
              }
            }, true);
          `,
          }}
        />
      </head>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaGraph).replace(/</g, '\\u003c') }} />
        <ScrollRevealController />
        <a className="skip-to-content" href="#main-content">Lewati ke konten utama</a>
        <SiteChromeSwitch
          header={<SiteHeader contact={contact} />}
          footer={<SiteFooter contact={contact} />}
          floatingCta={
            <>
              <WhatsAppFloatingToggle contact={contact} />
              <MobileQuickActionBar contact={contact} />
            </>
          }
        >
          <div id="main-content" tabIndex={-1}>{children}</div>
        </SiteChromeSwitch>
      </body>
    </html>
  );
}
