import { Flower2, Sparkles, Zap } from "lucide-react";

const SERVICES = [
  {
    icon: Flower2,
    title: "MASAJES",
    description: "Relájate, modela tu figura y libera tensiones de forma sublime.",
  },
  {
    icon: Sparkles,
    title: "FACIALES",
    description: "Renueva tu piel con cuidados faciales personalizados y avanzados.",
  },
  {
    icon: Zap,
    title: "DEPILACIÓN",
    description: "Piel suave y libre de vello con nuestra tecnología láser de vanguardia.",
  },
];

export const ServiceOverview = () => {
  return (
    <section id="servicios" className="py-24 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-12">
        {SERVICES.map((service) => (
          <div key={service.title} className="group flex flex-col items-center text-center space-y-6">
            <div className="w-16 h-16 border border-accent/20 rounded-full flex items-center justify-center group-hover:bg-accent group-hover:text-background transition-all duration-500">
              <service.icon className="w-6 h-6 text-accent group-hover:text-background" />
            </div>
            <h5 className="text-white text-lg tracking-[0.3em] font-serif uppercase">
              {service.title}
            </h5>
            <p className="text-muted-foreground text-sm font-sans font-light leading-relaxed">
              {service.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};
