'use client';

import Image from 'next/image';
import clsx from 'clsx';
import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, HeartHandshake, CirclePlay } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { Link, isRtl, type Locale } from '@/i18n/routing';
import { OPEN_WELCOME_VIDEO } from '@/lib/events';

const INTERVAL = 7000;

interface Props {
  images: string[];
  name: string;
}

/** Lightweight photo carousel: only the selected image is requested. */
export function HeroSlider({ images, name }: Props) {
  const t = useTranslations();
  const locale = useLocale() as Locale;
  const alts = t.raw('hero.slides') as string[];
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [reduceMotion, setReduceMotion] = useState(false);

  const go = useCallback((n: number) => setIndex((n + images.length) % images.length), [images.length]);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduceMotion(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (!playing || reduceMotion || images.length < 2) return;
    const id = window.setTimeout(() => setIndex((current) => (current + 1) % images.length), INTERVAL);
    return () => window.clearTimeout(id);
  }, [index, images.length, playing, reduceMotion]);

  const rtl = isRtl(locale);
  const PrevIcon = rtl ? ChevronRight : ChevronLeft;
  const NextIcon = rtl ? ChevronLeft : ChevronRight;

  return (
    <section
      aria-roledescription="carousel"
      aria-label={name}
      className="relative isolate flex min-h-[600px] items-end overflow-hidden bg-deep-900 md:min-h-[90vh]"
    >
      <div className="absolute inset-0 -z-20" role="group" aria-roledescription="slide" aria-label={`${index + 1} / ${images.length}`}>
        <Image
          key={images[index]}
          src={images[index]}
          alt={alts[index] ?? ''}
          fill
          priority={index === 0}
          sizes="100vw"
          quality={75}
          className="object-cover"
        />
      </div>
      <div className="absolute inset-x-0 bottom-0 -z-10 h-[75%] bg-gradient-to-t from-black/80 via-black/45 to-transparent" aria-hidden="true" />
      <div className="absolute inset-x-0 top-0 -z-10 h-32 bg-gradient-to-b from-black/25 to-transparent" aria-hidden="true" />

      <div className="container relative pb-40 pt-28 text-white md:pb-32 md:pt-40">
        <div className="grid items-end gap-8 lg:grid-cols-[1fr_auto]">
          <div className="mx-auto max-w-3xl text-center lg:mx-0 lg:text-start">
            <div className="mx-auto mb-5 h-1 w-[72px] rounded-full bg-gold lg:mx-0" aria-hidden="true" />
            <h1
              lang={locale === 'en' ? 'en' : locale}
              dir={rtl ? 'rtl' : 'ltr'}
              className={clsx(
                'text-balance font-bold leading-[1.15] drop-shadow-[0_2px_12px_rgba(0,0,0,0.5)]',
                locale === 'en' ? 'text-3xl sm:text-4xl lg:text-5xl' : `script-${locale} text-2xl sm:text-4xl lg:text-5xl`,
              )}
            >
              {name}
            </h1>
            <p className="mx-auto mt-5 min-h-[3.5rem] max-w-xl text-base text-white/90 md:text-lg lg:mx-0">
              {alts[index]}
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3 sm:gap-4 lg:justify-start">
              <Link href="/donate" className="btn-gold !px-6 !py-3 text-sm sm:!px-8 sm:!py-3.5 sm:text-base">
                <HeartHandshake className="h-5 w-5" aria-hidden="true" />
                {t('common.donateNow')}
              </Link>
              <button type="button" onClick={() => window.dispatchEvent(new Event(OPEN_WELCOME_VIDEO))} className="btn-outline-light !px-6 !py-3 text-sm sm:!px-8 sm:!py-3.5 sm:text-base">
                <CirclePlay className="h-5 w-5" aria-hidden="true" />
                {t('welcome.watch')}
              </button>
            </div>
          </div>
          <p className="hidden select-none font-latin text-white/80 lg:block" dir="ltr" aria-hidden="true">
            <span className="text-6xl font-light text-white">{String(index + 1).padStart(2, '0')}</span>
            <span className="ms-2 text-lg">/ {String(images.length).padStart(2, '0')}</span>
          </p>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-24 flex items-center justify-center gap-3 md:bottom-24">
        <button type="button" onClick={() => go(index - 1)} aria-label={t('hero.prev')} className="hero-ctrl">
          <PrevIcon className="h-4 w-4" aria-hidden="true" />
        </button>
        <ul className="flex items-center gap-2">
          {images.map((_, i) => (
            <li key={i}>
              <button
                type="button"
                onClick={() => go(i)}
                aria-label={t('hero.goTo', { n: i + 1 })}
                aria-current={i === index ? 'true' : undefined}
                className="flex h-6 w-6 shrink-0 items-center justify-center"
              >
                <span className={clsx('block h-1.5 rounded-full transition-[width] duration-200', i === index ? 'w-12 bg-gold' : 'w-3 bg-white/40')} />
              </button>
            </li>
          ))}
        </ul>
        <button type="button" onClick={() => go(index + 1)} aria-label={t('hero.next')} className="hero-ctrl">
          <NextIcon className="h-4 w-4" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => setPlaying((value) => !value)}
          aria-label={playing ? t('hero.pause') : t('hero.play')}
          className="hero-ctrl"
        >
          {playing ? <Pause className="h-3.5 w-3.5" aria-hidden="true" /> : <Play className="h-3.5 w-3.5" aria-hidden="true" />}
        </button>
      </div>
    </section>
  );
}
