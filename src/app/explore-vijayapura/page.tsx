import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, MapPin } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeritageReveal from '@/components/HeritageReveal';
import ShuffledHeritageList from '@/components/ShuffledHeritageList';
import { monuments } from '@/data/vijayapura';
import { heritagePhotos } from '@/data/vijayapura-photos';

export const metadata: Metadata = {
  title: 'Explore Vijayapura | 35 Historic Places | SAVI Waters',
  description:
    'Discover 35 monuments, temples, palaces, waterways, and cultural landmarks across Vijayapura and its district.',
  alternates: { canonical: '/explore-vijayapura' },
  openGraph: {
    title: 'Explore Vijayapura',
    description: '35 places. Centuries of history. One remarkable city.',
    url: '/explore-vijayapura',
    images: ['/images/vijayapura/explore-vijayapura-hero.png'],
  },
};

export default function ExploreVijayapuraPage() {
  return (
    <div className="min-h-[100dvh] bg-[#0b0d0c] text-[#f2f2ee]">
      <Header />

      <main>
        <section className="relative min-h-[100dvh] overflow-hidden">
          <Image
            src="/images/vijayapura/explore-vijayapura-hero.png"
            alt="An artistic composite of Vijayapura heritage architecture"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[66%_center]"
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(7,9,8,.94)_0%,rgba(7,9,8,.7)_42%,rgba(7,9,8,.12)_78%),linear-gradient(0deg,rgba(7,9,8,.9)_0%,transparent_42%)]" />

          <div className="relative mx-auto flex min-h-[100dvh] max-w-[1400px] items-end px-5 pb-16 pt-24 sm:px-8 md:items-center md:pb-0 lg:px-12">
            <div className="max-w-3xl">
              <p className="mb-5 text-xs font-bold uppercase tracking-[0.28em] text-[#33c66d]">
                A SAVI Waters heritage initiative
              </p>
              <h1 className="max-w-2xl text-5xl font-light leading-[0.96] tracking-[-0.055em] sm:text-6xl lg:text-7xl">
                Explore Vijayapura
              </h1>
              <p className="mt-7 max-w-xl text-lg font-light leading-relaxed text-white/78 sm:text-xl">
                35 places. Centuries of history. One remarkable city.
              </p>
              <Link
                href="#places"
                className="mt-9 inline-flex min-h-12 items-center gap-3 rounded-full bg-[#33c66d] px-6 text-sm font-bold text-[#07120b] transition hover:bg-[#56dc88] active:scale-[0.98]"
              >
                Discover the places
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        <section id="places" className="mx-auto max-w-[1400px] px-5 py-20 sm:px-8 md:py-28 lg:px-12">
          <div className="mb-20 max-w-3xl md:mb-28">
            <h2 className="text-3xl font-light tracking-[-0.04em] sm:text-4xl md:text-5xl">
              A city written in stone
            </h2>
            <p className="mt-6 max-w-2xl text-base leading-8 text-white/60 sm:text-lg">
              From vast domes and carved temples to royal courts and ingenious water systems,
              Vijayapura preserves many chapters of the Deccan in one landscape.
            </p>
          </div>

          <ShuffledHeritageList
            entries={monuments.map((monument, index) => {
              const photo = heritagePhotos[monument.id]?.collection;
              return { slug: monument.slug, content: (
                <HeritageReveal key={monument.slug}>
                  <article className="group grid items-center gap-8 md:grid-cols-12 md:gap-10 lg:gap-16">
                    <Link
                      href={`/explore-vijayapura/${monument.slug}`}
                      className="heritage-photo relative block aspect-[4/3] overflow-hidden rounded-2xl bg-[#171a18] md:col-span-7"
                      aria-label={`Explore ${monument.name}`}
                    >
                      {photo ? <Image
                        src={photo.path}
                        alt={monument.name}
                        fill
                        sizes="(max-width: 767px) 100vw, 58vw"
                        className={`object-cover transition duration-700 group-hover:scale-[1.025] ${
                          index % 3 === 0
                            ? 'object-left'
                            : index % 3 === 1
                              ? 'object-center'
                              : 'object-right'
                        }`}
                      /> : <span className="absolute inset-0 grid place-items-center p-6 text-sm text-white/65">Photograph unavailable</span>}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
                    </Link>

                    <div
                      className="md:col-span-5"
                    >
                      <div className="mb-6 flex items-center justify-between gap-5 text-sm text-white/44">
                        <span className="font-mono">{String(monument.id).padStart(2, '0')}</span>
                        <span className="h-px flex-1 bg-white/12" />
                        <span>{monument.date}</span>
                      </div>
                      <h3 className="text-3xl font-light tracking-[-0.04em] text-white sm:text-4xl">
                        {monument.name}
                      </h3>
                      <p className="mt-4 text-lg leading-7 text-[#7ddda0]">{monument.tagline}</p>
                      <p className="mt-5 text-base leading-8 text-white/58">{monument.excerpt}</p>
                      {photo?.author && <p className="mt-3 text-xs text-white/65">Photo by <a className="underline" href={photo.source}>{photo.author}</a> · <a className="underline" href={photo.license}>License</a></p>}
                      <Link
                        href={`/explore-vijayapura/${monument.slug}`}
                        className="mt-7 inline-flex items-center gap-3 text-sm font-bold text-white transition hover:text-[#55d986] active:translate-y-px"
                      >
                        Explore monument
                        <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                </HeritageReveal>
              ) };
            })}
          />
        </section>

        <section className="border-y border-white/10 bg-[#111411]">
          <div className="mx-auto max-w-[1400px] px-5 py-20 text-center sm:px-8 md:py-28 lg:px-12">
            <MapPin className="mx-auto size-7 text-[#4ad47e]" aria-hidden="true" />
            <h2 className="mx-auto mt-6 max-w-3xl text-3xl font-light tracking-[-0.04em] sm:text-5xl">
              Explore the stories. Experience Vijayapura.
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-white/55">
              A local heritage initiative presented by SAVI Waters.
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
