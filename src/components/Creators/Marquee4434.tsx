/* eslint-disable qwik/jsx-img */
import { component$ } from '@builder.io/qwik';

export const CreatorsMarquee = component$(() => {
  const creators = [
    { name: 'Shaxzod', role: 'AI Engineer', img: '/creator1.jpg', aura: 'bg-blue-500', glow: 'shadow-blue-500/50' },
    { name: 'Samandar', role: 'Designer', img: '/samandar.jpg', aura: 'bg-purple-500', glow: 'shadow-purple-500/50' },
    { name: 'Shaxzod', role: 'Cloud Expert', img: '/creator3.jpg', aura: 'bg-orange-500', glow: 'shadow-orange-500/50' },
    { name: 'Javohir', role: 'Full Stack', img: '/Javohir.jpg', aura: 'bg-emerald-500', glow: 'shadow-emerald-500/50' },
    { name: 'Mehriddin', role: 'Video editor', img: '/mehriddin.jpg', aura: 'bg-gray-500', glow: 'shadow-gray-500/50' },
  ];

  return (
    <section class="relative w-full overflow-hidden bg-black py-40">
      {/* Orqa fon uchun umumiy katta aura */}
      <div class="absolute top-1/2 left-1/2 -z-10 h-[600px] w-full -translate-x-1/2 -translate-y-1/2 bg-blue-900/10 blur-[160px] pointer-events-none"></div>

      <div class="mb-24 px-6 text-center">
        <h2 class="text-4xl font-bold tracking-tighter text-white md:text-7xl">
          Bizning <span class="bg-gradient-to-b from-white to-gray-500 bg-clip-text text-transparent">Yaratuvchilar</span>
        </h2>
      </div>

      {/* INFINITE MARQUEE LENTA */}
      <div class="relative flex overflow-hidden py-20">
        <div class="flex animate-marquee-creators whitespace-nowrap gap-12 items-center">
          {[...creators, ...creators].map((creator, i) => (
            <div
              key={i}
              class="group relative h-[400px] w-[300px] shrink-0 transition-all duration-700 hover:-translate-y-10"
            >
              {/* --- STAR AURA (KARD ORQASIDAN TARALUVCHI) --- */}
              <div class="absolute inset-0 -z-20 scale-50 opacity-0 blur-[100px] transition-all duration-1000 group-hover:scale-[1.8] group-hover:opacity-100">
                {/* Asosiy rangli nur */}
                <div class={`absolute inset-0 rounded-full ${creator.aura} opacity-60`}></div>
                
                {/* Star Sparkles (Yulduzlar) */}
                <div class="absolute top-10 left-1/4 h-2 w-2 rounded-full bg-white shadow-[0_0_20px_5px_white] animate-pulse"></div>
                <div class="absolute bottom-20 right-10 h-1.5 w-1.5 rounded-full bg-white shadow-[0_0_15px_3px_white] animate-pulse delay-500"></div>
                <div class="absolute top-1/2 right-0 h-1 w-1 rounded-full bg-white shadow-[0_0_10px_2px_white] animate-pulse delay-200"></div>
              </div>

              {/* KARTОCHKA STRUKTURASI */}
              <div class="relative h-full w-full overflow-hidden rounded-[48px] border border-white/10 bg-[#080808] p-2 transition-colors duration-500 group-hover:border-white/30">
                <div class="h-full w-full overflow-hidden rounded-[42px] relative">
                  
                  {/* Creator Image (Grayscale to Color) */}
                  <img 
                    src={creator.img} 
                    alt={creator.name} 
                    class="h-full w-full object-cover transition-all duration-700 grayscale group-hover:grayscale-0 group-hover:scale-110"
                  />

                  {/* Glass Overlay with Info */}
                  <div class="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black via-black/40 to-transparent p-8">
                    <span class={`mb-2 inline-block w-fit rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-white ${creator.aura} ${creator.glow} shadow-lg`}>
                      {creator.role}
                    </span>
                    <h3 class="text-2xl font-bold text-white tracking-tight">
                      {creator.name}
                    </h3>
                    <p class="mt-1 text-sm text-gray-400 opacity-0 transition-all duration-500 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0">
                      @creator_id
                    </p>
                  </div>
                </div>

                {/* Ustki yoritish effekti (Bezel) */}
                <div class="absolute inset-0 rounded-[48px] border border-white/5 bg-gradient-to-br from-white/10 to-transparent pointer-events-none"></div>
              </div>
            </div>
          ))}
        </div>

        {/* Lenta chetlarini silliqlash */}
        <div class="absolute inset-y-0 left-0 w-40 bg-gradient-to-r from-black to-transparent z-20"></div>
        <div class="absolute inset-y-0 right-0 w-40 bg-gradient-to-l from-black to-transparent z-20"></div>
      </div>

      <style>{`
        @keyframes marquee-creators {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee-creators {
          animation: marquee-creators 40s linear infinite;
        }
        .animate-marquee-creators:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
});