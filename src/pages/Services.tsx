import { PageLayout } from "@/components/layout/PageLayout";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useServices } from "@/hooks/use-data";
import { motion } from "framer-motion";
import { CheckCircle2, Compass, Box, ChefHat, Armchair } from "lucide-react";

export default function Services() {
  const { data: services } = useServices();

  const getIcon = (name: string) => {
    switch (name) {
      case 'compass': return <Compass className="w-8 h-8" />;
      case 'box': return <Box className="w-8 h-8" />;
      case 'chef-hat': return <ChefHat className="w-8 h-8" />;
      case 'sofa': return <Armchair className="w-8 h-8" />;
      default: return <Compass className="w-8 h-8" />;
    }
  };

  return (
    <PageLayout>
      <div className="pt-32 pb-24 bg-background min-h-screen">
        <div className="container mx-auto px-4 md:px-8">
          <SectionHeading 
            subtitle="What We Do" 
            title="Comprehensive Design Services" 
            className="mb-20"
          />

          <div className="space-y-24">
            {services?.map((service, index) => (
              <motion.div 
                key={service.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7 }}
                className={`flex flex-col gap-12 lg:items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'}`}
              >
                {/* Image Placeholder specific to service */}
                <div className="w-full lg:w-1/2 aspect-video bg-muted relative overflow-hidden rounded-sm shadow-xl">
                  {/* contextual interior photos */}
                  <img 
                    src={
                      index === 0 ? "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200" :
                      index === 1 ? "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=1200" :
                      index === 2 ? "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=1200" :
                      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&q=80&w=1200"
                    }
                    alt={service.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="w-full lg:w-1/2 lg:px-12">
                  <div className="w-16 h-16 bg-white flex items-center justify-center rounded-full text-primary shadow-sm mb-8 border border-border/50">
                    {getIcon(service.icon)}
                  </div>
                  <h3 className="font-serif text-3xl md:text-4xl mb-6 text-foreground">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                    {service.description}
                  </p>
                  
                  <ul className="space-y-4">
                    {service.benefits.map((benefit, i) => (
                      <li key={i} className="flex items-start gap-4">
                        <CheckCircle2 className="w-6 h-6 text-primary shrink-0" />
                        <span className="text-foreground/80 font-medium">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </PageLayout>
  );
}
