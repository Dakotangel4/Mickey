import { Head } from "@/components/seo/Head";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Building, Briefcase, FileText, Calculator } from "lucide-react";

export function Home() {
  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Head 
        title="Home" 
        description="Mikco Corporate Services Ltd is your partner for success. We offer expert tax, audit, and company incorporation services in Warri, Nigeria." 
      />

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center bg-secondary overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/hero.png" 
            alt="Professional Nigerian business team" 
            className="w-full h-full object-cover object-center opacity-40 mix-blend-overlay"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-secondary via-secondary/90 to-transparent"></div>
        </div>
        
        <div className="container mx-auto px-4 md:px-6 lg:px-8 relative z-10 py-20">
          <div className="max-w-3xl">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
            >
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6 font-serif">
                Your Partner <br/><span className="text-primary-foreground border-b-4 border-primary">For Success</span>
              </h1>
              <p className="text-lg md:text-xl text-white/90 mb-10 max-w-2xl leading-relaxed">
                Trusted corporate advisory, tax compliance, and auditing services in Warri, Delta State. We build the foundation for your business to thrive in Nigeria's dynamic corporate landscape.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link 
                  href="/contact" 
                  className="inline-flex h-14 items-center justify-center rounded-md bg-primary px-8 text-base font-medium text-white transition-all hover:bg-primary/90 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-secondary"
                  data-testid="link-hero-cta"
                >
                  Get Started Today
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
                <Link 
                  href="/services" 
                  className="inline-flex h-14 items-center justify-center rounded-md border-2 border-white/20 bg-transparent px-8 text-base font-medium text-white transition-all hover:bg-white/10 hover:border-white/40 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-secondary"
                >
                  Explore Services
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Teaser */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUp}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <h2 className="text-primary font-bold tracking-widest uppercase text-sm mb-3">Our Expertise</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-secondary mb-6 font-serif">Comprehensive Corporate Solutions</h3>
            <p className="text-gray-600 text-lg">
              We provide tailored professional services designed to ensure compliance, optimize performance, and drive growth for your enterprise.
            </p>
          </motion.div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {[
              {
                title: "Tax Clearance",
                desc: "Expert procurement of Tax Clearance Certificates for individuals and corporations.",
                icon: FileText
              },
              {
                title: "Company Incorporation",
                desc: "Seamless registration of Limited Liability Companies with the CAC.",
                icon: Building
              },
              {
                title: "Taxation",
                desc: "Strategic tax planning, filing, and advisory services to minimize liabilities.",
                icon: Calculator
              },
              {
                title: "Auditing",
                desc: "Rigorous statutory and internal audits ensuring financial integrity.",
                icon: Briefcase
              }
            ].map((service, idx) => (
              <motion.div key={idx} variants={fadeUp} className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow group">
                <div className="h-14 w-14 bg-primary/10 text-primary rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                  <service.icon size={28} />
                </div>
                <h4 className="text-xl font-bold text-secondary mb-3">{service.title}</h4>
                <p className="text-gray-600 leading-relaxed mb-6">
                  {service.desc}
                </p>
                <Link href="/services" className="text-primary font-semibold flex items-center group-hover:underline">
                  Learn more <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* About Teaser */}
      <section className="py-24">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeUp}
              className="lg:w-1/2 relative"
            >
              <div className="absolute -top-6 -left-6 w-32 h-32 bg-primary/10 rounded-full blur-2xl"></div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-secondary/10 rounded-full blur-2xl"></div>
              <img 
                src="/images/about.png" 
                alt="Corporate Handshake" 
                className="w-full h-auto rounded-lg shadow-xl relative z-10"
              />
              <div className="absolute -bottom-8 -right-8 bg-white p-6 rounded-lg shadow-xl z-20 border border-gray-100 hidden md:block">
                <div className="text-4xl font-bold text-primary mb-1">20+</div>
                <div className="text-sm font-semibold text-gray-600 uppercase tracking-wide">Years of Trust</div>
              </div>
            </motion.div>
            
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeUp}
              className="lg:w-1/2"
            >
              <h2 className="text-primary font-bold tracking-widest uppercase text-sm mb-3">About Mikco</h2>
              <h3 className="text-3xl md:text-4xl font-bold text-secondary mb-6 font-serif">A Heritage of Excellence in Warri</h3>
              <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                Mikco Corporate Services Ltd has established itself as a pillar of reliability in the Nigerian corporate landscape. Based in Warri, Delta State, we bring decades of combined experience to solve your most complex regulatory and financial challenges.
              </p>
              <ul className="space-y-4 mb-8">
                {[
                  "Uncompromising professional ethics and integrity",
                  "Deep understanding of Nigerian corporate law",
                  "Personalized advisory for long-term growth",
                  "Prompt and precise service delivery"
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="text-primary mt-1 shrink-0" size={20} />
                    <span className="text-gray-700 font-medium">{item}</span>
                  </li>
                ))}
              </ul>
              <Link 
                href="/about" 
                className="inline-flex h-12 items-center justify-center rounded-md bg-secondary px-8 text-sm font-medium text-white transition-colors hover:bg-secondary/90"
              >
                Read Our Story
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Strip */}
      <section className="bg-primary py-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml,%3Csvg%20width=%2220%22%20height=%2220%22%20viewBox=%220%200%2020%2020%22%20xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg%20fill=%22%23ffffff%22%20fill-opacity=%221%22%20fill-rule=%22evenodd%22%3E%3Ccircle%20cx=%223%22%20cy=%223%22%20r=%223%22/%3E%3Ccircle%20cx=%2213%22%20cy=%2213%22%20r=%223%22/%3E%3C/g%3E%3C/svg%3E')]"></div>
        <div className="container mx-auto px-4 md:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-center md:text-left">
              <h2 className="text-3xl font-bold text-white mb-2 font-serif">Ready to elevate your business?</h2>
              <p className="text-white/80 text-lg">Contact us today for a consultation with our experts.</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 shrink-0">
              <Link 
                href="/contact" 
                className="inline-flex h-12 items-center justify-center rounded-md bg-white px-8 text-sm font-bold text-primary transition-colors hover:bg-gray-100 shadow-lg"
              >
                Contact Us
              </Link>
              <a 
                href="https://wa.me/2348033912475" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center rounded-md border-2 border-white px-8 text-sm font-bold text-white transition-colors hover:bg-white/10"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
