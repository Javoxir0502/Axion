import { component$, useVisibleTask$, useSignal } from '@builder.io/qwik';

export const SuperAuraCursor = component$(() => {
  const cursorRef = useSignal<HTMLElement>();
  const waveContainerRef = useSignal<HTMLElement>();

  useVisibleTask$(({ cleanup }) => {
    const cursor = cursorRef.value;
    const waveContainer = waveContainerRef.value;
    
    // 1. HARAKAT VA YULDUZLAR (PARTICLES)
    const createStar = (x: number, y: number) => {
      const star = document.createElement('div');
      star.className = 'star-particle';
      const size = Math.random() * 4 + 1;
      star.style.width = `${size}px`;
      star.style.height = `${size}px`;
      star.style.left = `${x}px`;
      star.style.top = `${y}px`;
      
      const destinationX = x + (Math.random() - 0.5) * 50;
      const destinationY = y + (Math.random() - 0.5) * 50;
      
      document.body.appendChild(star);
      
      const anim = star.animate([
        { transform: 'translate(0, 0) scale(1)', opacity: 1 },
        { transform: `translate(${destinationX - x}px, ${destinationY - y}px) scale(0)`, opacity: 0 }
      ], { duration: 800, easing: 'ease-out' });

      anim.onfinish = () => star.remove();
    };

    const moveCursor = (e: MouseEvent) => {
      if (cursor) {
        // Asosiy kursor harakati
        cursor.animate({
          left: `${e.clientX}px`,
          top: `${e.clientY}px`
        }, { duration: 400, fill: "forwards" });
        
        // Harakat davomida yulduzchalar sochish
        if (Math.random() > 0.8) createStar(e.clientX, e.clientY);
      }
    };

    // 2. BOSILGANDA TO'LQIN (SHOCKWAVE)
    const handleMouseDown = (e: MouseEvent) => {
      if (!waveContainer) return;
      const wave = document.createElement('div');
      wave.className = 'cursor-wave';
      wave.style.left = `${e.clientX}px`;
      wave.style.top = `${e.clientY}px`;
      waveContainer.appendChild(wave);
      
      wave.addEventListener('animationend', () => wave.remove());
    };

    // 3. HOVER EFFEKTINI TEKSHIRISH
    const handleOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest('a, button, .group')) {
        cursor?.classList.add('is-hovering');
      } else {
        cursor?.classList.remove('is-hovering');
      }
    };

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseover', handleOver);

    cleanup(() => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseover', handleOver);
    });
  });

  return (
    <>
      {/* Shockwave konteyneri */}
      <div ref={waveContainerRef} class="pointer-events-none fixed inset-0 z-[10001]"></div>

      {/* Asosiy Aura Kursor */}
      <div
        ref={cursorRef}
        class="pointer-events-none fixed left-0 top-0 z-[10000] hidden -translate-x-1/2 -translate-y-1/2 items-center justify-center md:flex"
      >
        {/* Tashqi Aura halqasi */}
        <div class="cursor-ring absolute h-12 w-12 rounded-full border border-blue-500/40 bg-blue-500/5 shadow-[0_0_20px_rgba(59,130,246,0.3)] backdrop-blur-[2px] transition-all duration-300"></div>
        
        {/* Ichki yadro (Little Star) */}
        <div class="h-1.5 w-1.5 rounded-full bg-white shadow-[0_0_15px_3px_white]"></div>
      </div>

      <style>{`
        /* Yulduz zarralari */
        .star-particle {
          position: fixed;
          pointer-events: none;
          background: white;
          border-radius: 50%;
          z-index: 9999;
          shadow: 0 0 10px white;
        }

        /* Shockwave to'lqini */
        .cursor-wave {
          position: fixed;
          pointer-events: none;
          border: 2px solid rgba(59, 130, 246, 0.5);
          border-radius: 50%;
          transform: translate(-50%, -50%);
          z-index: 10001;
          animation: wave-animation 0.6s ease-out forwards;
        }

        @keyframes wave-animation {
          0% { width: 0; height: 0; opacity: 1; border-width: 4px; }
          100% { width: 150px; height: 150px; opacity: 0; border-width: 1px; }
        }

        /* Hover bo'lganda Aura holati */
        .is-hovering .cursor-ring {
          width: 90px;
          height: 90px;
          background-color: rgba(59, 130, 246, 0.15);
          border-color: rgba(255, 255, 255, 0.4);
          box-shadow: 0 0 40px rgba(59, 130, 246, 0.5);
        }

        body { cursor: none !important; }
        a, button { cursor: none !important; }
      `}</style>
    </>
  );
});