import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, ExternalLink, MapPin } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { getMonument, monuments } from '@/data/vijayapura';
import { heritagePhotos } from '@/data/vijayapura-photos';

type MonumentPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return monuments.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: MonumentPageProps): Promise<Metadata> {
  const { slug } = await params;
  const monument = getMonument(slug);
  if (!monument) return {};
  const photo = heritagePhotos[monument.id]?.detail;

  return {
    title: `${monument.name} | Explore Vijayapura`,
    description: monument.excerpt,
    alternates: { canonical: `/explore-vijayapura/${monument.slug}` },
    openGraph: {
      title: monument.name,
      description: monument.tagline,
      url: `/explore-vijayapura/${monument.slug}`,
      images: photo ? [photo.path] : [],
    },
  };
}

export default async function MonumentPage({ params }: MonumentPageProps) {
  const { slug } = await params;
  const monument = getMonument(slug);
  if (!monument) notFound();
  const photo = heritagePhotos[monument.id]?.detail;

  const index = monuments.findIndex((item) => item.slug === monument.slug);
  const previous = monuments[(index - 1 + monuments.length) % monuments.length];
  const next = monuments[(index + 1) % monuments.length];

  return (
    <div className="min-h-[100dvh] bg-[#0b0d0c] text-[#f2f2ee]">
      <Header />
      <main>
        <section className="relative min-h-[78dvh] overflow-hidden pt-20">
          {photo && <Image
            src={photo.path}
            alt={monument.name}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />}
          <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(7,9,8,.98)_0%,rgba(7,9,8,.35)_62%,rgba(7,9,8,.48)_100%)]" />
          <div className="relative mx-auto flex min-h-[70dvh] max-w-[1400px] items-end px-5 pb-14 sm:px-8 md:pb-20 lg:px-12">
            <div className="max-w-4xl">
              <Link
                href="/explore-vijayapura"
                className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-white/72 transition hover:text-white"
              >
                <ArrowLeft className="size-4" aria-hidden="true" />
                All places
              </Link>
              <p className="mb-5 text-sm font-mono text-[#75db9a]">
                Place {String(monument.id).padStart(2, '0')} of {monuments.length}
              </p>
              <h1 className="text-4xl font-light leading-[1.02] tracking-[-0.05em] sm:text-6xl lg:text-7xl">
                {monument.name}
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-white/75 sm:text-xl">
                {monument.tagline}
              </p>
            </div>
          </div>
        </section>

        {(!photo || photo.author) && <p className="mx-auto max-w-[1200px] px-5 pt-4 text-xs text-white/65 sm:px-8 lg:px-12">
          {photo ? <>Photo by <a className="underline" href={photo.source}>{photo.author}</a> · <a className="underline" href={photo.license}>License</a></> : 'Detail photograph unavailable'}
        </p>}
        <section className="mx-auto grid max-w-[1200px] gap-12 px-5 py-16 sm:px-8 md:grid-cols-12 md:py-24 lg:px-12">
          <aside className="md:col-span-4">
            <div className="sticky top-28 rounded-2xl border border-white/10 bg-white/[0.035] p-6">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-white/42">
                {monument.dateLabel}
              </p>
              <p className="mt-3 text-xl leading-8 text-white">{monument.date}</p>
              <a
                href={monument.mapUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-8 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#33c66d] px-5 text-sm font-bold text-[#07120b] transition hover:bg-[#56dc88] active:scale-[0.98]"
              >
                <MapPin className="size-4" aria-hidden="true" />
                View on Google Maps
                <ExternalLink className="size-3.5" aria-hidden="true" />
              </a>
            </div>
          </aside>

          <article className="md:col-span-8 md:pl-8">
            <p className="text-xl font-light leading-9 text-white/72 sm:text-2xl sm:leading-10">
              {monument.description}
            </p>
            <div className="mt-14 rounded-2xl border border-[#42c978]/25 bg-[#42c978]/[0.06] p-7 sm:p-9">
              <p className="text-sm font-bold text-[#75db9a]">Presented by SAVI Waters</p>
              <p className="mt-3 max-w-xl leading-7 text-white/58">
                Celebrating the architecture, history, and living heritage of Vijayapura and its district.
              </p>
            </div>
          </article>
        </section>

        <nav aria-label="Adjacent places" className="border-t border-white/10">
          <div className="mx-auto grid max-w-[1400px] md:grid-cols-2">
            <Link
              href={`/explore-vijayapura/${previous.slug}`}
              className="group border-b border-white/10 px-5 py-10 transition hover:bg-white/[0.035] sm:px-8 md:border-b-0 md:border-r lg:px-12"
            >
              <span className="flex items-center gap-2 text-sm text-white/42">
                <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" aria-hidden="true" />
                Previous place
              </span>
              <span className="mt-3 block text-xl text-white sm:text-2xl">{previous.name}</span>
            </Link>
            <Link
              href={`/explore-vijayapura/${next.slug}`}
              className="group px-5 py-10 text-right transition hover:bg-white/[0.035] sm:px-8 lg:px-12"
            >
              <span className="flex items-center justify-end gap-2 text-sm text-white/42">
                Next place
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
              <span className="mt-3 block text-xl text-white sm:text-2xl">{next.name}</span>
            </Link>
          </div>
        </nav>
      </main>
      <Footer />
    </div>
  );
}
