import { Link } from "wouter";
import { Instagram, Facebook, Linkedin, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-foreground text-white/80 pt-20 pb-10">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          <div>
            <img
              src="/logo-icon.png"
              alt="Prakruthi Design Solutions"
              className="h-16 w-auto mb-5 brightness-0 invert opacity-90"
            />
            <p className="text-sm leading-relaxed text-white/60 mb-6 max-w-sm">
              Transforming spaces into experiences. Based in Hyderabad, we create luxury, bespoke interiors tailored to your lifestyle.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-primary hover:border-primary hover:text-white transition-all duration-300">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-primary hover:border-primary hover:text-white transition-all duration-300">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-primary hover:border-primary hover:text-white transition-all duration-300">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-medium mb-6 uppercase tracking-wider text-sm">Quick Links</h4>
            <ul className="space-y-4 text-sm">
              <li><Link href="/" className="hover:text-primary transition-colors">Home</Link></li>
              <li><Link href="/portfolio" className="hover:text-primary transition-colors">Portfolio</Link></li>
              <li><Link href="/about" className="hover:text-primary transition-colors">About Us</Link></li>
              <li><Link href="/services" className="hover:text-primary transition-colors">Our Services</Link></li>
              <li><Link href="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-medium mb-6 uppercase tracking-wider text-sm">Services</h4>
            <ul className="space-y-4 text-sm">
              <li><Link href="/services" className="hover:text-primary transition-colors">Residential Design</Link></li>
              <li><Link href="/services" className="hover:text-primary transition-colors">Commercial Spaces</Link></li>
              <li><Link href="/services" className="hover:text-primary transition-colors">Modular Kitchens</Link></li>
              <li><Link href="/services" className="hover:text-primary transition-colors">Space Planning</Link></li>
              <li><Link href="/services" className="hover:text-primary transition-colors">Bespoke Furniture</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-medium mb-6 uppercase tracking-wider text-sm">Contact Info</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary shrink-0" />
<<<<<<< HEAD
                <a
                  href="https://www.google.com/maps/place/PRAKRUTHI+DESIGN+SOLUTIONS/@17.4949229,78.3966446,17z/data=!3m1!4b1!4m6!3m5!1s0x3bcb91001837a9c9:0x69569cd36979aa6c!8m2!3d17.4949178!4d78.4015155!16s%2Fg%2F11n3_qjwgl?entry=ttu&g_ep=EgoyMDI2MDMxOC4xIKXMDSoASAFQAw%3D%3D"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary hover:underline transition-colors"
                >
                  S7, Padmaj's Raja Enclave, Bhagayanagar Colony, Kukatpally, Hyderabad – 500072
                </a>
=======
                <span>S7, Padmaj's Raja Enclave, Bhagayanagar Colony, Kukatpally, Hyderabad – 500072</span>
>>>>>>> c23de93c3de54faafffb7c631e145b72b3d38dba
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <span>+91 7732021117</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <span>prakruthidesignsolutions@gmail.com</span>
              </li>
            </ul>
          </div>

        </div>
        
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/50">
          <p>© {new Date().getFullYear()} Prakruthi Design Solutions. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
