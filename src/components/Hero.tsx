"use client";

import Image from 'next/image';
import EnhancedText from './EnhancedText';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function Hero() {
  const cube1Ref = useRef<HTMLDivElement>(null);
  const cube2Ref = useRef<HTMLDivElement>(null);
  const cube3Ref = useRef<HTMLDivElement>(null);
  const cube4Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    gsap.to(cube1Ref.current, {
      y: '20%', rotation: 15, duration: 8, repeat: -1, yoyo: true, ease: 'sine.inOut'
    });
    gsap.to(cube2Ref.current, {
      y: '-20%', rotation: -15, duration: 10, repeat: -1, yoyo: true, ease: 'sine.inOut'
    });
    gsap.to(cube3Ref.current, {
      x: '15%', rotation: 20, duration: 9, repeat: -1, yoyo: true, ease: 'sine.inOut'
    });
    gsap.to(cube4Ref.current, {
      x: '-15%', rotation: -20, duration: 11, repeat: -1, yoyo: true, ease: 'sine.inOut'
    });
  }, []);

  return (
    <section id="hero" className="w-full min-h-dvh flex items-center justify-center bg-zinc-900 py-16 sm:py-20 md:py-24 lg:py-32 relative overflow-hidden">
      {/* Background Video — skipped on mobile to save bandwidth */}
      <div className="absolute inset-0 w-full h-full hidden sm:block">
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="none"
          aria-hidden="true"
          className="w-full h-full object-cover opacity-20"
        >
          <source src="/video/v2.mp4" type="video/mp4" />
        </video>
      </div>
      {/* Gradient overlay — always present */}
      <div className="absolute inset-0 bg-gradient-to-b from-zinc-900/80 via-zinc-900/20 to-zinc-900/80" />

      {/* Decorative Cubes */}
      <div 
        ref={cube1Ref}
        className="absolute left-[5%] sm:left-[10%] top-[15%] sm:top-[20%] w-20 sm:w-40 md:w-56 lg:w-64 h-20 sm:h-40 md:h-56 lg:h-64 pointer-events-none opacity-20 sm:opacity-50 md:opacity-100"
      >
        <Image
          src="/cube1.png"
          alt="Decorative Cube"
          fill
          className="object-contain"
          priority
        />
      </div>
      <div 
        ref={cube2Ref}
        className="absolute right-[5%] sm:right-[10%] bottom-[15%] sm:bottom-[20%] w-20 sm:w-40 md:w-56 lg:w-64 h-20 sm:h-40 md:h-56 lg:h-64 pointer-events-none opacity-20 sm:opacity-50 md:opacity-100"
      >
        <Image
          src="/cube2.png"
          alt="Decorative Cube"
          fill
          className="object-contain"
          priority
        />
      </div>
      <div 
        ref={cube3Ref}
        className="absolute left-[15%] sm:left-[25%] bottom-[10%] sm:bottom-[15%] w-16 sm:w-28 md:w-32 h-16 sm:h-28 md:h-32 pointer-events-none opacity-20 sm:opacity-50 md:opacity-100"
      >
        <Image
          src="/cube4.png"
          alt="Decorative Cube"
          fill
          className="object-contain"
          priority
        />
      </div>
      <div 
        ref={cube4Ref}
        className="absolute right-[15%] sm:right-[25%] top-[10%] sm:top-[15%] w-20 sm:w-40 md:w-48 h-20 sm:h-40 md:h-48 pointer-events-none opacity-20 sm:opacity-50 md:opacity-100"
      >
        <Image
          src="/cube3.png"
          alt="Decorative Cube"
          fill
          className="object-contain"
          priority
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          <div className="mb-6 sm:mb-8 md:mb-10">
            <EnhancedText 
              texts={[
                "Agents Unleashed.",
                "Markets Decentralized.",
                "Intelligence on Demand."
              ]}
              rotationInterval={3000}
              highlightBorderColor="#facc15"
              highlightGlowColor="rgba(250, 204, 21, 0.6)"
              highlightPadding={18}
              cornerSize={18} 
              className="flex-col items-center justify-center"
              textClassName="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black"
              highlightClassName="z-0"
            />
          </div>
          
          <p className="text-base sm:text-lg md:text-xl text-zinc-300 mb-4 sm:mb-5 leading-relaxed max-w-3xl mx-auto px-4 sm:px-6 md:px-8">
            Met.AI is a decentralized AI agent marketplace enabling trustless task matching,
            bidding, custom agent development, and service subscriptions, all powered by
            smart contracts. It bridges blockchain and AI to build an open and flexible
            infrastructure for the new AI economy.
          </p>
          <p className="text-xs sm:text-sm font-mono text-zinc-500 mb-8 sm:mb-10 px-4 sm:px-6 md:px-8 break-all">
            CA: 0x858b4d5df158fdf4b6dcd4b080841b27030178d5
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center px-4 sm:px-6 md:px-8">
            <a
              href="https://t.me/Met_AI_Official"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center bg-yellow-400 hover:bg-yellow-500 text-zinc-900 px-6 sm:px-8 py-3 rounded-md font-semibold transition-colors text-sm sm:text-base cursor-pointer"
            >
              Join our Community
            </a>
            <a
              href="https://docs.metcoin.xyz"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center bg-transparent border border-blue-500 text-blue-400 hover:bg-blue-500/10 px-6 sm:px-8 py-3 rounded-md font-semibold transition-colors text-sm sm:text-base cursor-pointer"
            >
              Documentation
            </a>
          </div>
        </div>
      </div>
    </section>
  );
} 
