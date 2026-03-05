import { MapPin, Phone } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-border/50 py-12 px-4" aria-label="Footer">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="font-display text-xl font-bold text-gradient-gold mb-3">The Five Elements</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Nashik's premier multicuisine restaurant, where earth, water, fire, air & space come together on your plate.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-display font-semibold text-foreground mb-3 text-sm uppercase tracking-wider">Quick Links</h4>
            <div className="space-y-2">
              {["About", "Menu", "Gallery", "Reviews", "Contact", "Reservation"].map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  className="block text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  {link}
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-semibold text-foreground mb-3 text-sm uppercase tracking-wider">Get in Touch</h4>
            <div className="space-y-3">
              <div className="flex items-start gap-2">
                <MapPin className="text-primary shrink-0 mt-0.5" size={16} />
                <p className="text-sm text-muted-foreground">Near City Centre Mall, Mahatma Nagar, Nashik-422008</p>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="text-primary shrink-0" size={16} />
                <a href="tel:08460433863" className="text-sm text-primary">08460433863</a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-border/50 pt-6 text-center">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} The Five Elements, Nashik. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
