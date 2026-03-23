import { PageLayout } from "@/components/layout/PageLayout";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServicesSlider } from "@/components/ui/ServicesSlider";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { useProjects } from "@/hooks/use-data";
import { ArrowRight } from "lucide-react";

export default function Home() {
  const { data: projects } = useProjects();
  const featuredProjects = projects?.slice(0, 3) || [];

  return (
    <PageLayout>
      {/* Hero Section */}
      <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=2000')" }}
        />
        <div className="absolute inset-0 bg-black/40" />

        <div className="container relative z-10 mx-auto px-4 text-center">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-white/80 font-medium tracking-[0.2em] uppercase text-sm mb-6 block"
          >
            Prakruthi Design Solutions
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-4xl md:text-6xl lg:text-7xl font-serif text-white max-w-4xl mx-auto leading-tight mb-8"
          >
            Transforming Spaces Into <span className="italic text-primary-foreground/90">Experiences</span>
          </motion.h1>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            <Link href="/portfolio">
              <Button size="lg" className="mr-4 rounded-none bg-primary text-white border-primary hover:bg-transparent hover:text-white hover:border-white">
                View Portfolio
              </Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="outline" className="rounded-none text-white border-white hover:bg-white hover:text-black">
                Get Consultation
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Intro / Philosophy */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <SectionHeading
              subtitle="Our Philosophy"
              title="We craft spaces that tell your unique story."
            />
            <p className="text-muted-foreground text-lg leading-relaxed mb-10">
              At Prakruthi Design Solutions, we believe that your environment profoundly impacts your well-being. By blending timeless aesthetics with functional intelligence, we create bespoke interiors that elevate your daily life.
            </p>
            <Link href="/about" className="inline-flex items-center text-primary font-medium hover:text-foreground transition-colors">
              Read Our Story <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Services Slider */}
      <ServicesSlider />

      {/* Featured Projects */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <SectionHeading
              subtitle="Portfolio"
              title="Selected Works"
              align="left"
              className="mb-0"
            />
            <Link href="/portfolio">
              <Button variant="outline" className="rounded-none border-foreground text-foreground hover:bg-foreground hover:text-background">
                View All Projects
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                className="group cursor-pointer"
              >
                <div className="relative overflow-hidden aspect-[4/5] mb-6">
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <span className="bg-white text-black px-6 py-3 text-sm font-medium tracking-wide">
                      View Project
                    </span>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="font-serif text-xl mb-1">{project.title}</h3>
                    <p className="text-muted-foreground text-sm">{project.category}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How We Work */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-8">
          <SectionHeading
            subtitle="How We Work"
            title="Our Design Process"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0 mt-16 max-w-6xl mx-auto">
            {[
              {
                number: "01",
                title: "Discovery & Consultation",
                desc: "We begin by understanding you — your lifestyle, aspirations, and aesthetic preferences — before touching a sketchpad.",
              },
              {
                number: "02",
                title: "Concept & Design",
                desc: "Mood boards, 3D renders, and material palettes brought to life so you can see and feel the space before it exists.",
              },
              {
                number: "03",
                title: "Procurement & Build",
                desc: "We manage every vendor, craftsman, and delivery — ensuring quality and timelines are never compromised.",
              },
              {
                number: "04",
                title: "Handover & Styling",
                desc: "Final styling, art curation, and a thorough walkthrough until you are completely delighted with your new space.",
              },
            ].map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.6 }}
                className="relative p-8 border border-border/60 group hover:bg-white transition-colors duration-300"
              >
                <span className="block font-serif text-5xl text-primary/20 group-hover:text-primary/30 transition-colors duration-300 mb-6 leading-none">
                  {step.number}
                </span>
                <h3 className="font-serif text-xl mb-3 text-foreground">{step.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{step.desc}</p>
                {index < 3 && (
                  <div className="hidden lg:block absolute top-1/2 -right-px w-px h-3/4 -translate-y-1/2 bg-border/60" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Client Stories */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-8">
          <SectionHeading
            subtitle="Client Stories"
            title="What our clients say"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16 max-w-5xl mx-auto">
            {[
              {
                quote: "Prakruth turned our empty apartment into a home we are genuinely proud of. The attention to detail is extraordinary — they thought of things we never would have.",
                name: "Rajesh & Priya Mehta",
                location: "Banjara Hills, Hyderabad",
                initial: "R",
              },
              {
                quote: "Our office redesign dramatically improved team morale. The space now reflects exactly who we are as a company — modern, warm, and collaborative. Highly recommended.",
                name: "Suresh Reddy",
                location: "CEO, Vertex Technologies",
                initial: "S",
              },
              {
                quote: "From the first meeting to the final reveal, the process was seamless and exciting. The modular kitchen they designed is the heart of our home now.",
                name: "Ananya Sharma",
                location: "Jubilee Hills, Hyderabad",
                initial: "A",
              },
              {
                quote: "We worked with Prakruth on a complete villa renovation. They delivered ahead of schedule, within budget, and beyond expectation. A truly exceptional team.",
                name: "Vikram & Leela Iyer",
                location: "Gachibowli, Hyderabad",
                initial: "V",
              },
            ].map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.6 }}
                className="bg-background p-8 border border-border/50 rounded-sm"
              >
                <p className="text-foreground/80 leading-relaxed italic mb-8 text-[15px]">
                  "{testimonial.quote}"
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-serif font-semibold text-sm shrink-0">
                    {testimonial.initial}
                  </div>
                  <div>
                    <p className="font-medium text-foreground text-sm">{testimonial.name}</p>
                    <p className="text-muted-foreground text-xs mt-0.5">{testimonial.location}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-foreground text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1558244661-d248897f7bc4?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center" />
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h2 className="font-serif text-4xl md:text-5xl mb-6">Ready to redesign your space?</h2>
          <p className="text-white/70 max-w-2xl mx-auto text-lg mb-10">
            Schedule a free consultation with our lead designers and take the first step towards your dream interior.
          </p>
          <Link href="/contact">
            <Button size="lg" className="bg-primary text-white hover:bg-white hover:text-black rounded-none">
              Start Your Project
            </Button>
          </Link>
        </div>
      </section>
    </PageLayout>
  );
}
