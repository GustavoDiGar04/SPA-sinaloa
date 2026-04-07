"use client";

import Image from "next/image";

export const Hero = () => {
  return (
    <section className="relative h-screen min-h-[700px] w-full flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-bg.png"
          alt="Spa Atmosphere"
          fill
          className="object-cover scale-105 animate-slow-zoom"
          priority
        />
        <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center animate-fade-in px-4">
        <div className="relative w-64 md:w-96 h-32 mb-8">
          <Image
            src="/images/logo.png"
            alt="DALI Logo"
            fill
            className="object-contain"
          />
        </div>
        
        <h2 className="text-white text-xs md:text-sm tracking-[0.4em] font-sans font-extralight uppercase mt-4">
          TU ESPACIO DE PAZ, BELLEZA Y BIENESTAR
        </h2>
        
        <div className="mt-12">
          <button className="border border-white/30 px-10 py-4 text-[10px] tracking-[0.3em] font-bold text-white hover:bg-white hover:text-background transition-all duration-500 uppercase">
            DESCUBRE MÁS
          </button>
        </div>
      </div>

      {/* Aesthetic gradient at the bottom */}
      <div className="absolute bottom-0 w-full h-32 bg-gradient-to-t from-background to-transparent z-10"></div>
    </section>
  );
};
