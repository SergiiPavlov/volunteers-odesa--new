import React from "react";
import type {Metadata} from 'next';
import Image from 'next/image';
import Container from '@/components/Container';
import Link from 'next/link';
import {getTranslations} from 'next-intl/server';
import {getQuickGoals} from '@/lib/cms/fileProvider';
import GoalCard from '@/components/cards/GoalCard';
import {asRoute} from '@/lib/typedRoutes';
import ImpactCounters from '@/components/sections/ImpactCounters';
import HowToHelp from '@/components/sections/HowToHelp';
import ReviewsCarousel from '@/components/sections/ReviewsCarousel';
import GalleryTeaser from '@/components/sections/GalleryTeaser';
import Reports from '@/components/sections/Reports';

export default async function Page({ params }: { params: { locale: string } }) {
  const tSections = await getTranslations({ locale: params.locale, namespace: 'sections' });
  const goals = await getQuickGoals(params.locale);
  return (
  <div>
  {/* HERO */}
<section className="relative m-0 p-0">
  <div
    className="mx-auto w-full max-w-[1440px] relative aspect-[1440/944] overflow-hidden flex flex-col justify-between pb-[clamp(10px,2.8vw,24px)] px-[clamp(12px,3.5vw,48px)]"
  >
    {/* Background map image */}
    <Image src="/images/hero/main-background.png" alt="" fill priority className="absolute inset-0 h-full w-full object-contain pointer-events-none select-none" aria-hidden="true" />

    {/* Main title */}
    <h1 className="relative z-10 text-center text-white drop-shadow font-semibold leading-tight mt-[clamp(12px,5.2vw,96px)] mx-auto max-w-[min(92%,1040px)] text-[clamp(22px,5.2vw,64px)]">
      «Разом для тих, хто захищає»
    </h1>

    {/* Left text block */}
    <div className="relative z-10 text-white drop-shadow max-w-[min(92%,560px)]">
      <h2 className="font-semibold text-[clamp(18px,3.4vw,44px)] leading-tight">
        Благодійний Фонд<br/>«Амондрекс»
      </h2>
      <p className="mt-3 text-[#DEE8F5] font-semibold text-[clamp(12px,1.6vw,20px)] leading-snug">
        Підтримуємо військових та родини<br/>спорядженням, допомогою і турботою.
      </p>

      {/* CTA buttons */}
      <div className="mt-[clamp(10px,2.6vw,24px)] flex items-center justify-start gap-[clamp(8px,1.4vw,16px)] [@media(max-width:360px)]:gap-2">
        <Link href={`/${params.locale}/donate`} className="rounded-full bg-[#FFD84C] text-[#0D2D6C] px-[clamp(10px,2.4vw,20px)] py-[clamp(6px,1.2vw,10px)] text-[clamp(12px,1.6vw,16px)] font-medium whitespace-nowrap hero-cta">
          Підтримати
        </Link>
        <Link href={`/${params.locale}/reviews`} className="rounded-full bg-[#FFD84C] text-[#0D2D6C] px-[clamp(10px,2.4vw,20px)] py-[clamp(6px,1.2vw,10px)] text-[clamp(12px,1.6vw,16px)] font-medium whitespace-nowrap hero-cta">
          Отримати підтримку
        </Link>
      </div>
    </div>
  </div>
</section>
  
  
        <ImpactCounters />
        <HowToHelp />
        <ReviewsCarousel />
        <GalleryTeaser />
        <Reports />
  
        {/* QUICK GOALS */}
        <section className="section hero-shell">
          <Container>
            <div className="flex items-center justify-between mb-6">
              <h2 className="h2">{tSections("quickGoals")}</h2>
              <Link href={asRoute(`/${params.locale}/donate`)} className="text-sm">{tSections("allFundraisers")} →</Link>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {goals.map(g => (<GoalCard key={g.id} item={g} />))}
            </div>
          </Container>
        </section>
      </div>
  );
}