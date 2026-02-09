import { motion } from "framer-motion";
import { CheckCircle, Leaf, Ruler, Palette } from "lucide-react";

const features = [
  {
    icon: Leaf,
    title: "Sustainable Materials",
    description: "We source premium, eco-friendly wood from responsible suppliers.",
  },
  {
    icon: Ruler,
    title: "Custom Designs",
    description: "Every piece is tailored to your exact specifications and space.",
  },
  {
    icon: Palette,
    title: "Expert Finishes",
    description: "From matte to glossy, we offer a wide range of premium finishes.",
  },
];

const benefits = [
  "8+ years of industry experience",
  "In-house design consultation",
  "Premium quality wood selection",
  "On-time project delivery",
  "Post-installation support",
];

const About = () => {
  return (
    <section id="about" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-accent font-medium uppercase tracking-wider text-sm">About Us</span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mt-3 mb-6">
              Crafting Dreams into Reality Since 2018
            </h2>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              At Crafting Dream Space, we believe that every home deserves furniture that tells a story. 
              Our master craftsmen combine traditional woodworking techniques with modern design principles 
              to create cupboards that are not just storage solutions, but works of art.
            </p>

            {/* Benefits List */}
            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={benefit}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="text-foreground font-medium">{benefit}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Column - Features */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex gap-5 p-6 rounded-xl bg-card shadow-card hover:shadow-elevated transition-shadow duration-300"
              >
                <div className="w-14 h-14 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <feature.icon className="w-7 h-7 text-accent" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-semibold text-foreground mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
