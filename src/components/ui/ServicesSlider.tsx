import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "wouter";

const SERVICES = [
  {
    id: 1,
    title: "Designing",
    subtitle: "Conceptual & Creative",
    description: "From mood boards to master plans, we craft comprehensive design concepts that bring your vision to life with precision and artistry.",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&q=80&w=1400",
    accent: "#2d6a4f",
  },
  {
    id: 2,
    title: "Construction",
    subtitle: "Built to Perfection",
    description: "End-to-end construction management ensuring every structural element is executed with premium quality materials and expert craftsmanship.",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=1400",
    accent: "#a0522d",
  },
  {
    id: 3,
    title: "Interiors",
    subtitle: "Spaces That Inspire",
    description: "Complete interior transformations — from furniture selection and spatial planning to lighting design and finishing touches.",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=1400",
    accent: "#2d6a4f",
  },
  {
    id: 4,
    title: "Consultation",
    subtitle: "Expert Guidance",
    description: "One-on-one sessions with our senior designers to plan your space, define your style, and map the ideal design roadmap for your project.",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=1400",
    accent: "#a0522d",
  },
  {
    id: 5,
    title: "Beautification",
    subtitle: "Elevate Every Detail",
    description: "Aesthetic enhancements, décor layering, and finishing treatments that transform any existing space into a polished, magazine-worthy environment.",
    image: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&q=80&w=1400",
    accent: "#2d6a4f",
  },
  {
    id: 6,
    title: "Fabrication",
    subtitle: "Custom Craftsmanship",
    description: "Bespoke furniture, cabinetry, and architectural elements — all handcrafted to your exact specifications using the finest materials available.",
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&q=80&w=1400",
    accent: "#a0522d",
  },
];

export function ServicesSlider() {
  const [current, setCurrent] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startAutoPlay = () => {
    intervalRef.current = setInterval(() => {
      setCurrent((prev) => (prev + 1) % SERVICES.length);
    }, 4000);
  };

  useEffect(() => {
    if (isAutoPlaying) startAutoPlay();
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isAutoPlaying]);

  const goTo = (index: number) => {
    setCurrent(index);
    setIsAutoPlaying(false);
    if (intervalRef.current) clearInterval(intervalRef.current);
    setTimeout(() => setIsAutoPlaying(true), 6000);
  };

  const prev = () => goTo((current - 1 + SERVICES.length) % SERVICES.length);
  const next = () => goTo((current + 1) % SERVICES.length);

  const service = SERVICES[current];

  return (
    <section className="relative w-full overflow-hidden bg-foreground" style={{ minHeight: "560px" }}>
      {/* Background image with AnimatePresence */}
      <AnimatePresence mode="wait">
        <motion.div
          key={service.id}
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <img
            src={service.image}
            alt={service.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60" />
        </motion.div>
      </AnimatePresence>

      {/* Sidebar tabs on the right */}
      <div className="absolute right-0 top-0 bottom-0 hidden lg:flex flex-col z-20">
        {SERVICES.map((s, i) => (
          <button
            key={s.id}
            onClick={() => goTo(i)}
            className={`flex-1 px-6 border-l-2 transition-all duration-300 text-left flex flex-col justify-center min-w-[160px] ${
              i === current
                ? "border-[#2d6a4f] bg-white/10 backdrop-blur-sm"
                : "border-white/10 hover:bg-white/5 hover:border-white/30"
            }`}
          >
            <span
              className={`font-medium text-sm tracking-wide transition-colors duration-300 ${
                i === current ? "text-[#7ec8a0]" : "text-white/60"
              }`}
            >
              {String(i + 1).padStart(2, "0")}
            </span>
            <span
              className={`font-serif text-base mt-1 transition-colors duration-300 ${
                i === current ? "text-white" : "text-white/50"
              }`}
            >
              {s.title}
            </span>
          </button>
        ))}
      </div>

      {/* Main content */}
      <div className="relative z-10 flex flex-col justify-center h-full px-8 md:px-16 lg:pr-52 py-24" style={{ minHeight: "560px" }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={service.id}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="max-w-lg"
          >
            <span className="text-[#7ec8a0] font-medium tracking-[0.2em] uppercase text-xs mb-4 block">
              {service.subtitle}
            </span>
            <h2 className="font-serif text-5xl md:text-6xl text-white mb-6 leading-tight">
              {service.title}
            </h2>
            <p className="text-white/75 text-lg leading-relaxed mb-10">
              {service.description}
            </p>
            <Link href="/services">
              <span className="inline-flex items-center gap-3 text-white border border-white/40 hover:border-[#7ec8a0] hover:text-[#7ec8a0] px-6 py-3 text-sm font-medium tracking-wide transition-all duration-300 cursor-pointer">
                Explore Service
                <ChevronRight className="w-4 h-4" />
              </span>
            </Link>
          </motion.div>
        </AnimatePresence>

        {/* Mobile dots / navigation */}
        <div className="flex items-center gap-4 mt-12 lg:hidden">
          <button onClick={prev} className="w-10 h-10 flex items-center justify-center border border-white/30 text-white hover:border-[#7ec8a0] hover:text-[#7ec8a0] transition-colors">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div className="flex gap-2">
            {SERVICES.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                className={`h-[2px] transition-all duration-300 ${
                  i === current ? "w-8 bg-[#7ec8a0]" : "w-4 bg-white/30"
                }`}
              />
            ))}
          </div>
          <button onClick={next} className="w-10 h-10 flex items-center justify-center border border-white/30 text-white hover:border-[#7ec8a0] hover:text-[#7ec8a0] transition-colors">
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Desktop prev/next arrows */}
        <div className="hidden lg:flex items-center gap-3 mt-12">
          <button onClick={prev} className="w-10 h-10 flex items-center justify-center border border-white/30 text-white hover:border-[#7ec8a0] hover:text-[#7ec8a0] transition-colors">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button onClick={next} className="w-10 h-10 flex items-center justify-center border border-white/30 text-white hover:border-[#7ec8a0] hover:text-[#7ec8a0] transition-colors">
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Progress bar */}
      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-white/10 z-20">
        <motion.div
          key={current}
          className="h-full bg-[#2d6a4f]"
          initial={{ width: "0%" }}
          animate={{ width: "100%" }}
          transition={{ duration: 4, ease: "linear" }}
        />
      </div>
    </section>
  );
}
