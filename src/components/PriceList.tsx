const CATEGORIES = [
  {
    title: "DEPILACIÓN LÁSER",
    items: [
      { name: "ÁREAS EN ROSTRO", price: "$ 500" },
      { name: "OTRAS ÁREAS CHICAS", price: "$ 500" },
      { name: "AXILAS (1 SESIÓN)", price: "$ 500" },
      { name: "AXILAS (8 SESIONES)", price: "$ 4,800" },
      { name: "BARBA (1 SESIÓN)", price: "$ 600" },
      { name: "MEDIO ROSTRO (1 SESIÓN)", price: "$ 1,000" },
    ],
  },
  {
    title: "FACIALES",
    items: [
      { name: "DERMAPLANING", price: "$ 300" },
      { name: "LIMPIEZA FACIAL", price: "$ 550" },
      { name: "LIMPIEZA HIDRATANTE", price: "$ 700" },
      { name: "HYDRAFACIAL", price: "$ 700" },
      { name: "DERMAPEN", price: "$ 1,400" },
    ],
  },
  {
    title: "MASAJES",
    items: [
      { name: "PRESOTERAPIA", price: "$ 350" },
      { name: "MASAJE RELAJANTE", price: "$ 700" },
      { name: "MASAJE LINFÁTICO", price: "$ 700" },
      { name: "MADEROTERAPIA (10 SESIONES)", price: "$ 4,500" },
    ],
  },
];

export const PriceList = () => {
  return (
    <section id="precios" className="py-24 px-4 bg-background">
      <div className="max-w-7xl mx-auto space-y-24">
        <div className="text-center">
          <h4 className="text-accent text-[10px] tracking-[0.4em] font-bold uppercase mb-4">
            CATEGORÍAS
          </h4>
          <h3 className="text-white text-3xl font-serif">MENÚ DE SERVICIOS</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16">
          {CATEGORIES.map((category) => (
            <div key={category.title} className="space-y-10">
              <h5 className="text-accent text-[10px] tracking-[0.3em] font-bold border-b border-accent/20 pb-4 uppercase">
                {category.title}
              </h5>
              
              <div className="space-y-6">
                {category.items.map((item) => (
                  <div key={item.name} className="flex items-end justify-between group">
                    <span className="text-white text-[11px] md:text-xs tracking-wider uppercase font-sans font-light">
                      {item.name}
                    </span>
                    <div className="flex-grow mx-4 border-b border-dotted border-white/20 mb-1.5 opacity-50"></div>
                    <span className="text-accent font-bold text-xs tracking-widest whitespace-nowrap">
                      {item.price}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
