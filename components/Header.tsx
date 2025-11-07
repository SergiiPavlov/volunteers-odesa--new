import {Suspense} from 'react';
import Link from 'next/link';
import {getTranslations} from 'next-intl/server';
import Image from 'next/image';
import MobileMenu from '@/components/MobileMenu';
import LanguageSwitch from '@/components/LanguageSwitch';
import {asRoute} from '@/lib/typedRoutes';

type Props = { locale: 'uk'|'en' };

export default async function Header({locale}: Props) {
  const tMenu = await getTranslations({locale, namespace: 'menu'});
  const tTicker = await getTranslations({locale, namespace: 'home.donations.ticker'});

  function splitFirstWord(s: string) {
    const parts = s.trim().split(/\s+/);
    return [parts[0] ?? '', parts.slice(1).join(' ')];
  }

  const items = [
    { href: `/${locale}`, label: tMenu('home') },
    { href: `/${locale}/about`, label: tMenu('about') },
    { href: `/${locale}/stories`, label: tMenu('stories') },
    { href: `/${locale}/news`, label: tMenu('news') },
    { href: `/${locale}/partners`, label: tMenu('partners') },
    { href: `/${locale}/announcements`, label: tMenu('announcements') },
    { href: `/${locale}/reviews`, label: tMenu('reviews') },
    { href: `/${locale}/contacts`, label: tMenu('contacts') },
  ] as const;

  const title = tTicker('title');
  const [titleFirst, titleRest] = splitFirstWord(title);

  return (
    <header className="sticky top-0 z-50 w-full">
      <div className="text-white">
        <div className="brand-header mx-auto w-full max-w-[1440px] flex items-center gap-6 px-3 sm:px-4 lg:px-6">
          <Link href={asRoute(`/${locale}`)} className="mr-4 flex items-center gap-6 font-semibold lg:mr-6">
            <Image src="/images/logo.png" alt="BF Amandreks" width={56} height={56} className="h-14 w-14 object-contain" priority />
            <span>{locale === 'uk' ? 'БФ «Амондрекс»' : 'CF "Amondrex"'}</span>
          </Link>

          <div className="flex items-center gap-6 ml-auto lg:">
            {/* Desktop nav: visible only from >=1024px */}
            <nav className="header-nav hidden items-center gap-6 lg:flex">
              {items.map(i => (
                <Link key={i.href} href={asRoute(i.href)} prefetch className="hover:text-[--brand-yellow]">
                  {i.label}
                </Link>
              ))}
              <Link href={asRoute(`/${locale}/donate`)} className="btn-primary">
                {tMenu('donate')}
              </Link>
            </nav>

            {/* Desktop language switch */}
            <div className="block">
              <Suspense fallback={null}>
                <LanguageSwitch locale={locale} />
              </Suspense>
            </div>

            {/* Mobile burger (shown <1024px), includes language switch inside the sheet */}
            <MobileMenu
              items={items}
              donateHref={`/${locale}/donate`}
              donateLabel={tMenu('donate')}
              locale={locale}
            />
          </div>
        </div>
      </div>

      <div className="w-full -mt-px">
        <div className="ua-flag-ribbon ua-flag-ribbon--ticker mx-auto w-full max-w-[1440px] px-3 sm:px-4 lg:px-6">
          <div className="flex h-full items-center gap-6 py-2 md:py-3">
            <p
              className="shrink-0 font-semibold uppercase tracking-[0.18em] md:tracking-[0.25em] text-white/90 text-[10px] md:text-xs leading-none"
            >
              <span>{titleFirst}</span>
              <br className="md:hidden" />
              <span className="hidden md:inline md:">{titleRest}</span>
              <span className="md:hidden block">{titleRest}</span>
            </p>
            <div className="relative flex-1 overflow-hidden h-full">
              <div
                className="whitespace-nowrap text-white/95 drop-shadow-sm motion-safe:animate-marquee motion-reduce:animate-none leading-none"
                aria-live="polite"
                role="text"
              >
                <span>{tTicker('placeholder')}</span>
                <span aria-hidden="true" className="">
                  {tTicker('placeholder')}
                </span>
                <span aria-hidden="true" className="">
                  {tTicker('placeholder')}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}