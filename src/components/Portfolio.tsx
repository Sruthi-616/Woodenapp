import { motion } from "framer-motion";
import { useState } from "react";
import kitchenCabinet from "@/assets/kitchen-cabinet.jpg";
import wardrobe from "@/assets/wardrobe.jpg";
import bathroomVanity from "@/assets/bathroom-vanity.jpg";
import tvUnit from "@/assets/tv-unit.jpg";
import shoeRack from "@/assets/shoe-rack.jpg";
import heroKitchen from "@/assets/hero-kitchen.jpg";
import CROCKERYDESIGN from "@/assets/CROCKERYDESIGN.jpg";
import crockery1 from "@/assets/crockery1.jpg";
import crockery2 from "@/assets/crockery2.jpg";
import crockery3 from "@/assets/crockery3.jpg";
import crockery4 from "@/assets/crockery4.jpg";
import crockery5 from "@/assets/crockery5.jpg";
import crockery6 from "@/assets/crockery6.jpeg";
import crockery7 from "@/assets/crockery7.jpg";
import kitchen1 from "@/assets/kitchen1.jpg";
import kitchen2 from "@/assets/kitchen2.jpg";
import kitchen3 from "@/assets/kitchen3.jpg";
import kitchen4 from "@/assets/kitchen4.jpg";
import kitchen5 from "@/assets/Kitchen5.jpg";
import kitchen6 from "@/assets/kitchen6.jpg";
import kitchen7 from "@/assets/kitchen7.jpg";
import kitchen8 from "@/assets/kitchen8.jpg";
import bed1 from "@/assets/bed1.jpg";
import bed2 from "@/assets/bed2.jpg";
import bed3 from "@/assets/bed3.jpg";
import bed4 from "@/assets/bed4.jpg";
import bed5 from "@/assets/bed5.jpg";
import bed6 from "@/assets/bed6.jpg";
import hall1 from "@/assets/hall1.jpg";
import hall2 from "@/assets/hall2.jpg";
import hall3 from "@/assets/hall3.jpg";
import hall4 from "@/assets/hall4.jpg";
import hall5 from "@/assets/hall5.jpg";
import hall6 from "@/assets/hall6.jpg";
import hall7 from "@/assets/hall7.jpg";




const categories = ["All", "Kitchen", "Bedroom", "Living Room", "Crockery"];

const projects = [
  { id: 1, title: "Modern Oak Kitchen", category: "Kitchen", image: heroKitchen },
  { id: 2, title: "Classic Mahogany Wardrobe", category: "Bedroom", image: wardrobe },
  { id: 3, title: "Walnut Entertainment Center", category: "Living Room", image: tvUnit },
  { id: 4, title: "Contemporary Kitchen Cabinets", category: "Kitchen", image: kitchenCabinet },
  { id: 5, title: "Elegant Bathroom Vanity", category: "Crockery", image: bathroomVanity },
  { id: 6, title: "Stylish Shoe Rack", category:"Living Room", image: shoeRack},
  {id: 7, title: "Custom Crockery Cabinet", category:"Crockery", image: CROCKERYDESIGN},
  {id: 8, title: "Crockery Display Unit", category:"Crockery", image: crockery1},
  {id: 9, title: "Crockery Display Unit", category:"Crockery", image: crockery2},
  {id: 10, title: "Crockery Display Unit", category:"Crockery", image: crockery3},
  {id: 11, title: "Crockery Display Unit", category:"Crockery", image: crockery4},
  {id: 12, title: "Crockery Display Unit", category:"Crockery", image: crockery5},
  {id: 13, title: "Crockery Display Unit", category:"Crockery", image: crockery6},
  {id: 14, title: "Crockery Display Unit", category:"Crockery", image: crockery7},
  {id: 15, title: "Modern Kitchen Design", category:"Kitchen", image: kitchen1},
  {id: 16, title: "Minimalist Kitchen", category:"Kitchen", image: kitchen2},
  {id: 17, title: "Luxury Kitchen Setup", category:"Kitchen", image: kitchen3},
  {id: 18, title: "Modern Kitchen Design", category:"Kitchen", image: kitchen4},
  {id: 19, title: "Contemporary Kitchen", category:"Kitchen", image: kitchen5},
  {id: 20, title: "Elegant Kitchen Design", category:"Kitchen", image: kitchen6},
  {id: 21, title: "Modern Kitchen Setup", category:"Kitchen", image: kitchen7},
  {id: 22, title: "Minimalist Kitchen Design", category:"Kitchen", image: kitchen8},
  {id: 23, title: "Modern Bedroom Design", category:"Bedroom", image: bed1},
  {id: 24, title: "Minimalist Bedroom Design", category:"Bedroom", image: bed2},
  {id: 25, title: "Luxury Bedroom Setup", category:"Bedroom", image: bed3},
  {id: 26, title: "Modern Bedroom Design", category:"Bedroom", image: bed4},
  {id: 27, title: "Contemporary Bedroom", category:"Bedroom", image: bed5},
  {id: 28, title: "Elegant Bedroom Design", category:"Bedroom", image: bed6},
  {id: 29, title: "Modern Hall Design", category:"Living Room", image: hall1},
  {id: 30, title: "Minimalist Hall Design", category:"Living Room", image: hall2},
  {id: 31, title: "Luxury Hall Setup", category:"Living Room", image: hall3},
  {id: 32, title: "Modern Hall Design", category:"Living Room", image: hall4},
  {id: 33, title: "Contemporary Hall", category:"Living Room", image: hall5},
  {id: 34, title: "Elegant Hall Design", category:"Living Room", image: hall6},
  {id: 35, title: "Modern Hall Setup", category:"Living Room", image: hall7},

  

];

const Portfolio = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects = activeCategory === "All" 
    ? projects 
    : projects.filter(p => p.category === activeCategory);

  return (
    <section id="portfolio" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-accent font-medium uppercase tracking-wider text-sm">Our Portfolio</span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mt-3 mb-4">
            Crafted with Passion
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Browse through our collection of handcrafted wooden cupboards and get inspired 
            for your next home transformation.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                activeCategory === category
                  ? "bg-primary text-primary-foreground shadow-wood"
                  : "bg-card text-muted-foreground hover:bg-card/80 hover:text-foreground"
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="group relative overflow-hidden rounded-xl aspect-[4/3] cursor-pointer"
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/60 transition-all duration-500" />
              <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <span className="text-wood-300 text-sm font-medium uppercase tracking-wider mb-2">
                  {project.category}
                </span>
                <h3 className="font-serif text-xl font-semibold text-wood-50 text-center px-4">
                  {project.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Portfolio;
