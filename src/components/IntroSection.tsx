export const IntroSection = () => {
  return (
    <section className="py-24 px-4 bg-background border-y border-border/10">
      <div className="max-w-4xl mx-auto text-center space-y-8">
        <h4 className="text-accent text-[10px] tracking-[0.4em] font-bold uppercase">
          BIENVENIDOS A DALI
        </h4>
        <h3 className="text-white text-3xl md:text-5xl font-serif italic leading-tight">
          TRANSFORMAMOS EL ARTE DEL BIENESTAR EN UNA EXPERIENCIA ÚNICA Y MEMORABLE.
        </h3>
        <p className="text-muted-foreground text-sm leading-relaxed max-w-2xl mx-auto font-sans font-light">
          En DALI, no solo te consentimos: te llevamos a un estado sublime de serenidad y belleza. Cada uno de nuestros servicios está pensado para cuidar tu cuerpo, revitalizar tu mente y elevar tu espíritu.
        </p>
        
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-12 text-left text-xs text-muted-foreground tracking-wide max-w-2xl mx-auto">
          <li className="flex items-center gap-3">
            <span className="text-accent">✦</span> Creamos momentos de relajación profunda.
          </li>
          <li className="flex items-center gap-3">
            <span className="text-accent">✦</span> Cada uno de nuestros servicios está personalizado.
          </li>
          <li className="flex items-center gap-3">
            <span className="text-accent">✦</span> Renovación total y equilibrio interior.
          </li>
          <li className="flex items-center gap-3">
            <span className="text-accent">✦</span> Utilizamos productos de la más alta calidad.
          </li>
        </ul>
      </div>
    </section>
  );
};
