import { useState } from "react";
import { PageLayout } from "@/components/layout/PageLayout";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { useSubmitContact } from "@/hooks/use-data";
import { MapPin, Phone, Mail, Clock } from "lucide-react"; 
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";

export default function Contact() {
  const { mutate: submitContact, isPending } = useSubmitContact();
  const { toast } = useToast();
  
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitContact(formData, {
      onSuccess: () => {
        toast({
          title: "Message Sent Successfully",
          description: "Our team will get back to you within 24 hours.",
        });
        setFormData({ name: "", email: "", phone: "", message: "" });
      },
      onError: () => {
        toast({
          title: "Something went wrong",
          description: "Please try again later.",
          variant: "destructive"
        });
      }
    });
  };

  return (
    <PageLayout>
      <div className="pt-32 pb-24 bg-background min-h-screen">
        <div className="container mx-auto px-4 md:px-8">
          
          <SectionHeading 
            subtitle="Get In Touch" 
            title="Let's build your dream space." 
          />

          <div className="flex flex-col lg:flex-row gap-16 mt-16 max-w-6xl mx-auto">
            
            {/* Contact Form */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:w-3/5 bg-white p-8 md:p-12 shadow-sm rounded-sm border border-border/50"
            >
              <h3 className="font-serif text-2xl mb-8">Send us a message</h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-medium text-foreground/80">Full Name</label>
                    <input 
                      type="text" 
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-background border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all rounded-sm"
                      placeholder="John Doe"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="phone" className="text-sm font-medium text-foreground/80">Phone Number</label>
                    <input 
                      type="tel" 
                      id="phone"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-background border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all rounded-sm"
                      placeholder="+91 98765 43210"
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium text-foreground/80">Email Address</label>
                  <input 
                    type="email" 
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-background border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all rounded-sm"
                    placeholder="john@example.com"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-medium text-foreground/80">Project Details / Message</label>
                  <textarea 
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-background border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all rounded-sm resize-none"
                    placeholder="Tell us about your project..."
                  />
                </div>

                <Button 
                  type="submit" 
                  size="lg" 
                  className="w-full sm:w-auto mt-4"
                  disabled={isPending}
                >
                  {isPending ? "Sending..." : "Submit Message"}
                </Button>
              </form>
            </motion.div>

            {/* Contact Info */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:w-2/5 space-y-10"
            >
              <div>
                <h3 className="font-serif text-2xl mb-6">Contact Information</h3>
                <p className="text-muted-foreground mb-8 leading-relaxed">
                  Have questions? We'd love to hear from you. Give us a call, send us an email, or visit our studio.
                </p>
                
                <ul className="space-y-6">
                  <li className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-white border border-border flex items-center justify-center rounded-full shrink-0 text-primary">
                      <MapPin className="w-5 h-5" />
                    </div>

                    <div>
                      <h4 className="font-medium text-foreground">Studio Location</h4>

                      <a
                        href="https://www.google.com/maps/place/PRAKRUTHI+DESIGN+SOLUTIONS/@17.4949229,78.3966446,17z/data=!3m1!4b1!4m6!3m5!1s0x3bcb91001837a9c9:0x69569cd36979aa6c!8m2!3d17.4949178!4d78.4015155!16s%2Fg%2F11n3_qjwgl?entry=ttu&g_ep=EgoyMDI2MDMxOC4xIKXMDSoASAFQAw%3D%3D"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground text-sm mt-1 hover:text-primary hover:underline transition-colors block"
                      >
                        S7, Padmaj's Raja Enclave,<br/>
                        Bhagayanagar Colony, Kukatpally,<br/>
                        Hyderabad – 500072
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-white border border-border flex items-center justify-center rounded-full shrink-0 text-primary">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground">Phone Number</h4>
                      <p className="text-muted-foreground text-sm mt-1">+91 7732021117</p>
                    </div>
                  </li>

                  <li className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-white border border-border flex items-center justify-center rounded-full shrink-0 text-primary">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground">Email Address</h4>
                      <p className="text-muted-foreground text-sm mt-1">prakruthidesignsolutions@gmail.com</p>
                    </div>
                  </li>

                  <li className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-white border border-border flex items-center justify-center rounded-full shrink-0 text-primary">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground">Working Hours</h4>
                      <p className="text-muted-foreground text-sm mt-1">Mon - Sat: 9:00 AM - 6:00 PM<br/>Sunday: Closed</p>
                    </div>
                  </li>
                </ul>
              </div>
            </motion.div>
          </div>
          
        </div>
      </div>
    </PageLayout>
  );
}
