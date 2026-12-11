import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowDown, ArrowRight, BookOpen } from 'lucide-react';
import { HeroArtwork } from './HeroArtwork';
import { GlassButton } from './LiquidGlass';
import { MOTION_DURATIONS, MOTION_EASINGS } from '../lib/motion';

interface CinematicHeroProps {
  reducedMotion: boolean;
  onEnterLab: () => void;
  onDiscoverStory: () => void;
}

export const CinematicHero: React.FC<CinematicHeroProps> = ({
  reducedMotion,
  onEnterLab,
  onDiscoverStory,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const artY = useTransform(scrollYProgress, [0, 1], ['0%', reducedMotion ? '0%' : '12%']);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="hero-headline"
      className="relative overflow-hidden border-b border-[#f5f0e5]/10 bg-[#0d1013] pt-3 md:-mt-16 md:pt-24"
    >
      {/* Desktop right-aligned Sumi-e artwork with subtle vertical parallax */}
      <motion.div
        style={{ y: artY }}
        className="pointer-events-none hidden md:block md:absolute md:inset-y-0 md:right-0 md:w-[68%] lg:w-[65%]"
        aria-hidden="true"
      >
        <HeroArtwork variant="desktop" className="h-full w-full" />
      </motion.div>

      <div className="relative mx-auto max-w-6xl px-4 pb-10 pt-5 sm:px-6 md:flex md:min-h-[450px] md:items-center md:py-12 lg:min-h-[490px] lg:px-8">
        {/* Mobile framed landscape above text so both remain crisp and legible */}
        <div className="mb-6 overflow-hidden rounded-2xl border border-[#f5f0e5]/14 md:hidden">
          <div className="aspect-[16/10] w-full">
            <HeroArtwork variant="mobile" className="h-full w-full" />
          </div>
        </div>

        {/* Left Editorial Typography */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: MOTION_DURATIONS.editorial, ease: MOTION_EASINGS.editorial }}
          className="relative z-10 max-w-xl"
        >
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs tracking-wide text-[#a39e95]">
            <span className="text-[#ff5138]">Discipline Meets Code.</span>
            <span aria-hidden="true">·</span>
            <span>Soma Roy · Brainware University</span>
          </div>

          <h1
            id="hero-headline"
            className="mt-4 font-serif text-[clamp(2.55rem,5.4vw,4.5rem)] leading-[1.01] tracking-[-0.015em] text-[#f5f0e5] [text-wrap:balance]"
          >
            From the discipline of karate to the logic of{' '}
            <span className="italic text-[#ff5138]">code.</span>
          </h1>

          <p className="mt-4 max-w-md text-sm leading-relaxed text-[#cfc8ba] sm:text-[15px]">
            An interactive computer science learning environment built around deliberate practice.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <GlassButton tone="vermilion" type="button" onClick={onEnterLab}>
              <span>Enter the Lab</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </GlassButton>

            <GlassButton tone="glass" type="button" onClick={onDiscoverStory}>
              <BookOpen className="h-4 w-4 text-[#ff5138]" aria-hidden="true" />
              <span>Discover the Story</span>
            </GlassButton>
          </div>
        </motion.div>
      </div>

      {/* Restrained editorial scroll cue */}
      <div className="relative z-10 hidden justify-center pb-4 md:flex">
        <button
          type="button"
          onClick={onEnterLab}
          aria-label="Scroll to Subject Laboratories"
          className="inline-flex cursor-pointer items-center gap-2 font-mono text-[11px] tracking-[0.14em] text-[#a39e95] transition-colors hover:text-[#f5f0e5]"
        >
          <span>SCROLL TO LABS</span>
          <ArrowDown className="h-3.5 w-3.5 text-[#ff5138]" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
};
