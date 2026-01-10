/* eslint-disable qwik/jsx-img */
import { component$ } from '@builder.io/qwik';

export const SpaceExamples = component$(() => {
  const spaceWorks = [
    { name: 'Cosmos Interface', cat: 'Interstellar UI', img: '/space1.jpg', aura: 'bg-indigo-600' },
    { name: 'Supernova Data', cat: 'Neural Cloud', img: '/space2.jpg', aura: 'bg-fuchsia-600' },
    { name: 'Black Hole Security', cat: 'Deep Encryption', img: '/space3.jpg', aura: 'bg-blue-900' },
    { name: 'Starlight AR', cat: 'Vision Systems', img: '/space4.jpg', aura: 'bg-cyan-500' },
  ];

  return (
    <section class="relative w-full overflow-hidden bg-[#000] py-40">
      
      {/* --- SPACE BACKGROUND (Yulduzli osmon) --- */}
      <div class="absolute inset-0 z-0">
        <div class="absolute h-1 w-1 bg-white rounded-full top-10 left-1/4 shadow-[0_0_10px_white] animate-pulse"></div>
        <div class="absolute h-0.5 w-0.5 bg-white rounded-full top-40 right-1/3 opacity-50"></div>
        <div class="absolute h-1 w-1 bg-white rounded-full bottom-20 left-1/2 shadow-[0_0_15px_white] animate-pulse delay-700"></div>
        
        {/* Meteorit uchish effekti */}
        <div class="absolute top-0 right-0 h-[2px] w-[100px] bg-gradient-to-l from-white to-transparent -rotate-45 animate-shooting-star"></div>
      </div>

      {/* GLOBAL NEBULA (Katta koinot nuri) */}
      <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[800px] w-[800px] bg-indigo-500/10 blur-[180px] rounded-full pointer-events-none"></div>

      <div class="relative z-10 mb-32 px-6 text-center">
        <h2 class="text-6xl font-bold tracking-tighter text-white md:text-9xl">
          Space <span class="bg-gradient-to-r from-blue-400 via-purple-500 to-indigo-600 bg-clip-text text-transparent">Archive</span>
        </h2>
      </div>

      {/* SPACE MARQUEE LOOP */}
      <div class="relative flex overflow-hidden py-32">
        <div class="flex animate-marquee-space whitespace-nowrap gap-16 items-center px-20">
          {[...spaceWorks, ...spaceWorks].map((item, i) => (
            <div
              key={i}
              class="group relative flex flex-col gap-10 shrink-0 transition-all duration-1000 cubic-bezier(0.23, 1, 0.32, 1) hover:-translate-y-16 hover:scale-105"
            >
              {/* --- STAR AURA (Kard orqasidagi "Koinot portlashi") --- */}
              <div class="absolute inset-0 -z-10 scale-50 opacity-0 blur-[120px] transition-all duration-1000 group-hover:scale-[2.2] group-hover:opacity-100">
                <div class={`absolute inset-0 rounded-full ${item.aura} opacity-60`}></div>
                
                {/* Galactic Particles (Koinot zarralari) */}
                <div class="absolute top-0 left-0 h-4 w-4 bg-white rounded-full blur-sm animate-ping opacity-20"></div>
                <div class="absolute bottom-10 right-0 h-2 w-2 bg-blue-300 rounded-full shadow-[0_0_20px_blue] animate-pulse"></div>
              </div>

              {/* 1. SPACE ALBUM IMAGE (Portrait) */}
              <div class="relative h-[650px] w-[420px] overflow-hidden rounded-[80px] border border-white/10 bg-[#050505] shadow-[0_0_50px_rgba(0,0,0,1)]">
                <img 
                  src={item.img} 
                  alt={item.name} 
                  class="h-full w-full object-cover opacity-80 transition-all duration-[2s] group-hover:opacity-100 group-hover:scale-110"
                />
                
                {/* Shisha va yulduz akslanishi */}
                <div class="absolute inset-0 bg-gradient-to-b from-white/5 via-transparent to-black/60 pointer-events-none"></div>
                <div class="absolute top-10 right-10 h-32 w-32 bg-white/5 blur-3xl rounded-full"></div>
              </div>

              {/* 2. SPACE INFO (Nomi va Kategoriyasi) */}
              <div class="px-6">
                <p class="text-[12px] font-bold uppercase tracking-[0.5em] text-indigo-400 drop-shadow-[0_0_10px_rgba(129,140,248,0.5)]">
                  {item.cat}
                </p>
                <h3 class="mt-3 text-4xl font-bold text-white tracking-tighter">
                  {item.name}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes marquee-space {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee-space {
          animation: marquee-space 55s linear infinite;
        }
        .animate-marquee-space:hover {
          animation-play-state: paused;
        }
        @keyframes shooting-star {
          0% { transform: translateX(0) translateY(0) rotate(-45deg); opacity: 0; }
          10% { opacity: 1; }
          20% { transform: translateX(-500px) translateY(500px) rotate(-45deg); opacity: 0; }
          100% { opacity: 0; }
        }
        .animate-shooting-star {
          animation: shooting-star 8s linear infinite;
        }
      `}</style>
    </section>
  );
});