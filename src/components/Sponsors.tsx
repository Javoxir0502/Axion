import { component$ } from '@builder.io/qwik';

export const Sponsors = component$(() => {
  // Hamkorlar ro'yxati (Bularni o'z logotiplaringizga almashtirishingiz mumkin)
  const partners = [
    'Microsoft', 'Google', 'Amazon', 'Meta', 'Intel', 'Oracle', 'NVIDIA', 'Apple'
  ];

  return (
    <section class="w-full bg-black py-20 overflow-hidden border-b border-white/5">
      <div class="mx-auto max-w-[1024px] px-6 mb-10">
        <p class="text-center text-sm font-medium tracking-[0.2em] text-[#86868b] uppercase">
          Dunyo bo'ylab yetakchi kompaniyalar ishonchi
        </p>
      </div>

      {/* Cheksiz harakatlanuvchi lenta */}
      <div class="relative flex overflow-hidden">
        <div class="flex animate-marquee whitespace-nowrap gap-16 md:gap-32">
          {/* Birinchi qator logotiplar */}
          {partners.map((item) => (
            <span 
              key={item} 
              class="text-2xl md:text-4xl font-bold text-[#424245] transition-colors hover:text-[#f5f5f7] cursor-default grayscale"
            >
              {item}
            </span>
          ))}
          {/* Takroriy qator (cheksiz effekt yaratish uchun) */}
          {partners.map((item) => (
            <span 
              key={`${item}-clone`} 
              class="text-2xl md:text-4xl font-bold text-[#424245] transition-colors hover:text-[#f5f5f7] cursor-default grayscale"
            >
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* Lenta qirralarini yumshoq qilish uchun gradient maska */}
      <style>{`
        .animate-marquee {
          display: flex;
          width: max-content;
          animation: marquee 30s linear infinite;
        }

        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }

        section::before,
        section::after {
          content: "";
          position: absolute;
          top: 0;
          width: 150px;
          height: 100%;
          z-index: 2;
        }

        section::before {
          left: 0;
          background: linear-gradient(to right, black, transparent);
        }

        section::after {
          right: 0;
          background: linear-gradient(to left, black, transparent);
        }
      `}</style>
    </section>
  );
});