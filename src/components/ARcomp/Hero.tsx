/* eslint-disable qwik/jsx-img */
import { component$ } from '@builder.io/qwik';

export const Hero = component$(() => {
  const partners = ['Microsoft', 'Google', 'Amazon', 'Meta', 'Intel', 'Oracle', 'NVIDIA', 'Apple'];

  return (
    <section class="relative flex min-h-screen w-full flex-col items-center overflow-hidden bg-[#000] pt-[120px] md:pt-[160px]">
      
      {/* --- MUKAMMAL AURA EFFEKTLARI (BACKGROUND) --- */}
      {/* 1. Markaziy ko'k aura */}
      <div class="absolute top-[10%] left-1/2 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-blue-600/20 blur-[140px] animate-pulse pointer-events-none"></div>
      
      {/* 2. Harakatlanuvchi binafsha aura (Chapda) */}
      <div class="absolute -left-20 top-0 h-[600px] w-[600px] rounded-full bg-purple-600/10 blur-[120px] animate-float pointer-events-none"></div>
      
      {/* 3. Pastki oq aura (Rasmga nur berish uchun) */}
      <div class="absolute bottom-0 left-1/2 h-[300px] w-full -translate-x-1/2 bg-gradient-to-t from-blue-500/10 to-transparent blur-[100px] pointer-events-none"></div>

      {/* --- ASOSIY MAZMUN --- */}
      <div class="relative z-10 flex flex-col items-center px-6 text-center">
        <div class="mb-6 flex animate-fade-in items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 backdrop-blur-md">
          <span class="relative flex h-2 w-2">
            <span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-400 opacity-75"></span>
            <span class="relative inline-flex h-2 w-2 rounded-full bg-blue-500"></span>
          </span>
          <span class="text-[11px] font-medium tracking-[0.2em] text-blue-200 uppercase">
            AI & Digital Transformation
          </span>
        </div>

        <h1 class="max-w-[1000px] animate-slide-up text-5xl font-bold tracking-tighter text-white sm:text-7xl md:text-8xl lg:text-[110px] leading-[0.95]">
          AR Texnologiyasi <br /> 
          <span class="bg-gradient-to-b from-white via-white to-white/30 bg-clip-text text-transparent">
            chegaralarini buzing.
          </span>
        </h1>

        <p class="mt-8 max-w-[600px] animate-slide-up-delayed text-lg font-normal text-gray-400 sm:text-xl md:text-2xl leading-relaxed">
          AR texnologiyasiga kreativ va yuqori texnologik yechimlar. Biz sizning biznesingizni raqamli dunyoga olib chiqamiz.
        </p>

        {/* --- PREMIUM TUGMALAR --- */}
        <div class="mt-12 flex flex-col items-center gap-8 sm:flex-row">
          <a
            href="/services"
            class="group relative overflow-hidden rounded-full bg-white px-10 py-4 text-[16px] font-semibold text-black transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(255,255,255,0.3)] active:scale-95"
          >
            <span class="relative z-10">Loyihani boshlash</span>
            <div class="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-black/5 to-transparent transition-transform duration-500 group-hover:translate-x-full"></div>
          </a>

          <a
            href="/portfolio"
            class="group flex items-center gap-3 text-[16px] font-medium text-white transition-colors hover:text-blue-400"
          >
            <span>Loyihalarimiz</span>
            <div class="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 backdrop-blur-lg transition-all duration-300 group-hover:border-blue-500/50 group-hover:bg-blue-500/10">
              <svg viewBox="0 0 24 24" class="h-5 w-5 fill-none stroke-current stroke-[2.5px] transition-transform group-hover:translate-x-1">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </div>
          </a>
        </div>
      </div>

      {/* --- SPONSORS (AURA BILAN) --- */}
      <div class="relative z-10 mt-32 w-full">
        <div class="relative flex overflow-hidden border-y border-white/5 bg-white/[0.02] py-8 backdrop-blur-sm">
          <div class="flex animate-marquee whitespace-nowrap gap-16 md:gap-32 items-center">
            {[...partners, ...partners].map((partner, i) => (
              <span key={i} class="text-2xl font-bold tracking-tighter text-white/20 transition-colors hover:text-white/60">
                {partner}
              </span>
            ))}
          </div>
          <div class="absolute inset-y-0 left-0 w-40 bg-gradient-to-r from-black to-transparent z-10"></div>
          <div class="absolute inset-y-0 right-0 w-40 bg-gradient-to-l from-black to-transparent z-10"></div>
        </div>
      </div>

      {/* --- HERO IMAGE (FULL SCREEN WIDTH) --- */}
      <div class="relative mt-12 w-full px-0">
        <div class="relative aspect-[21/9] w-full overflow-hidden border-t border-white/10 shadow-[0_-20px_50px_rgba(0,113,227,0.1)]">
          <img 
            src="Integrations.png" 
            alt="Axion Dashboard" 
            class="h-full w-full object-cover object-top transition-transform duration-[5s] hover:scale-110"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
          
          {/* Rasm ustidagi Aura nuri */}
          <div class="absolute top-0 left-1/4 h-full w-1/2 bg-blue-500/10 blur-[120px] pointer-events-none"></div>
        </div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) scale(1); }
          50% { transform: translateY(-20px) scale(1.05); }
        }
        .animate-float {
          animation: float 10s ease-in-out infinite;
        }
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 35s linear infinite;
        }
      `}</style>
    </section>
  );
});