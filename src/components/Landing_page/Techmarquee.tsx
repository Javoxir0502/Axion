import { component$ } from '@builder.io/qwik';

export const TechMarquee = component$(() => {
  // Texnologiyalar ro'yxati
  const techs = [
    'React', 'Qwik', 'Next.js', 'Tailwind CSS', 'TypeScript', 
    'Node.js', 'Python', 'OpenAI', 'TensorFlow', 'PostgreSQL', 
    'Docker', 'AWS', 'Kubernetes', 'Three.js', 'Unity'
  ];

  return (
    <section class="relative w-full overflow-hidden bg-black py-24 md:py-32">
      {/* Fon uchun nozik aura nuri */}
      <div class="absolute inset-0 flex items-center justify-center opacity-30">
        <div class="h-[300px] w-full bg-blue-600/10 blur-[120px]"></div>
      </div>

      <div class="relative z-10">
        {/* Kichik sarlavha */}
        <div class="mb-12 flex justify-center px-6">
          <p class="text-center text-[12px] font-medium tracking-[0.4em] text-[#86868b] uppercase">
            Biz foydalanadigan zamonaviy steklar
          </p>
        </div>

        {/* ASOSIY KATTA LENTA */}
        <div class="relative flex overflow-hidden border-y border-white/5 bg-white/[0.02] py-12 md:py-16 backdrop-blur-sm">
          <div class="flex animate-marquee-fast whitespace-nowrap gap-16 md:gap-32 items-center">
            {/* Ikki marta aylantiramizki, uzilish bo'lmasin */}
            {[...techs, ...techs].map((tech, i) => (
              <span 
                key={i} 
                class="text-5xl md:text-8xl font-bold tracking-tighter text-[#1d1d1f] transition-all duration-500 hover:text-white hover:scale-110 cursor-default select-none"
                style={{ WebkitTextStroke: '1px rgba(255,255,255,0.1)' }}
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Chetlarini "fade" qilish uchun gradient maskalar */}
          <div class="absolute inset-y-0 left-0 w-32 md:w-64 bg-gradient-to-r from-black via-black/80 to-transparent z-20"></div>
          <div class="absolute inset-y-0 right-0 w-32 md:w-64 bg-gradient-to-l from-black via-black/80 to-transparent z-20"></div>
        </div>
      </div>

      <style>{`
        @keyframes marquee-fast {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee-fast {
          animation: marquee-fast 30s linear infinite;
        }
        
        /* Mobil qurilmalarda tezlikni biroz pasaytirish mumkin */
        @media (max-width: 768px) {
          .animate-marquee-fast {
            animation: marquee-fast 20s linear infinite;
          }
        }
      `}</style>
    </section>
  );
});