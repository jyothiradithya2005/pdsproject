import { PageLayout } from "@/components/layout/PageLayout";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useTestimonials } from "@/hooks/use-data";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

export default function Testimonials() {
  const { data: testimonials } = useTestimonials();

  return (
    <PageLayout>
      <div className="pt-32 pb-24 bg-background min-h-screen">
        <div className="container mx-auto px-4 md:px-8">
          <SectionHeading 
            subtitle="Client Stories" 
            title="What Our Clients Say" 
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
            {testimonials?.map((testimonial, i) => (
              <motion.div 
                key={testimonial.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.5 }}
                className="bg-white p-8 rounded-sm shadow-sm border border-border hover:shadow-md transition-shadow relative"
              >
                <Quote className="absolute top-6 right-6 w-10 h-10 text-primary/10" />
                
                <div className="flex gap-1 mb-6 text-primary">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                
                <p className="text-muted-foreground leading-relaxed mb-8 italic">
                  "{testimonial.content}"
                </p>
                
                <div className="flex items-center gap-4 mt-auto border-t border-border pt-6">
                  <div className="w-12 h-12 rounded-full overflow-hidden bg-muted">
                    <img 
                      src={testimonial.imageUrl} 
                      alt={testimonial.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="font-serif font-medium text-foreground">{testimonial.name}</h4>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider">{testimonial.projectType}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
