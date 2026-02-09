import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import kitchenCabinet from "@/assets/kitchen-cabinet.jpg";
import wardrobe from "@/assets/wardrobe.jpg";
import bathroomVanity from "@/assets/bathroom-vanity.jpg";
import tvUnit from "@/assets/tv-unit.jpg";
import shoeRack from "@/assets/shoe-rack.jpg";

const services = [
  {
    title: "Kitchen Cabinets",
    description: "Custom-designed modular kitchen cabinets that blend functionality with elegance. Premium wood finishes for every style.",
    image: kitchenCabinet,
  },
  {
    title: "Wardrobes",
    description: "Spacious, beautifully crafted wardrobes with smart storage solutions. From sliding doors to walk-in closets.",
    image: wardrobe,
  },
  {
    title: "Bathroom Vanities",
    description: "Water-resistant wooden vanities with elegant designs. Combining durability with sophisticated aesthetics.",
    image: bathroomVanity,
  },
  {
    title: "TV Units",
    description: "Entertainment centers and TV units that become the focal point of your living room with hidden cable management.",
    image: tvUnit,
  },
  {
    title: "Shoe Racks & Entry",
    description: "Organized entryway solutions including shoe cabinets, coat racks, and storage benches.",
    image: shoeRack,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const Services = () => {
  return (
    <section id="services" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent font-medium uppercase tracking-wider text-sm">Our Specialties</span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mt-3 mb-4">
            Wooden Cupboard Solutions
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            From kitchens to bedrooms, we craft custom wooden cupboards that perfectly 
            fit your space and reflect your personal style.
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              variants={itemVariants}
              className={`group relative overflow-hidden rounded-xl bg-card shadow-card hover:shadow-elevated transition-all duration-500 ${
                index === 0 ? "lg:col-span-2 lg:row-span-2" : ""
              }`}
            >
              <div className={`relative overflow-hidden ${index === 0 ? "h-full min-h-[400px]" : "h-64"}`}>
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/40 to-transparent" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="font-serif text-2xl font-semibold text-wood-50 mb-2">
                  {service.title}
                </h3>
                <p className="text-wood-100 text-sm mb-4 line-clamp-2">
                  {service.description}
                </p>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 text-wood-300 hover:text-wood-200 transition-colors font-medium text-sm group/link"
                >
                  Learn More
                  <ArrowRight className="w-4 h-4 transition-transform group-hover/link:translate-x-1" />
                </a>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
