import { component$, useSignal, $ } from '@builder.io/qwik';

export const Navbar = component$(() => {
  const isMenuOpen = useSignal(false);

  const toggleMenu = $(() => {
    isMenuOpen.value = !isMenuOpen.value;
    if (isMenuOpen.value) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  });

  // Siz aytgan yangi yo'nalishlar bo'yicha linklar
  const navLinks = [
    { name: 'AI Yechimlar', href: '/ai' },
    { name: 'Telegram Bot', href: '/telegram' },
    { name: 'AR Texnologiyalar', href: '/ar' },
    { name: 'Web Dasturlash', href: '/web' },
    { name: 'Kiberxavfsizlik', href: '/security' },
  ];

  return (
    <nav class="fixed top-0 left-0 z-[1000] w-full border-b border-white/5 bg-black/60 backdrop-blur-xl transition-all duration-500">
      
      {/* NAVBARDAGI NOZIK AURA NURI */}
      <div class="absolute inset-0 overflow-hidden pointer-events-none">
        <div class="absolute -top-[50%] left-1/2 h-[100px] w-[300px] -translate-x-1/2 bg-blue-500/20 blur-[60px]"></div>
      </div>

      <div class="relative mx-auto flex h-[52px] w-full items-center justify-between px-6 md:px-12 lg:px-20">
        
        {/* 1. Logo - Aura Glow bilan */}
        <div class="flex flex-1 items-center justify-start">
          <a 
            href="/" 
            class="group relative text-[20px] font-bold tracking-tighter text-white"
          >
            <span class="relative z-10">Axion</span>
            <span class="absolute -inset-2 bg-blue-500/0 blur-lg transition-all duration-500 group-hover:bg-blue-500/40"></span>
          </a>
        </div>

        {/* 2. Desktop Links - Markaziy Aura Line */}
        <div class="hidden items-center justify-center gap-x-10 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              class="relative text-[12px] font-medium tracking-wide text-white/70 transition-all duration-300 hover:text-white"
            >
              <span class="relative z-10">{link.name}</span>
              {/* Link ostidagi nuqtaviy aura chizig'i */}
              <span class="absolute -bottom-1 left-1/2 h-[1px] w-0 -translate-x-1/2 bg-blue-500 transition-all duration-300 group-hover:w-full shadow-[0_0_8px_#3b82f6]"></span>
            </a>
          ))}
        </div>

        {/* 3. Right Section - Premium Button */}
        <div class="flex flex-1 items-center justify-end gap-6">
          <a
            href="/contact"
            class="group relative hidden md:inline-block overflow-hidden rounded-full bg-white px-5 py-1.5 text-[12px] font-bold text-black transition-all duration-300 hover:scale-105 active:scale-95"
          >
            <span class="relative z-10">Bog'lanish</span>
            <div class="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-black/10 to-transparent transition-transform duration-500 group-hover:translate-x-full"></div>
          </a>

          {/* Hamburger Icon - Aura Style */}
          <button
            type="button"
            class="relative flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
            onClick$={toggleMenu}
            aria-label="Menyu"
          >
            <div 
              class={[
                "h-[1.5px] w-5 bg-white transition-all duration-500 shadow-[0_0_8px_rgba(255,255,255,0.5)]",
                isMenuOpen.value ? "translate-y-[4px] rotate-45" : ""
              ]} 
            />
            <div 
              class={[
                "h-[1.5px] w-5 bg-white transition-all duration-500 shadow-[0_0_8px_rgba(255,255,255,0.5)]",
                isMenuOpen.value ? "-translate-y-[4px] -rotate-45" : ""
              ]} 
            />
          </button>
        </div>
      </div>

      {/* MOBILE MENU OVERLAY - AURA EFFECT */}
      <div
        class={[
          "fixed inset-x-0 top-[52px] z-[999] h-screen w-full bg-black/95 backdrop-blur-2xl transition-all duration-700 md:hidden",
          isMenuOpen.value ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0"
        ]}
      >
        {/* Mobil menyu ichidagi aura */}
        <div class="absolute top-1/4 left-1/2 h-[300px] w-[300px] -translate-x-1/2 rounded-full bg-blue-600/10 blur-[100px]"></div>

        <ul class="relative z-10 flex flex-col items-center gap-8 pt-20">
          {navLinks.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                class="text-4xl font-bold tracking-tighter text-white transition-all hover:text-blue-500"
                onClick$={toggleMenu}
              >
                {link.name}
              </a>
            </li>
          ))}
          <li class="mt-10">
             <a
              href="/contact"
              class="rounded-full border border-blue-500/50 bg-blue-500/10 px-10 py-4 text-xl font-bold text-blue-400 backdrop-blur-md"
              onClick$={toggleMenu}
            >
              Loyiha boshlash
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
});