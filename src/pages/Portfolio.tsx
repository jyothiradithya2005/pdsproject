import { useState } from "react";
import { PageLayout } from "@/components/layout/PageLayout";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useProjects } from "@/hooks/use-data";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { X } from "lucide-react";

const CATEGORIES = ["All", "Residential", "Commercial", "Office", "Luxury Interiors"];

export default function Portfolio() {
  const { data: projects, isLoading } = useProjects();
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState<any>(null);

  const filteredProjects = projects?.filter(p => 
    activeCategory === "All" ? true : p.category === activeCategory
  ) || [];

  return (
    <PageLayout>
      <div className="pt-32 pb-24 bg-background min-h-screen">
        <div className="container mx-auto px-4 md:px-8">
          <SectionHeading 
            subtitle="Our Work" 
            title="Portfolio" 
            align="center"
          />

          {/* Filter Navigation */}
          <div className="flex flex-wrap justify-center gap-4 mb-16">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  "px-5 py-2 text-sm font-medium transition-all duration-300 rounded-full",
                  activeCategory === cat 
                    ? "bg-foreground text-white" 
                    : "bg-white text-muted-foreground hover:bg-foreground/5"
                )}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          {isLoading ? (
            <div className="flex justify-center items-center py-20">
              <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
            </div>
          ) : (
            <motion.div 
              layout
              className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6"
            >
              <AnimatePresence>
                {filteredProjects.map((project, index) => (
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.4 }}
                    key={project.id}
                    className="break-inside-avoid relative group cursor-pointer"
                    onClick={() => setSelectedProject(project)}
                  >
                    <div className="overflow-hidden bg-muted">
                      <img 
                        src={project.imageUrl} 
                        alt={project.title}
                        className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                        loading="lazy"
                      />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                      <span className="text-primary text-xs tracking-widest uppercase mb-2 block">{project.category}</span>
                      <h3 className="text-white font-serif text-2xl">{project.title}</h3>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </div>

      {/* Lightbox / Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-background/95 backdrop-blur-sm flex items-center justify-center p-4 md:p-8"
            onClick={() => setSelectedProject(null)}
          >
            <button 
              className="absolute top-6 right-6 text-foreground hover:text-primary transition-colors p-2 bg-white rounded-full shadow-lg"
              onClick={() => setSelectedProject(null)}
            >
              <X className="w-6 h-6" />
            </button>
            <motion.div 
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 50, opacity: 0 }}
              className="bg-white max-w-5xl w-full max-h-[90vh] overflow-y-auto flex flex-col md:flex-row shadow-2xl rounded-sm"
              onClick={e => e.stopPropagation()}
            >
              <div className="w-full md:w-3/5 h-[40vh] md:h-auto relative">
                <img 
                  src={selectedProject.imageUrl} 
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="w-full md:w-2/5 p-8 md:p-12 flex flex-col justify-center">
                <span className="text-primary text-sm tracking-widest uppercase mb-4 block">
                  {selectedProject.category}
                </span>
                <h2 className="font-serif text-3xl md:text-4xl mb-6 text-foreground">
                  {selectedProject.title}
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  {selectedProject.description}
                </p>
                
                <div className="border-t border-border pt-8 mt-auto">
                  <h4 className="font-medium text-sm mb-4">Share this project</h4>
                  <div className="flex gap-4">
                    <button className="text-muted-foreground hover:text-primary transition-colors text-sm font-medium">Facebook</button>
                    <button className="text-muted-foreground hover:text-primary transition-colors text-sm font-medium">Pinterest</button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageLayout>
  );
}
