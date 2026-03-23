import { PageLayout } from "@/components/layout/PageLayout";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { motion } from "framer-motion";
import { Leaf, Users, Award } from "lucide-react";

const STATS = [
  { value: "13+", label: "Years of Excellence", icon: Award },
  { value: "20+", label: "Designers & PMs", icon: Users },
<<<<<<< HEAD
  { value: "500+", label: "Projects Completed", icon: Leaf },
=======
  { value: "10+", label: "Projects Completed", icon: Leaf },
>>>>>>> c23de93c3de54faafffb7c631e145b72b3d38dba
];

export default function About() {
  return (
    <PageLayout>
      <div className="pt-32 pb-24 bg-background">

        {/* Hero Story Section */}
        <div className="container mx-auto px-4 md:px-8 mb-32">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:w-1/2"
            >
              <div className="relative aspect-[4/5] max-w-md mx-auto lg:ml-0">
                <img
                  src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=1200"
                  alt="Interior Design Craftsmanship"
                  className="w-full h-full object-cover rounded-sm shadow-xl"
                />
                {/* Wood-toned badge */}
                <div className="absolute -bottom-8 -right-8 bg-white p-8 shadow-xl hidden md:block border-l-4 border-primary">
<<<<<<< HEAD
                  <p className="font-serif text-4xl text-primary mb-2">2012</p>
=======
                  <p className="font-serif text-4xl text-primary mb-2">2025</p>
>>>>>>> c23de93c3de54faafffb7c631e145b72b3d38dba
                  <p className="text-sm font-medium tracking-wider uppercase text-muted-foreground">Founded in Hyderabad</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:w-1/2"
            >
              <SectionHeading
                subtitle="Our Story"
                title="Design born from nature & craft"
                align="left"
              />

              {/* Tagline */}
              <blockquote className="border-l-4 border-accent pl-5 mb-8 italic text-accent font-serif text-lg">
                "Prakruth — Sanskrit for 'nature' — guides everything we create."
              </blockquote>

              <div className="space-y-5 text-muted-foreground leading-relaxed text-base">
                <p>
<<<<<<< HEAD
                  Founded in Hyderabad in 2012, Prakruthi Design Solutions was born with a singular belief: that the best interiors feel as natural as the environments that inspire them. We blend contemporary design sensibility with traditional Indian craftsmanship, creating spaces that are warm, meaningful, and timeless.
=======
                  Founded in Hyderabad in 2025, Prakruthi Design Solutions was born with a singular belief: that the best interiors feel as natural as the environments that inspire them. We blend contemporary design sensibility with traditional Indian craftsmanship, creating spaces that are warm, meaningful, and timeless.
>>>>>>> c23de93c3de54faafffb7c631e145b72b3d38dba
                </p>
                <p>
                  Our team of 20+ designers and project managers brings together expertise in architecture, material science, and art curation — delivering spaces that transcend trends and serve you for decades.
                </p>
              </div>

              {/* Stats row */}
              <div className="grid grid-cols-3 gap-4 mt-10">
                {STATS.map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.15, duration: 0.5 }}
                    className="bg-secondary/60 p-4 rounded-sm text-center"
                  >
                    <stat.icon className="w-5 h-5 text-primary mx-auto mb-2" />
                    <p className="font-serif text-2xl text-primary">{stat.value}</p>
                    <p className="text-xs text-muted-foreground mt-1 leading-tight">{stat.label}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Vision & Mission */}
        <div className="bg-white py-24 mb-32">
          <div className="container mx-auto px-4 md:px-8">
            <div className="grid md:grid-cols-2 gap-16">
              <div className="bg-background p-12 rounded-sm border border-border/50 border-l-4 border-l-primary">
                <h3 className="font-serif text-3xl mb-6 text-foreground">Our Vision</h3>
                <p className="text-muted-foreground leading-relaxed">
                  To be the most trusted and nature-inspired interior design firm in India — recognized for creating spaces that elevate human well-being while honouring traditional Indian craftsmanship.
                </p>
              </div>
              <div className="bg-background p-12 rounded-sm border border-border/50 border-l-4 border-l-accent">
                <h3 className="font-serif text-3xl mb-6 text-foreground">Our Mission</h3>
                <p className="text-muted-foreground leading-relaxed">
                  To deliver bespoke design solutions rooted in nature, culture, and functionality — through a transparent, collaborative process that ensures every client's dream space is realized with uncompromising quality.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Design Philosophy */}
        <div className="container mx-auto px-4 md:px-8">
          <SectionHeading
            subtitle="What We Believe In"
            title="Our Design Philosophy"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mt-16">
            {[
              { number: "01", title: "Nature-Led Design", desc: "Inspired by 'Prakruth' (nature), every space we create draws from organic textures, natural light, and materials that age beautifully." },
              { number: "02", title: "Craftsmanship First", desc: "We pair contemporary design with traditional Indian artisanship — ensuring every joint, finish, and surface is executed with pride." },
              { number: "03", title: "Timeless Over Trendy", desc: "We design for longevity. Our spaces are thoughtfully built to feel as relevant and beautiful ten years from now as they do today." },
            ].map((item, i) => (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2, duration: 0.6 }}
                className="border-t-2 border-primary pt-8"
              >
                <span className="text-accent font-medium text-sm tracking-widest">{item.number}</span>
                <h4 className="font-serif text-2xl my-4 text-foreground">{item.title}</h4>
                <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </PageLayout>
  );
}
