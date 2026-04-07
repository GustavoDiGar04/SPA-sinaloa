import Image from "next/image";
import Link from "next/link";

export const Footer = () => {
  return (
    <footer className="bg-[#0F0805] text-white py-16 px-4 border-t border-border/50">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
        <div className="flex flex-col items-center md:items-start text-center md:text-left gap-4 max-w-sm">
          <div className="relative w-40 h-16">
            <Image
              src="/images/logo.png"
              alt="DALI Logo"
              fill
              className="object-contain"
            />
          </div>
          <p className="text-muted-foreground text-sm leading-relaxed mt-4 italic">
            &ldquo;En DALI, no solo te consentimos: te llevamos a un estado sublime de serenidad y belleza.&rdquo;
          </p>
        </div>

        <div className="flex gap-12">
          <div className="flex flex-col gap-4">
            <h4 className="text-accent text-[10px] tracking-widest font-bold uppercase">MENÚ</h4>
            <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
              <li><Link href="/" className="hover:text-accent transition-colors">Inicio</Link></li>
              <li><Link href="#servicios" className="hover:text-accent transition-colors">Servicios</Link></li>
              <li><Link href="#precios" className="hover:text-accent transition-colors">Precios</Link></li>
              <li><Link href="#faq" className="hover:text-accent transition-colors">FAQ</Link></li>
            </ul>
          </div>
          <div className="flex flex-col gap-4">
            <h4 className="text-accent text-[10px] tracking-widest font-bold uppercase">LEGAL</h4>
            <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-accent transition-colors">Aviso de Privacidad</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Términos y Condiciones</a></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-border/20 text-center text-[10px] text-muted-foreground tracking-widest uppercase">
        © {new Date().getFullYear()} DALI - REGENERACIÓN CELULAR Y BIENESTAR. TODOS LOS DERECHOS RESERVADOS.
      </div>
    </footer>
  );
};
