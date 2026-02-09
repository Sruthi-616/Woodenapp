import { motion } from "framer-motion";
import {  Phone, Mail, Clock } from "lucide-react";

const contactInfo = [
 
  {
    icon: Phone,
    title: "Call Us",
    details: ["+91 9885225251", "+91 7032839962"],
  },
  {
    icon: Mail,
    title: "Email Us",
    details: ["harishkosuri143@gmail.com", "design@craftingdreamspace.com"],
  },
  {
    icon: Clock,
    title: "Working Hours",
    details: ["Mon - Fri: 9:00 AM - 6:00 PM", "Sat: 10:00 AM - 4:00 PM"],
  },
];

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-primary/5">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent font-medium uppercase tracking-wider text-sm">Get In Touch</span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mt-3 mb-4">
            Start Your Dream Project
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Ready to transform your space? Contact us for a free consultation 
            and let's bring your vision to life.
          </p>
        </motion.div>

        {/* Contact Information Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 me-3 max-w-5xl mx-auto">
          {contactInfo.map((info, index) => (
            <motion.div
              key={info.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-card rounded-2xl p-6 shadow-elevated text-center"
            >
              <div className="w-14 h-14 rounded-xl bg-accent flex items-center justify-center mx-auto mb-4">
                <info.icon className="w-7 h-7 text-accent-foreground" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">{info.title}</h3>
              {info.details.map((detail, i) => (
                <p key={i} className="text-muted-foreground text-sm">{detail}</p>
              ))}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Contact;
