import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-foreground text-background py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-wood-300 flex items-center justify-center">
                <span className="text-foreground font-serif font-bold text-xl">C</span>
              </div>
              <div>
                <h3 className="font-serif text-xl font-semibold text-wood-50">
                  Crafting Dream Space
                </h3>
              </div>
            </div>
            <p className="text-wood-200 mb-6">
              Premium wooden cupboards and interior solutions crafted with passion and precision.
            </p>
            <div className="flex gap-4">
              {[Facebook, Instagram, Twitter, Youtube].map((Icon, index) => (
                <a
                  key={index}
                  href="#"
                  className="w-10 h-10 rounded-full bg-wood-700 hover:bg-wood-600 flex items-center justify-center transition-colors"
                >
                  <Icon className="w-5 h-5 text-wood-200" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-lg font-semibold text-wood-50 mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {["Home", "Services", "Portfolio", "About Us", "Contact"].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase().replace(" ", "")}`} className="text-wood-200 hover:text-wood-100 transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-serif text-lg font-semibold text-wood-50 mb-4">Our Services</h4>
            <ul className="space-y-3">
              {["Kitchen Cabinets", "Wardrobes", "Bathroom Vanities", "TV Units", "Custom Furniture"].map((service) => (
                <li key={service}>
                  <a href="#services" className="text-wood-200 hover:text-wood-100 transition-colors">
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-serif text-lg font-semibold text-wood-50 mb-4">Newsletter</h4>
            <p className="text-wood-200 mb-4">
              Subscribe for design tips and exclusive offers.
            </p>
            <form className="flex gap-2">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-4 py-2 rounded-lg bg-wood-700 text-wood-100 placeholder:text-wood-400 border border-wood-600 focus:ring-2 focus:ring-wood-400 focus:border-transparent"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-wood-300 text-foreground font-medium hover:bg-wood-200 transition-colors"
              >
                Join
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-wood-700 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-wood-300 text-sm">
            © 2024 Crafting Dream Space. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-wood-300 hover:text-wood-100 text-sm transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-wood-300 hover:text-wood-100 text-sm transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
