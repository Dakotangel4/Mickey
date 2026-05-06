import { Head } from "@/components/seo/Head";
import { motion } from "framer-motion";
import { Target, Lightbulb, Shield, Users, Award } from "lucide-react";

export function About() {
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
      className="bg-white"
    >
      <Head 
        title="About Us" 
        description="Learn about Mikco Corporate Services Ltd's history, mission, vision, and core values. A trusted professional services firm in Nigeria." 
      />

      {/* Page Header */}
      <div className="bg-secondary py-20 lg:py-28 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src="/images/office.png" alt="Office Background" className="w-full h-full object-cover mix-blend-overlay" />
        </div>
        <div className="container mx-auto px-4 md:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 font-serif">About Us</h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Decades of expertise, unwavering integrity, and a commitment to your corporate success.
          </p>
        </div>
      </div>

      {/* History & Overview */}
      <section className="py-20 lg:py-28">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeUp}
              className="lg:w-1/2"
            >
              <h2 className="text-primary font-bold tracking-widest uppercase text-sm mb-3">Our History</h2>
              <h3 className="text-3xl font-bold text-secondary mb-6 font-serif">A Legacy of Professional Excellence</h3>
              <div className="space-y-6 text-gray-600 text-lg leading-relaxed">
                <p>
                  Founded on the principles of trust and precision, Mikco Corporate Services Ltd has grown into one of the most respected professional services firms in Delta State and across Nigeria.
                </p>
                <p>
                  From our headquarters at Omatseye Plaza in Effurun, Warri, we have partnered with hundreds of businesses—ranging from ambitious startups to established enterprise corporations. We understand that navigating Nigeria's regulatory environment requires more than just knowledge; it requires seasoned foresight.
                </p>
                <p>
                  Our team of chartered accountants, tax consultants, and corporate administrators brings decades of combined experience, ensuring that every client receives advisory that is not just compliant, but strategically advantageous.
                </p>
              </div>
            </motion.div>
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeUp}
              className="lg:w-1/2"
            >
              <img 
                src="/images/hero.png" 
                alt="Mikco Team" 
                className="w-full h-auto rounded-xl shadow-xl"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeUp}
              className="bg-white p-10 rounded-xl shadow-sm border-t-4 border-t-primary"
            >
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <Target className="text-primary" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-secondary mb-4 font-serif">Our Mission</h3>
              <p className="text-gray-600 text-lg leading-relaxed">
                To provide unparalleled corporate, tax, and auditing services that empower our clients to achieve financial clarity, maintain rigorous compliance, and focus on their core business growth without administrative friction.
              </p>
            </motion.div>
            
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeUp}
              className="bg-white p-10 rounded-xl shadow-sm border-t-4 border-t-secondary"
            >
              <div className="bg-secondary/10 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <Lightbulb className="text-secondary" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-secondary mb-4 font-serif">Our Vision</h3>
              <p className="text-gray-600 text-lg leading-relaxed">
                To be the most trusted and preferred corporate services advisory firm in Nigeria, recognized for our uncompromising integrity, deep technical expertise, and enduring client relationships.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 lg:py-28">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUp}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <h2 className="text-primary font-bold tracking-widest uppercase text-sm mb-3">What Drives Us</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-secondary mb-6 font-serif">Our Core Values</h3>
          </motion.div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {[
              {
                title: "Integrity",
                desc: "We hold ourselves to the highest ethical standards. Transparency and honesty form the bedrock of every client interaction and financial report we produce.",
                icon: Shield
              },
              {
                title: "Excellence",
                desc: "Good is never enough. We are committed to meticulous attention to detail and continuous professional development to deliver superior outcomes.",
                icon: Award
              },
              {
                title: "Client-Centricity",
                desc: "Your success is our success. We build personalized, enduring partnerships, acting as an extension of your own executive team.",
                icon: Users
              }
            ].map((value, idx) => (
              <motion.div key={idx} variants={fadeUp} className="text-center p-6">
                <div className="mx-auto bg-gray-50 w-20 h-20 rounded-full flex items-center justify-center mb-6 shadow-sm border border-gray-100">
                  <value.icon className="text-primary" size={36} />
                </div>
                <h4 className="text-xl font-bold text-secondary mb-4">{value.title}</h4>
                <p className="text-gray-600 leading-relaxed">
                  {value.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
}
