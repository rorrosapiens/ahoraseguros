import { useEffect, useRef } from "react";

interface Insurer {
  name: string;
  logo: string;
  url: string;
}

const insurers: Insurer[] = [
  { name: "GNP", logo: "/logos/gnp.png", url: "https://www.gnp.com.mx" },
  { name: "Mapfre", logo: "/logos/mapfre.jpg", url: "https://www.mapfre.com.mx" },
  { name: "AXA", logo: "/logos/axa.png", url: "https://www.axa.mx" },
  { name: "Qualitas", logo: "/logos/qualitas.png", url: "https://www.qualitas.com.mx" },
  { name: "Banorte", logo: "/logos/banorte.png", url: "https://seguros.banorte.com" },
  { name: "Plan Seguro", logo: "/logos/planseguro.jpg", url: "https://www.planseguro.com.mx" },
];

export default function InsurersCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    let animationId: number;
    let scrollPosition = 0;
    const scrollSpeed = 0.5;

    const animate = () => {
      scrollPosition += scrollSpeed;
      
      if (scrollContainer.scrollWidth && scrollPosition >= scrollContainer.scrollWidth / 2) {
        scrollPosition = 0;
      }
      
      scrollContainer.scrollLeft = scrollPosition;
      animationId = requestAnimationFrame(animate);
    };

    animationId = requestAnimationFrame(animate);

    return () => {
      if (animationId) {
        cancelAnimationFrame(animationId);
      }
    };
  }, []);

  // Duplicar los logos para crear efecto infinito
  const duplicatedInsurers = [...insurers, ...insurers, ...insurers];

  return (
    <section className="py-16 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-[5%] mb-8">
        <h2 className="text-3xl md:text-4xl font-black text-foreground text-center">
          Nuestras Aseguradoras
        </h2>
        <p className="text-center text-muted-foreground mt-3 text-lg">
          Trabajamos con las mejores compañías de seguros en México
        </p>
      </div>

      <div 
        ref={scrollRef}
        className="flex gap-12 overflow-x-hidden whitespace-nowrap"
        style={{ scrollBehavior: 'auto' }}
      >
        {duplicatedInsurers.map((insurer, index) => (
          <a
            key={`${insurer.name}-${index}`}
            href={insurer.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center flex-shrink-0 w-48 h-24 transition-all duration-300 grayscale hover:grayscale-0 opacity-60 hover:opacity-100 hover:scale-110"
          >
            <img
              src={insurer.logo}
              alt={insurer.name}
              className="max-w-full max-h-full object-contain"
            />
          </a>
        ))}
      </div>
    </section>
  );
}
