import { motion } from "framer-motion";
import { ArrowRight, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-kitchen.jpg";

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Beautiful wooden kitchen interior"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/90 via-foreground/70 to-foreground/40" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10 pt-20">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6"
          >
            <div className="flex items-center gap-2 text-wood-100 mb-4">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-wood-300 text-wood-300" />
                ))}
              </div>
              <span className="text-sm">Trusted by 50+ homeowners</span>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-wood-50 leading-tight mb-6"
          >
            Transform Your Space with{" "}
            <span className="text-wood-300">Handcrafted</span> Wooden Cupboards
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-wood-100 mb-8 max-w-xl"
          >
            We design and craft premium wooden cupboards tailored to your style. 
            From modern kitchens to elegant wardrobes, bring warmth and 
            sophistication to every corner of your home.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Button variant="hero" size="xl">
              Explore Our Work
              <ArrowRight className="w-5 h-5" />
            </Button>
            <Button variant="heroOutline" size="xl">
              Free Consultation
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-12 flex items-center gap-8"
          >
            <div>
              <p className="text-3xl font-serif font-bold text-wood-50">8+</p>
              <p className="text-sm text-wood-200">Years Experience</p>
            </div>
            <div className="w-px h-12 bg-wood-400" />
            <div>
              <p className="text-3xl font-serif font-bold text-wood-50">50+</p>
              <p className="text-sm text-wood-200">Projects Completed</p>
            </div>
            <div className="w-px h-12 bg-wood-400" />
            <div>
              <p className="text-3xl font-serif font-bold text-wood-50">100%</p>
              <p className="text-sm text-wood-200">Satisfaction</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
