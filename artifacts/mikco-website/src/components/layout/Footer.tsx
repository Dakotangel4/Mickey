import { Link } from "wouter";
import { Facebook, Twitter, Linkedin, Instagram, MapPin, Phone, Mail } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-secondary text-white pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand Info */}
          <div className="flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-3 bg-white p-2 rounded-lg inline-block w-fit">
              <img src="/mikco-logo.jpeg" alt="Mikco Logo" className="h-10 w-auto object-contain rounded" />
            </Link>
            <p className="text-secondary-foreground/80 text-sm mt-4 leading-relaxed">
              Mikco Corporate Services Ltd is a respected professional services firm in Warri, Delta State, Nigeria offering tax, audit, company incorporation and procurement services.
            </p>
            <div className="flex gap-4 mt-2">
              <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-primary transition-colors text-white">
                <Facebook size={18} />
              </a>
              <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-primary transition-colors text-white">
                <Twitter size={18} />
              </a>
              <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-primary transition-colors text-white">
                <Linkedin size={18} />
              </a>
              <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-primary transition-colors text-white">
                <Instagram size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6 font-serif tracking-wide border-b border-white/20 pb-2 inline-block">Quick Links</h3>
            <ul className="flex flex-col gap-3">
              <li>
                <Link href="/" className="text-secondary-foreground/80 hover:text-white transition-colors text-sm">Home</Link>
              </li>
              <li>
                <Link href="/about" className="text-secondary-foreground/80 hover:text-white transition-colors text-sm">About Us</Link>
              </li>
              <li>
                <Link href="/services" className="text-secondary-foreground/80 hover:text-white transition-colors text-sm">Our Services</Link>
              </li>
              <li>
                <Link href="/blog" className="text-secondary-foreground/80 hover:text-white transition-colors text-sm">Blog</Link>
              </li>
              <li>
                <Link href="/contact" className="text-secondary-foreground/80 hover:text-white transition-colors text-sm">Contact Us</Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-6 font-serif tracking-wide border-b border-white/20 pb-2 inline-block">Our Services</h3>
            <ul className="flex flex-col gap-3">
              <li className="text-secondary-foreground/80 text-sm">Tax Clearance Certificates</li>
              <li className="text-secondary-foreground/80 text-sm">Company Incorporation</li>
              <li className="text-secondary-foreground/80 text-sm">Taxation Services</li>
              <li className="text-secondary-foreground/80 text-sm">Auditing</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-6 font-serif tracking-wide border-b border-white/20 pb-2 inline-block">Contact Us</h3>
            <ul className="flex flex-col gap-4">
              <li className="flex items-start gap-3">
                <MapPin className="text-primary shrink-0 mt-0.5" size={18} />
                <span className="text-secondary-foreground/80 text-sm">
                  55, Ugborikoko Road, Omatseye Plaza, Effurun Warri, Delta State, Nigeria
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="text-primary shrink-0 mt-0.5" size={18} />
                <div className="flex flex-col gap-1">
                  <a href="tel:+2348033912475" className="text-secondary-foreground/80 hover:text-white transition-colors text-sm">0803 391 2475</a>
                  <a href="tel:+2348058555990" className="text-secondary-foreground/80 hover:text-white transition-colors text-sm">0805 855 5990</a>
                  <a href="tel:+2348024580373" className="text-secondary-foreground/80 hover:text-white transition-colors text-sm">0802 458 0373</a>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-secondary-foreground/60 text-sm text-center md:text-left">
            &copy; {currentYear} Mikco Corporate Services Ltd. All rights reserved.
          </p>
          <div className="flex gap-6">
            <span className="text-secondary-foreground/60 text-sm cursor-pointer hover:text-white">Privacy Policy</span>
            <span className="text-secondary-foreground/60 text-sm cursor-pointer hover:text-white">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
