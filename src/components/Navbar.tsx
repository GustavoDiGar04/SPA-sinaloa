"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "INICIO", href: "/" },
  { label: "SERVICIOS", href: "#servicios" },
  { label: "PRECIOS", href: "#precios" },
  { label: "PREGUNTAS FRECUENTES", href: "#faq" },
];

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        scrolled
          ? "bg-background/80 backdrop-blur-md border-b border-border shadow-lg"
          : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
        <Link href="/" className="relative w-32 h-12">
          <Image
            src="/images/logo.png"
            alt="DALI Logo"
            fill
            className="object-contain"
            priority
          />
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-xs tracking-widest hover:text-accent transition-colors font-sans"
            >
              {link.label}
            </Link>
          ))}
          <button className="bg-white text-background px-6 py-2.5 text-xs tracking-widest font-bold hover:bg-accent hover:text-white transition-all uppercase">
            CONTACTO
          </button>
        </div>

        {/* Mobile menu icon (minimal) */}
        <button className="md:hidden p-2">
          <div className="w-6 h-0.5 bg-foreground mb-1"></div>
          <div className="w-6 h-0.5 bg-foreground"></div>
        </button>
      </div>
    </nav>
  );
};
