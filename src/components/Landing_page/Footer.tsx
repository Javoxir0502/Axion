import { component$ } from '@builder.io/qwik';

export const Footer = component$(() => {
  const currentYear = new Date().getFullYear();

  const footerSections = [
    {
      title: 'Xizmatlar',
      links: [
        { label: 'Telegram bot', href: '/telegram' },
        { label: 'AI yechimlar', href: '/ai' },
        { label: 'AR texnologiyalar', href: '/ar' },
        { label: 'Web saytlar', href: '/web' },
        { label: 'Raqamlashtirish', href: '/digital' },
      ],
    },
    {
      title: 'Kompaniya',
      links: [
        { label: 'Biz haqimizda', href: '/about' },
        { label: 'Karyera', href: '/jobs' },
        { label: 'Yangiliklar', href: '/news' },
        { label: 'Aloqa', href: '/contact' },
      ],
    },
    {
      title: 'Bog\'lanish',
      links: [
        { label: '+998 90 123 45 67', href: 'tel:+998901234567' },
        { label: 'info@axion.uz', href: 'mailto:info@axion.uz' },
        { label: 'Telegram', href: 'https://t.me/axion' },
        { label: 'Instagram', href: 'https://instagram.com/axion' },
      ],
    },
  ];

  return (
    <footer class="w-full bg-[#1d1d1f] py-16 text-[#f5f5f7]">
      {/* max-w olib tashlandi, w-full va kengroq padding qo'shildi */}
      <div class="mx-auto w-full px-6 md:px-12 lg:px-20">
        
        {/* Brend nomi va Top Border */}
        <div class="mb-12 border-b border-white/10 pb-6">
          <a href="/" class="text-2xl font-semibold tracking-tight text-white hover:opacity-80 transition-opacity">
            Axion
          </a>
        </div>

        {/* Ustunlar - Ekran bo'ylab yoyilgan (Between) */}
        <div class="grid grid-cols-2 gap-10 sm:grid-cols-3 md:flex md:justify-between lg:gap-20">
          {footerSections.map((section) => (
            <div key={section.title} class="min-w-[150px]">
              <h3 class="mb-5 text-[12px] font-semibold text-white uppercase tracking-widest">
                {section.title}
              </h3>
              <ul class="flex flex-col gap-3">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      class="text-[13px] text-[#86868b] transition-colors hover:text-white hover:underline decoration-white/20 underline-offset-4"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Manzil bo'limi */}
          <div class="min-w-[200px]">
            <h3 class="mb-5 text-[12px] font-semibold text-white uppercase tracking-widest">
              Manzil
            </h3>
            <p class="text-[13px] leading-relaxed text-[#86868b]">
              Toshkent shahri,<br />
              Yunusobod tumani,<br />
              Axion IT Innovatsiya Markazi.
            </p>
          </div>
        </div>

        {/* Pastki qism: Legal & Copyright */}
        <div class="mt-20 border-t border-white/10 pt-8">
          <div class="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div class="flex flex-col gap-2">
              <p class="text-[12px] text-[#86868b]">
                Copyright © {currentYear} Axion IT Service. Barcha huquqlar himoyalangan.
              </p>
            </div>
            
            <div class="flex flex-wrap gap-x-8 gap-y-3">
              <a href="/privacy" class="text-[12px] text-[#86868b] hover:text-white transition-colors">Maxfiylik siyosati</a>
              <a href="/terms" class="text-[12px] text-[#86868b] hover:text-white transition-colors">Foydalanish shartlari</a>
              <a href="#" class="text-[12px] text-[#86868b] hover:text-white transition-colors">O'zbekiston</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
});