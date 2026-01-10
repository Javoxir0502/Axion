import { component$ } from '@builder.io/qwik';

export const EarthExamples = component$(() => {

  const examples = [
    { title: 'Neural Core', img: '/ex1.jpg', aura: 'bg-blue-500' },
    { title: 'Quantum OS', img: '/ex2.jpg', aura: 'bg-purple-500' },
    { title: 'Cyber Shell', img: '/ex3.jpg', aura: 'bg-red-500' },
    { title: 'Bio Interface', img: '/ex4.jpg', aura: 'bg-emerald-500' },
    { title: 'Space UI', img: '/ex5.jpg', aura: 'bg-cyan-500' },
    { title: 'Echo Data', img: '/ex6.jpg', aura: 'bg-orange-500' },
  ];

  return (
    <section class="relative flex h-screen w-full flex-col items-center justify-center overflow-hidden bg-black">
      
      {/* GLOBAL AURA (Sfera markazidagi nur) */}
      <div class="absolute h-[500px] w-[500px] rounded-full bg-blue-600/10 blur-[150px] animate-pulse"></div>

      <div class="relative z-10 mb-20 text-center">
        <h2 class="text-4xl font-bold tracking-tighter text-white md:text-7xl">
          Global <span class="bg-gradient-to-b from-blue-400 to-blue-900 bg-clip-text text-transparent">Ekotizim</span>
        </h2>
      </div>

      {/* 3D SCENE CONTAINER */}
      <div class="perspective-1000 relative flex h-[600px] w-full items-center justify-center">
        <div class="animate-spin-slow relative preserve-3d flex h-[400px] w-[300px] items-center justify-center">
          
          {examples.map((item, i) => {
            // Har bir kartani aylana bo'ylab (Sphere) joylashtirish hisobi
            const angle = (i * 360) / examples.length;
            return (
              <div
                key={i}
                class="preserve-3d absolute h-[350px] w-[250px] transition-all duration-700 hover:scale-110"
                style={{
                  transform: `rotateY(${angle}deg) translateZ(400px)`,
                }}
              >
                {/* STAR AURA (Kard orqasidagi koinot nuri) */}
                <div class="absolute inset-0 -z-10 scale-90 opacity-40 blur-[80px] group-hover:opacity-100">
                    <div class={`absolute inset-0 rounded-full ${item.aura}`}></div>
                </div>

                {/* ALBUM CARD */}
                <div class="group relative h-full w-full overflow-hidden rounded-[40px] border border-white/10 bg-[#0a0a0a] shadow-2xl">
                  <img
                    src={item.img}
                    alt={item.title}
                    class="h-full w-full object-cover opacity-60 transition-all duration-700 group-hover:opacity-100 group-hover:scale-110"
                  />
                  
                  {/* Pastdagi nomi */}
                  <div class="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-black to-transparent text-center">
                    <p class="text-[10px] font-bold uppercase tracking-widest text-blue-400">Example {i + 1}</p>
                    <h3 class="text-xl font-bold text-white">{item.title}</h3>
                  </div>

                  {/* Star Aura Sparkle (Hover bo'lganda) */}
                  <div class="absolute top-5 right-5 h-1 w-1 bg-white rounded-full shadow-[0_0_10px_2px_white] opacity-0 group-hover:opacity-100 animate-pulse"></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* FOOTER TEXT */}
      <div class="mt-20 text-gray-500 text-sm tracking-[0.5em] uppercase">
        Sferani aylantirish uchun kursor bilan suring
      </div>

      <style>{`
        .perspective-1000 {
          perspective: 2000px;
        }
        .preserve-3d {
          transform-style: preserve-3d;
        }
        @keyframes spin-slow {
          from { transform: rotateY(0deg); }
          to { transform: rotateY(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 25s linear infinite;
        }
        .animate-spin-slow:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
});