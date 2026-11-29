'use client';

import { useEffect, useState, type ReactNode } from 'react';

export default function ShuffledHeritageList({ entries }: {
  entries: { slug: string; content: ReactNode }[];
}) {
  const [order, setOrder] = useState<number[] | null>(null);
  const count = entries.length;

  useEffect(() => {
    const shuffle = () => {
      const indices = Array.from({ length: count }, (_, index) => index);
      for (let i = indices.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [indices[i], indices[j]] = [indices[j], indices[i]];
      }
      setOrder(indices);
    };

    const frame = requestAnimationFrame(shuffle);
    const onPageShow = (event: PageTransitionEvent) => {
      if (event.persisted) shuffle();
    };
    window.addEventListener('pageshow', onPageShow);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pageshow', onPageShow);
    };
  }, [count]);

  const orderedEntries = order ? order.map((index) => entries[index]) : entries;

  return (
    <div className="space-y-24 md:space-y-32 lg:space-y-40">
      {orderedEntries.map(({ slug, content }) => (
        <div key={slug} className="md:even:[&_.heritage-photo]:order-2">
          {content}
        </div>
      ))}
    </div>
  );
}
