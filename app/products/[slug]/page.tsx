import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, Building2, Camera, Lightbulb, Mic2, Sparkles } from 'lucide-react';
import { notFound } from 'next/navigation';
import { aiProducts } from '@/lib/products';
import { publicPageMetadata } from '@/lib/seo';
import Footer from '../../footer';
import Nav from '../../nav';

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

function ProductIcon({ slug, size = 24 }: { slug: string; size?: number }) {
  if (slug === 'photo-studio') return <Camera size={size} aria-hidden="true" />;
  if (slug === 'buildflow-ai') return <Building2 size={size} aria-hidden="true" />;
  return <Mic2 size={size} aria-hidden="true" />;
}

export async function generateMetadata({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = aiProducts.find(item => item.slug === slug);
  if (!product) notFound();

  return publicPageMetadata({
    path: `/products/${product.slug}`,
    title: product.title,
    description: product.description,
  });
}

export function generateStaticParams() {
  return aiProducts.map(product => ({ slug: product.slug }));
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = aiProducts.find(item => item.slug === slug);
  if (!product) notFound();
  const otherProduct = aiProducts.find(item => item.slug !== product.slug);

  return (
    <>
      <Nav />
      <main className="product-detail-page">
        <section className="product-detail-hero">
          <div className="wrap product-detail-layout">
            <div className="product-detail-copy">
              <Link className="back-link" href="/#products"><ArrowLeft size={15} /> All AI products</Link>
              <span className="eyebrow">{product.category}</span>
              <h1>{product.tagline}</h1>
              <p className="intro">{product.description}</p>
              <div className="product-stage-note">
                <Sparkles size={17} aria-hidden="true" />
                <span><strong>{product.stageLabel}</strong><small>{product.stageDescription}</small></span>
              </div>
              <div className="actions">
                <Link className="btn" href="/contact">Discuss a partnership <ArrowUpRight size={16} /></Link>
                <Link className="btn outline" href="/#projects">See our delivered work</Link>
              </div>
            </div>
            <div className={`product-detail-art ${product.slug}`} aria-label={`${product.title} concept illustration`} role="img">
              <div className="product-art-orbit orbit-one" />
              <div className="product-art-orbit orbit-two" />
              <div className="product-art-core"><ProductIcon slug={product.slug} size={38} /></div>
              <div className="product-art-chip chip-top"><Lightbulb size={15} /> Human-centred AI</div>
              <div className="product-art-chip chip-bottom"><Sparkles size={15} /> Concept preview</div>
            </div>
          </div>
        </section>

        <section className="wrap section product-directions">
          <span className="eyebrow">Product direction</span>
          <h2>What we&apos;re <em>exploring.</em></h2>
          <p className="muted">{product.directionNote}</p>
          <ul className="product-direction-list" role="list">
            {product.directions.map((direction, index) => (
              <li key={direction}>
                <span>0{index + 1}</span>
                <strong>{direction}</strong>
                <ProductIcon slug={product.slug} size={19} />
              </li>
            ))}
          </ul>
        </section>

        <section className="product-partner-band">
          <div className="wrap product-partner-inner">
            <div>
              <span className="eyebrow">Build with us</span>
              <h2>Have experience in this space?</h2>
              <p>{product.collaborationFocus}</p>
            </div>
            <Link className="btn" href="/contact">Start a conversation <ArrowUpRight size={16} /></Link>
          </div>
        </section>

        {otherProduct && (
          <section className="wrap product-next">
            <span className="eyebrow">Explore another concept</span>
            <Link href={`/products/${otherProduct.slug}`}>
              <span><ProductIcon slug={otherProduct.slug} size={20} /> {otherProduct.title}</span>
              <ArrowUpRight size={18} />
            </Link>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
