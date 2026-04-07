import { Facebook, Instagram, Mail, Phone } from "lucide-react";

export const TopBar = () => {
  return (
    <div className="bg-background border-b border-border py-2 px-4 text-[10px] md:text-xs">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex items-center gap-6">
          <a href="mailto:sublimespamx@gmail.com" className="flex items-center gap-2 hover:text-accent transition-colors">
            <Mail className="w-3 h-3" />
            <span className="hidden sm:inline">sublimespamx@gmail.com</span>
          </a>
          <a href="tel:+526675028042" className="flex items-center gap-2 hover:text-accent transition-colors">
            <Phone className="w-3 h-3" />
            <span>(667) 502 8042</span>
          </a>
        </div>
        <div className="flex items-center gap-4">
          <a href="#" className="hover:text-accent transition-colors">
            <Facebook className="w-4 h-4" />
          </a>
          <a href="#" className="hover:text-accent transition-colors">
            <Instagram className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
};
