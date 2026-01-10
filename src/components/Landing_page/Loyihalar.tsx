/* eslint-disable qwik/jsx-img */
import { component$ } from '@builder.io/qwik';

export const Loyihalar = component$(() => {
    const projects = [
        { name: 'AI Platform', img: 'https://cdn2.iconfinder.com/data/icons/ai-technologies-elasto-font-next/16/AI_--17-1024.png', color: 'bg-blue-500', tech: 'Machine Learning' },
        { name: 'Fintech App', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/Fintech_icon.svg/2048px-Fintech_icon.svg.png', color: 'bg-purple-500', tech: 'Banking UI' },
        { name: 'AR Vision', img: 'https://cdn.iconfinder.com/data/icons/augmented-reality-virtual-reality-technology/64/vr-05-1024.png', color: 'bg-cyan-500', tech: 'Augmented Reality' },
        { name: 'Telegram Bot', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/Fintech_icon.svg/2048px-Fintech_icon.svg.png', color: 'bg-purple-500', tech: 'Banking UI' },
    ];

    return (
        <section class="relative w-full overflow-hidden bg-black py-32">
            <div class="mb-16 px-6 text-center">
                <h2 class="text-4xl font-bold tracking-tighter text-white md:text-6xl">
                    Saralangan <span class="text-blue-500">Loyihalar</span>
                </h2>
            </div>

            <div class="relative flex overflow-hidden py-24">
                <div class="flex animate-marquee-slow whitespace-nowrap gap-10 items-center px-10">
                    {[...projects, ...projects].map((project, i) => (
                        <div
                            key={i}
                            class="group relative h-[450px] w-[320px] shrink-0 rounded-[40px] transition-all duration-700 hover:-translate-y-6"
                        >
                            {/* --- STAR AURA (Kartochka orqasidagi yulduzli nur) --- */}
                            <div class="absolute inset-0 -z-10 scale-75 opacity-0 blur-[60px] transition-all duration-1000 group-hover:scale-150 group-hover:opacity-100">
                                {/* Asosiy yorug'lik */}
                                <div class={`absolute inset-0 rounded-full ${project.color} opacity-40`}></div>

                                {/* Yulduzsimon uchqunlar (Little Stars) */}
                                <div class="absolute top-0 left-1/4 h-2 w-2 rounded-full bg-white shadow-[0_0_20px_4px_white] animate-pulse"></div>
                                <div class="absolute bottom-1/4 right-0 h-1.5 w-1.5 rounded-full bg-white shadow-[0_0_15px_3px_white] animate-pulse delay-300"></div>
                                <div class="absolute top-3/4 left-10 h-1 w-1 rounded-full bg-white shadow-[0_0_10px_2px_white] animate-pulse delay-700"></div>
                            </div>

                            {/* KARTОCHKA ASOSI */}
                            <div class="relative h-full w-full overflow-hidden rounded-[32px] border border-white/10 bg-[#0d0d0d]">
                                {/* Loyiha Rasmi */}
                                <div class="h-3/5 w-full overflow-hidden">
                                    <img
                                        src={project.img}
                                        alt={project.name}
                                        class="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-110"
                                    />
                                </div>

                                {/* Ma'lumotlar qismi */}
                                <div class="flex h-2/5 w-full flex-col justify-between p-8 bg-gradient-to-b from-transparent to-black/80">
                                    <div>
                                        <span class="text-[10px] font-bold uppercase tracking-[0.2em] text-blue-500">
                                            {project.tech}
                                        </span>
                                        <h3 class="mt-2 text-2xl font-bold text-white">
                                            {project.name}
                                        </h3>
                                    </div>

                                    <div class="flex items-center gap-2 text-sm font-medium text-white/50 transition-all group-hover:text-white">
                                        Batafsil ko'rish
                                        <svg viewBox="0 0 24 24" class="h-4 w-4 fill-none stroke-current stroke-2 transition-transform group-hover:translate-x-1">
                                            <path d="M5 12h14M12 5l7 7-7 7" />
                                        </svg>
                                    </div>
                                </div>

                                {/* Glass effect overlay */}
                                <div class="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent pointer-events-none"></div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Yon tomonlarni xiralashtirish */}
                <div class="absolute inset-y-0 left-0 w-40 bg-gradient-to-r from-black via-black/50 to-transparent z-20"></div>
                <div class="absolute inset-y-0 right-0 w-40 bg-gradient-to-l from-black via-black/50 to-transparent z-20"></div>
            </div>

            <style>{`
        @keyframes marquee-slow {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee-slow {
          animation: marquee-slow 40s linear infinite;
        }
        .animate-marquee-slow:hover {
          animation-play-state: paused;
        }
      `}</style>
        </section>
    );
});