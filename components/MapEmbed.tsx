'use client';

import { useState } from 'react';
import clsx from 'clsx';
import { ExternalLink, MapPin } from 'lucide-react';

interface Props {
  title: string;
  embedUrl: string;
  directionsUrl: string;
  viewLabel: string;
  directionsLabel: string;
  className?: string;
}

/** The Google iframe is requested only after the visitor chooses to view the map. */
export function MapEmbed({ title, embedUrl, directionsUrl, viewLabel, directionsLabel, className }: Props) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className={clsx('relative h-full min-h-[240px] overflow-hidden rounded-3xl border border-gold/30 bg-cream-dark', className)}>
      {loaded ? (
        <iframe
          title={title}
          src={embedUrl}
          className="absolute inset-0 h-full min-h-[240px] w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      ) : (
        <div className="flex h-full min-h-[240px] flex-col items-center justify-center gap-4 bg-[radial-gradient(ellipse_at_center,_rgba(193,160,98,0.16),_transparent_70%)] p-6 text-center">
          <MapPin className="h-9 w-9 text-primary-700" aria-hidden="true" />
          <p className="font-semibold text-deep">{title}</p>
          <button type="button" onClick={() => setLoaded(true)} className="btn-green">
            {viewLabel}
          </button>
          <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary-700 hover:underline">
            {directionsLabel}
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      )}
    </div>
  );
}
