import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";
import Logo from "./Logo";

const Footer = () => {
  return (
    <footer className="bg-earth-brown text-sand py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <Logo className="text-sand [&_span]:text-sand [&_.text-muted-foreground]:text-sand-dark [&_svg]:text-terracotta-light" />
            <p className="text-sand-dark text-sm leading-relaxed font-sans">
              Bridging the gap between being a visitor and being a guest. 
              Travel deeper, live local.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-lg mb-4">Explore</h4>
            <ul className="space-y-2 font-sans text-sm">
              <li><Link to="/experiences" className="text-sand-dark hover:text-sand transition-colors">Experiences</Link></li>
              <li><Link to="/philosophy" className="text-sand-dark hover:text-sand transition-colors">Our Philosophy</Link></li>
              <li><Link to="/locals" className="text-sand-dark hover:text-sand transition-colors">Meet the Locals</Link></li>
              <li><Link to="/stories" className="text-sand-dark hover:text-sand transition-colors">Stories</Link></li>
            </ul>
          </div>

          {/* Experiences */}
          <div>
            <h4 className="font-serif text-lg mb-4">Experiences</h4>
            <ul className="space-y-2 font-sans text-sm">
              <li><Link to="/experiences" className="text-sand-dark hover:text-sand transition-colors">Live with Locals</Link></li>
              <li><Link to="/experiences" className="text-sand-dark hover:text-sand transition-colors">Culinary Journeys</Link></li>
              <li><Link to="/experiences" className="text-sand-dark hover:text-sand transition-colors">Artisan Trails</Link></li>
              <li><Link to="/experiences" className="text-sand-dark hover:text-sand transition-colors">Heritage Walks</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif text-lg mb-4">Get in Touch</h4>
            <ul className="space-y-3 font-sans text-sm">
              <li className="flex items-center gap-2 text-sand-dark">
                <Mail size={16} className="text-terracotta-light flex-shrink-0" />
                <a href="mailto:tealtourism.connect@gmail.com" className="hover:text-sand transition-colors">
                  tealtourism.connect@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-2 text-sand-dark">
                <Phone size={16} className="text-terracotta-light flex-shrink-0" />
                <a href="tel:+919650660136" className="hover:text-sand transition-colors">
                  +91 9650660136
                </a>
              </li>
              <li className="flex items-start gap-2 text-sand-dark">
                <MapPin size={16} className="text-terracotta-light flex-shrink-0 mt-0.5" />
                <span>India</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-earth-brown-light/30 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sand-dark text-sm font-sans">
            © 2025 Teal Tourism. All rights reserved.
          </p>
          <p className="text-sand-dark text-xs font-sans italic">
            Travel Deeper, Live Local.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
