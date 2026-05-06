import { Head } from "@/components/seo/Head";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { FileText, Building, Calculator, Briefcase, ArrowRight, CheckCircle } from "lucide-react";

export function Services() {
  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  const services = [
    {
      id: "tax-clearance",
      title: "Procurement of Tax Clearance Certificate",
      icon: FileText,
      description: "Navigating the complexities of obtaining a Tax Clearance Certificate (TCC) in Nigeria requires diligence. We handle the entire process with the Federal Inland Revenue Service (FIRS) and State Boards of Internal Revenue.",
      features: [
        "Assessment of tax liabilities",
        "Filing of outstanding returns",
        "Liaising with tax authorities",
        "Expedited processing and procurement"
      ]
    },
    {
      id: "incorporation",
      title: "Incorporation of Limited Liability Companies",
      icon: Building,
      description: "Establish your business on a solid legal foundation. We provide end-to-end company registration services with the Corporate Affairs Commission (CAC), ensuring compliance with the Companies and Allied Matters Act.",
      features: [
        "Name reservation and availability checks",
        "Drafting of Memorandum and Articles of Association",
        "Share capital structuring advice",
        "Post-incorporation filings and statutory compliance"
      ]
    },
    {
      id: "taxation",
      title: "Taxation Services",
      icon: Calculator,
      description: "Proactive tax planning and compliance to protect your bottom line. We provide comprehensive taxation services for corporations, partnerships, and high-net-worth individuals.",
      features: [
        "Corporate income tax filing and planning",
        "Value Added Tax (VAT) administration",
        "PAYE and withholding tax management",
        "Tax audit representation and dispute resolution"
      ]
    },
    {
      id: "auditing",
      title: "Auditing",
      icon: Briefcase,
      description: "Independent, objective assessments of your financial statements. Our audits provide assurance to stakeholders, identify operational inefficiencies, and strengthen internal controls.",
      features: [
        "Statutory financial audits",
        "Internal audit and control reviews",
        "Forensic accounting and investigations",
        "Compliance and regulatory audits"
      ]
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-gray-50 min-h-screen"
    >
      <Head 
        title="Our Services" 
        description="Comprehensive corporate services including Tax Clearance, Company Incorporation, Taxation, and Auditing by Mikco Corporate Services Ltd." 
      />

      {/* Page Header */}
      <div className="bg-secondary py-20 lg:py-28 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src="/images/services.png" alt="Services Background" className="w-full h-full object-cover mix-blend-overlay" />
        </div>
        <div className="container mx-auto px-4 md:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 font-serif">Our Services</h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Expert solutions tailored for compliance, assurance, and corporate growth in Nigeria.
          </p>
        </div>
      </div>

      {/* Services List */}
      <section className="py-20 lg:py-28">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="space-y-24">
            {services.map((service, index) => (
              <motion.div 
                key={service.id}
                id={service.id}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={fadeUp}
                className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 lg:gap-20 items-center`}
              >
                <div className="lg:w-1/2">
                  <div className="bg-white p-10 rounded-2xl shadow-xl border border-gray-100 relative overflow-hidden">
                    <div className="absolute -right-10 -top-10 text-gray-50 opacity-50 pointer-events-none">
                      <service.icon size={200} />
                    </div>
                    <div className="relative z-10">
                      <div className="bg-primary text-white w-16 h-16 rounded-xl flex items-center justify-center mb-8 shadow-md">
                        <service.icon size={32} />
                      </div>
                      <h2 className="text-3xl font-bold text-secondary mb-6 font-serif">{service.title}</h2>
                      <p className="text-gray-600 text-lg leading-relaxed mb-8">
                        {service.description}
                      </p>
                      
                      <div className="space-y-4 mb-10">
                        <h4 className="font-semibold text-gray-900 uppercase tracking-wide text-sm">Key Deliverables:</h4>
                        <ul className="space-y-3">
                          {service.features.map((feature, idx) => (
                            <li key={idx} className="flex items-start gap-3">
                              <CheckCircle className="text-primary mt-1 shrink-0" size={18} />
                              <span className="text-gray-700">{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      <Link 
                        href="/contact" 
                        className="inline-flex items-center text-primary font-bold hover:text-secondary transition-colors group"
                      >
                        Request this service
                        <ArrowRight className="ml-2 h-5 w-5 transform group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </div>
                  </div>
                </div>
                
                <div className="lg:w-1/2 hidden lg:block">
                  {/* Decorative element corresponding to the service */}
                  <div className={`w-full aspect-square rounded-full ${index % 2 === 0 ? 'bg-primary/5' : 'bg-secondary/5'} flex items-center justify-center relative p-12`}>
                    <div className="absolute inset-0 border-2 border-dashed border-gray-200 rounded-full animate-[spin_60s_linear_infinite]"></div>
                    <service.icon size={120} className={index % 2 === 0 ? 'text-primary/20' : 'text-secondary/20'} />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-20 bg-white border-t border-gray-100">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-secondary mb-6 font-serif">Not sure what you need?</h2>
          <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
            Our experts are ready to assess your corporate situation and recommend the precise services required for compliance and growth.
          </p>
          <Link 
            href="/contact" 
            className="inline-flex h-14 items-center justify-center rounded-md bg-primary px-10 text-base font-medium text-white transition-all hover:bg-primary/90 shadow-lg hover:shadow-xl focus:outline-none"
          >
            Consult with an Expert
          </Link>
        </div>
      </section>
    </motion.div>
  );
}
