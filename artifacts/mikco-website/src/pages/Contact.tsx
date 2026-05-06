import { Head } from "@/components/seo/Head";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useSubmitContact } from "@workspace/api-client-react";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().optional(),
  subject: z.string().optional(),
  message: z.string().min(10, "Message must be at least 10 characters")
});

export function Contact() {
  const { toast } = useToast();
  const submitContact = useSubmitContact();
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: ""
    }
  });

  const onSubmit = (data: z.infer<typeof formSchema>) => {
    setSuccessMessage(null);
    submitContact.mutate(
      { data },
      {
        onSuccess: (res) => {
          setSuccessMessage(res.message);
          form.reset();
          if (res.autoReply) {
            toast({
              title: "Message Sent",
              description: res.autoReply,
            });
          }
        },
        onError: () => {
          toast({
            variant: "destructive",
            title: "Error",
            description: "Failed to send message. Please try again or call us directly.",
          });
        }
      }
    );
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white min-h-screen"
    >
      <Head 
        title="Contact Us" 
        description="Get in touch with Mikco Corporate Services Ltd in Warri, Delta State for professional tax, audit, and company incorporation services." 
      />

      {/* Page Header */}
      <div className="bg-secondary py-20 relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 font-serif">Contact Us</h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Our experts are ready to assist you. Reach out today to schedule a consultation.
          </p>
        </div>
      </div>

      <section className="py-20 lg:py-28 relative -mt-10">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            
            {/* Contact Details */}
            <motion.div 
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="lg:col-span-1 space-y-8"
            >
              <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100 h-full">
                <h2 className="text-2xl font-bold text-secondary mb-8 font-serif border-b pb-4">Contact Information</h2>
                
                <div className="space-y-8">
                  <div className="flex items-start gap-4">
                    <div className="bg-primary/10 p-3 rounded-full shrink-0 text-primary">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">Our Office</h4>
                      <p className="text-gray-600 leading-relaxed text-sm">
                        55, Ugborikoko Road,<br />
                        Omatseye Plaza, Effurun Warri,<br />
                        Delta State, Nigeria
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-primary/10 p-3 rounded-full shrink-0 text-primary">
                      <Phone size={24} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">Phone Numbers</h4>
                      <div className="flex flex-col gap-1 text-gray-600 text-sm">
                        <a href="tel:+2348033912475" className="hover:text-primary transition-colors">0803 391 2475</a>
                        <a href="tel:+2348058555990" className="hover:text-primary transition-colors">0805 855 5990</a>
                        <a href="tel:+2348024580373" className="hover:text-primary transition-colors">0802 458 0373</a>
                      </div>
                      <div className="mt-3">
                        <a 
                          href="https://wa.me/2348033912475" 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="inline-flex items-center text-sm font-semibold text-[#25D366] hover:underline"
                        >
                          Message on WhatsApp &rarr;
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-primary/10 p-3 rounded-full shrink-0 text-primary">
                      <Clock size={24} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">Business Hours</h4>
                      <p className="text-gray-600 text-sm">
                        Monday - Friday: 8:00 AM - 5:00 PM<br />
                        Saturday - Sunday: Closed
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div 
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="lg:col-span-2"
            >
              <div className="bg-white p-8 md:p-10 rounded-xl shadow-lg border border-gray-100">
                <h2 className="text-2xl font-bold text-secondary mb-2 font-serif">Send Us a Message</h2>
                <p className="text-gray-600 mb-8">Fill out the form below and our team will get back to you promptly.</p>

                {successMessage ? (
                  <Alert className="bg-green-50 text-green-800 border-green-200 mb-8">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <AlertTitle>Success!</AlertTitle>
                    <AlertDescription>{successMessage}</AlertDescription>
                    <Button 
                      variant="outline" 
                      className="mt-4 bg-white"
                      onClick={() => setSuccessMessage(null)}
                    >
                      Send another message
                    </Button>
                  </Alert>
                ) : (
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <FormField
                          control={form.control}
                          name="name"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-gray-700">Full Name <span className="text-red-500">*</span></FormLabel>
                              <FormControl>
                                <Input placeholder="John Doe" {...field} className="bg-gray-50 border-gray-200 focus-visible:ring-primary" data-testid="input-contact-name" />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="email"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-gray-700">Email Address <span className="text-red-500">*</span></FormLabel>
                              <FormControl>
                                <Input type="email" placeholder="john@example.com" {...field} className="bg-gray-50 border-gray-200 focus-visible:ring-primary" data-testid="input-contact-email" />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <FormField
                          control={form.control}
                          name="phone"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-gray-700">Phone Number</FormLabel>
                              <FormControl>
                                <Input placeholder="+234 800 000 0000" {...field} className="bg-gray-50 border-gray-200 focus-visible:ring-primary" data-testid="input-contact-phone" />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="subject"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-gray-700">Subject</FormLabel>
                              <FormControl>
                                <Input placeholder="Service Inquiry" {...field} className="bg-gray-50 border-gray-200 focus-visible:ring-primary" data-testid="input-contact-subject" />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <FormField
                        control={form.control}
                        name="message"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-gray-700">Message <span className="text-red-500">*</span></FormLabel>
                            <FormControl>
                              <Textarea 
                                placeholder="How can we help you?" 
                                className="min-h-[150px] bg-gray-50 border-gray-200 focus-visible:ring-primary resize-y" 
                                {...field} 
                                data-testid="input-contact-message"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <Button 
                        type="submit" 
                        className="w-full md:w-auto px-8 h-12 bg-primary hover:bg-primary/90 text-white font-medium"
                        disabled={submitContact.isPending}
                        data-testid="button-submit-contact"
                      >
                        {submitContact.isPending ? (
                          "Sending..."
                        ) : (
                          <>
                            Send Message <Send className="ml-2 h-4 w-4" />
                          </>
                        )}
                      </Button>
                    </form>
                  </Form>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="h-[400px] w-full bg-gray-200">
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15891.43981881476!2d5.753881895697669!3d5.550570535544719!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1041b3737b0fcfe1%3A0xc03e5c9f5f0b5d9!2sUgborikoko%2C%20Effurun%2C%20Delta!5e0!3m2!1sen!2sng!4v1709214000000!5m2!1sen!2sng" 
          width="100%" 
          height="100%" 
          style={{ border: 0 }} 
          allowFullScreen 
          loading="lazy" 
          referrerPolicy="no-referrer-when-downgrade"
          title="Mikco Corporate Services Location Map"
        ></iframe>
      </section>
    </motion.div>
  );
}

