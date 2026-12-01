import Link from 'next/link';

const BRANDS = [
  ['Speed Queen', 'speed-queen'], ['Maytag', 'maytag'], ['LG Commercial', 'lg'],
  ['Samsung', 'samsung'], ['Diamante', 'diamante'], ['Mr Spin', 'mr-spin'],
];

export function BrandTrustStrip() {
  return (
    <section className="wrap brand-trust-strip brand-name-strip" aria-label="Merek mesin laundry yang tersedia">
      <p>Merek pilihan untuk kebutuhan laundry komersial</p>
      <div>{BRANDS.map(([name, slug]) => <Link key={slug} href={`/produk?merk=${slug}`}>{name}</Link>)}</div>
    </section>
  );
}
