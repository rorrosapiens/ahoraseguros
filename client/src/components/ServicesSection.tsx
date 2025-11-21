import { ArrowUpRight } from "lucide-react";
import { toast } from "sonner";

interface ServiceCard {
  title: string;
  description: string;
  image: string;
  large?: boolean;
  bgColor?: string;
}

const services: ServiceCard[] = [
  {
    title: "Seguro de Automóviles",
    description: "Protege tu vehículo con las mejores coberturas del mercado. Robo total, daños materiales y responsabilidad civil.",
    image: "/car-insurance.jpg",
    large: true,
    bgColor: "bg-primary"
  },
  {
    title: "Gastos Médicos",
    description: "Cobertura médica integral para ti y tu familia.",
    image: "/medical-insurance.jpg"
  },
  {
    title: "Ahorro para el Retiro",
    description: "Planifica tu futuro con opciones deducibles y no deducibles.",
    image: "/retirement.png"
  },
  {
    title: "Ahorro Educación",
    description: "Asegura el futuro académico de tus hijos con planes de ahorro especializados.",
    image: "",
    bgColor: "bg-muted"
  },
  {
    title: "Seguros Empresariales",
    description: "Protección integral para tu negocio y empleados.",
    image: "",
    bgColor: "bg-accent"
  }
];

export default function ServicesSection() {
  const handleCardClick = () => {
    toast.info("Cotiza este seguro usando el formulario arriba");
  };

  return (
    <section className="py-20 px-[5%] max-w-7xl mx-auto">
      <h2 className="text-4xl md:text-5xl font-black text-foreground mb-12">
        ¿Por qué nosotros?
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 auto-rows-[300px]">
        {services.map((service, index) => (
          <div
            key={index}
            onClick={handleCardClick}
            className={`
              ${service.large ? "md:col-span-2" : "md:col-span-1"}
              ${service.bgColor || "bg-white"}
              ${service.large ? "text-white" : "text-foreground"}
              rounded-3xl p-8 relative overflow-hidden cursor-pointer
              transition-transform duration-300 hover:scale-[1.02]
              flex flex-col justify-end
              group
            `}
          >
            {/* Imagen de fondo */}
            {service.image && (
              <div className="absolute inset-0 opacity-20 group-hover:opacity-30 transition-opacity duration-500">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
            )}

            {/* Icono de flecha */}
            <div className="absolute top-8 right-8 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 -translate-y-2 group-hover:translate-x-0 group-hover:translate-y-0">
              <ArrowUpRight className="w-8 h-8" />
            </div>

            {/* Contenido */}
            <div className="relative z-10">
              <h3 className="text-3xl font-black mb-3">
                {service.title}
              </h3>
              <p className={`text-base ${service.large ? "opacity-90" : "opacity-70"}`}>
                {service.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
