import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

const NAV_LINKS = [
  { name: "Home", href: "/" },
  { name: "Portfolio", href: "/portfolio" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Contact", href: "/contact" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  const isHomePage = location === "/";
  const useTransparentNav = isHomePage && !isScrolled && !mobileMenuOpen;

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out",
          useTransparentNav 
            ? "py-6 bg-transparent text-white" 
            : "py-4 glass-nav text-foreground"
        )}
      >
        <div className="container mx-auto px-4 md:px-8 flex items-center justify-between">
          <Link
            href="/"
            className="relative z-50 flex items-center gap-3"
          >
            <img
              src="/logo-icon.png"
              alt="Prakruthi Design Solutions"
              className={`h-12 w-auto transition-all duration-300 ${useTransparentNav ? "brightness-0 invert" : ""}`}
            />
            <div className="leading-tight">
              <p className={`font-serif text-lg font-semibold tracking-wide transition-colors duration-300 ${useTransparentNav ? "text-white" : "text-foreground"}`}>
                Prakruthi
              </p>
              <p className={`font-sans text-[10px] tracking-[0.16em] uppercase transition-colors duration-300 ${useTransparentNav ? "text-white/70" : "text-muted-foreground"}`}>
                Design Solutions
              </p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-primary relative group",
                  location === link.href ? (useTransparentNav ? "text-white" : "text-primary") : (useTransparentNav ? "text-white/80" : "text-foreground/70")
                )}
              >
                {link.name}
                {location === link.href && (
                  <motion.div 
                    layoutId="underline" 
                    className="absolute -bottom-1 left-0 right-0 h-[1px] bg-current" 
                  />
                )}
              </Link>
            ))}
            <Link 
              href="/contact" 
              className={cn(
                "px-5 py-2 text-sm font-medium transition-all duration-300 border rounded-sm",
                useTransparentNav 
                  ? "border-white/50 text-white hover:bg-white hover:text-black" 
                  : "border-primary text-primary hover:bg-primary hover:text-primary-foreground"
              )}
            >
              Consult Us
            </Link>
          </nav>

          {/* Mobile Toggle */}
          <button
            className="md:hidden relative z-50 p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <X className={cn("w-6 h-6", useTransparentNav ? "text-white" : "text-foreground")} />
            ) : (
              <Menu className={cn("w-6 h-6", useTransparentNav ? "text-white" : "text-foreground")} />
            )}
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-background pt-24 px-6 pb-6 flex flex-col md:hidden"
          >
            <nav className="flex flex-col gap-6 text-center mt-10">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className={cn(
                    "font-serif text-2xl transition-colors",
                    location === link.href ? "text-primary italic" : "text-foreground"
                  )}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                href="/contact"
                className="mt-6 mx-auto w-full max-w-[200px] px-6 py-3 bg-primary text-primary-foreground rounded-sm font-medium"
              >
                Get Free Consultation
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
